/* Juntar livros: texto colado, ficheiros (EPUB, PDF, TXT, HTML) e procura na Wikisource e no Projeto Gutenberg */
(function () {
  var A = window.App, I = A.importar = {};
  function script(src) { return new Promise(function (ok, ko) { if (document.querySelector('script[data-s="' + src + '"]')) return ok(); var s = document.createElement('script'); s.src = src; s.setAttribute('data-s', src); s.onload = ok; s.onerror = function () { s.remove(); ko(new Error('Não consegui abrir uma parte da app. Há internet?')); }; document.head.appendChild(s); }); }
  function pedir(url, tipo) {
    return fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status === 404 ? 'Este livro não está disponível neste formato.' : 'O site respondeu com um erro (' + r.status + ').'); return tipo === 'json' ? r.json() : tipo === 'buf' ? r.arrayBuffer() : r.text(); }, function () { throw new Error('Não consegui ligar à internet. Tenta outra vez.'); });
  }

  /* Escrita antiga -> aproximada à atual */
  I.antigo = function (t) { var am = t.slice(0, 30000), n = (am.match(/\b\w*(ph|th|ell[ea]s?\b|mm|nn|pp|ff|tt|cc)\w*/gi) || []).length; return n / Math.max(1, am.split(/\s+/).length) > 0.012; };
  I.modernizar = function (t) {
    function m(re, x) { t = t.replace(re, function (a) { var g = x; if (a[0] !== a[0].toLowerCase()) g = g[0].toUpperCase() + g.slice(1); return g; }); }
    t = t.replace(/\b([dn])['’]([aeiouéêáóh])/gi, function (a, c, v) { return c + v; });
    t = t.replace(/(^|\s)([áÁ])(s?)(?=\s)/g, function (a, e, b, s) { return e + (b === 'á' ? 'à' : 'À') + s; });
    m(/ph/gi, 'f'); m(/th/gi, 't'); m(/rh/gi, 'r'); m(/ch(?=r)/gi, 'c'); m(/mm/gi, 'm'); m(/nn/gi, 'n'); m(/pp/gi, 'p'); m(/ff/gi, 'f'); m(/tt/gi, 't'); m(/dd/gi, 'd'); m(/bb/gi, 'b'); m(/gg/gi, 'g'); m(/ll/gi, 'l'); m(/cc(?=[aou])/gi, 'c'); m(/\bsc(?=[ei])/gi, 'c'); m(/y/gi, 'i');
    m(/\bhontem\b/gi, 'ontem'); m(/\bcahi/gi, 'caí'); m(/\bsahi/gi, 'saí'); m(/\bêle\b/gi, 'ele'); m(/\bmãi\b/gi, 'mãe'); m(/\bpae\b/gi, 'pai'); m(/\bcousa/gi, 'coisa'); m(/\bdous\b/gi, 'dois'); m(/\begual/gi, 'igual'); m(/\bquasi\b/gi, 'quase');
    m(/\bhistoria/gi, 'história'); m(/\bagua(?=s?\b)/gi, 'água'); m(/\bate\b/gi, 'até'); m(/\btambem\b/gi, 'também'); m(/\bninguem\b/gi, 'ninguém'); m(/\balguem\b/gi, 'alguém'); m(/\bporem\b/gi, 'porém'); m(/\bja\b/gi, 'já'); m(/\bso\b/gi, 'só'); m(/\bpe\b/gi, 'pé'); m(/\bcafe\b/gi, 'café');
    return t;
  };

  /* HTML -> blocos {h}|{t}|{img} */
  I.blocos = function (doc, imgDe) {
    var B = [], raiz = doc.body || doc.documentElement;
    A.$$('script,style,nav,table.toc,.noprint,.ws-noexport,.mw-editsection,sup.reference,.pagenum,.pageno,#pg-header,#pg-footer,.pg-boilerplate,.reflist,.references,.navigation-not-searchable', raiz).forEach(function (e) { e.parentNode && e.parentNode.removeChild(e); });
    var BL = /^(P|H[1-6]|LI|DIV|BLOCKQUOTE|TD|DD|DT|PRE|SECTION|ARTICLE|CENTER|FIGCAPTION|BODY|TR|TABLE|TBODY|UL|OL|DL|FIGURE|HR|MAIN|HEADER)$/i;
    var at = '', tit = false;
    function fecha() { // duas quebras de linha seguidas (<br><br>) também separam parágrafos
      (tit ? [at] : at.split(/\n\s*\n/)).forEach(function (t) { t = t.replace(/\s*\n\s*/g, '\n').replace(/[ \t\u00a0]+/g, ' ').trim(); if (t) B.push(tit ? { h: t.replace(/\n/g, ' ') } : { t: t }); }); at = '';
    }
    (function anda(n) {
      for (var f = n.firstChild; f; f = f.nextSibling) {
        if (f.nodeType === 3) at += f.nodeValue.replace(/\s+/g, ' ');
        else if (f.nodeType === 1) {
          var g = f.tagName.toUpperCase().replace(/^.*:/, '');
          if (g === 'BR') at += '\n';
          else if (g === 'IMG' || g === 'IMAGE') { var s = f.getAttribute('src') || f.getAttribute('xlink:href') || f.getAttribute('href'), x = s && imgDe ? imgDe(s, f) : null; if (x) { fecha(); B.push({ img: x }); } }
          else if (BL.test(g)) { fecha(); var h = /^H[1-6]$/.test(g), o = tit; if (h) tit = true; anda(f); fecha(); tit = o; }
          else anda(f);
        }
      }
    })(raiz);
    fecha(); return B;
  };
  I.deTexto = function (t) {
    t = t.replace(/\r/g, '').replace(/\*\*\* ?END OF (THE|THIS) PROJECT[\s\S]*$/i, '').replace(/^[\s\S]*?\*\*\* ?START OF (THE|THIS) PROJECT[^\n]*\n/i, '');
    var ps = t.split(/\n\s*\n/), quebra = ps.length > 3 && ps.some(function (p) { return p.split('\n').length > 2 && p.split('\n').every(function (l) { return l.length < 90; }) && p.length > 180; });
    return ps.map(function (p) { p = p.trim(); if (quebra && !/^[—–-]/m.test(p.split('\n').slice(1).join('\n'))) p = p.replace(/\n/g, ' '); if (/^(cap[ií]tulo|parte)\b.{0,60}$/i.test(p)) return { h: p }; return { t: p }; }).filter(function (b) { return b.t || b.h; });
  };

  /* Blocos -> páginas do tamanho certo para cada leitor */
  I.paginar = function (B, max) {
    var P = [], at = null;
    function nova(x) { at = x || {}; if (at.t == null) at.t = ''; P.push(at); }
    function parte(t) {
      if (t.length <= max * 1.25) return [t];
      var fr = t.match(/[^.!?…]+[.!?…]+["»”]?\s*|[^.!?…]+$/g) || [t], o = [''];
      fr.forEach(function (f) {
        while (f.length > max * 1.4) { var k = f.lastIndexOf(' ', max); if (k < 20) k = max; o.push(f.slice(0, k)); f = f.slice(k); }
        if (o[o.length - 1] && (o[o.length - 1] + f).length > max) o.push(f); else o[o.length - 1] += f;
      });
      return o.map(function (x) { return x.trim(); }).filter(Boolean);
    }
    B.forEach(function (b) {
      if (b.h) { if (at && !at.t && at.cap && !at.img) at.cap = (at.cap + ' · ' + b.h).length > 80 ? b.h : at.cap + ' · ' + b.h; else nova({ cap: b.h }); return; }
      if (b.img) { if (at && !at.img && !at.t) at.img = b.img; else nova({ img: b.img }); return; }
      parte(b.t).forEach(function (t) { if (!at || (at.t && (at.t + t).length > max)) nova(); at.t += (at.t ? '\n\n' : '') + t; });
    });
    return P.filter(function (p) { return p.t || p.img; });
  };

  /* Separar uma coletânea em histórias, para se escolher quais entram */
  I.historias = function (B) {
    var H = [], at = null;
    B.forEach(function (b, k) { if (b.h) { if (at && at.b.length === 0) at.n = b.h; else { at = { n: b.h, b: [] }; H.push(at); } } else { if (!at) { at = { n: 'Início', b: [] }; H.push(at); } at.b.push(b); } });
    return H.filter(function (h) { h.tam = h.b.reduce(function (s, b) { return s + (b.t || '').length; }, 0); return h.tam > 40 || h.b.some(function (b) { return b.img; }); });
  };

  /* ---------- Ficheiros ---------- */
  function lerFich(f, como) { return new Promise(function (ok, ko) { var r = new FileReader(); r.onload = function () { ok(r.result); }; r.onerror = function () { ko(new Error('Não consegui ler o ficheiro.')); }; r[como](f); }); }
  function textoDe(buf) { var t = new TextDecoder('utf-8').decode(buf); if (t.indexOf('\ufffd') >= 0) t = new TextDecoder('windows-1252').decode(buf); return t; }
  I.ficheiro = function (f) {
    var nome = f.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' '), ext = (f.name.split('.').pop() || '').toLowerCase();
    if (f.size > 80e6) return Promise.reject(new Error('Este ficheiro é muito grande (mais de 80 MB).'));
    return lerFich(f, 'readAsArrayBuffer').then(function (buf) {
      var c = new Uint8Array(buf.slice(0, 4)), ass = String.fromCharCode(c[0], c[1], c[2], c[3]);
      if (ass === '%PDF') return I.pdf(buf, nome);
      if (ass.slice(0, 2) === 'PK' && ext !== 'docx') return I.epub(buf, nome);
      if (/^(docx?|mobi|azw3?|odt)$/.test(ext)) throw new Error('Não consigo abrir ficheiros .' + ext + '. Procura o livro em EPUB, PDF ou TXT.');
      var t = textoDe(buf);
      if (/^html?$|^xhtml$/.test(ext) || /<html/i.test(t.slice(0, 600))) { var d = new DOMParser().parseFromString(t, 'text/html'); return { titulo: d.title || nome, blocos: I.blocos(d) }; }
      return { titulo: nome, blocos: I.deTexto(t) };
    });
  };
  I.pdfjs = function () { return script('lib/pdf.min.js').then(function () { window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'lib/pdf.worker.min.js'; return window.pdfjsLib; }); };
  I.pdf = function (buf, nome) {
    return I.pdfjs().then(function (L) { return L.getDocument({ data: new Uint8Array(buf.slice(0)), isEvalSupported: false }).promise; }).then(function (d) {
      return d.getMetadata().catch(function () { return {}; }).then(function (m) { var i = (m && m.info) || {}; var n = d.numPages; d.destroy(); return { titulo: i.Title && i.Title.length > 3 && !/untitled|\.indd|\.docx?|microsoft/i.test(i.Title) ? i.Title : nome, autor: i.Author || '', pdf: buf, n: n }; });
    }, function (e) { throw new Error(e && e.name === 'PasswordException' ? 'Este PDF está protegido com palavra-passe.' : 'Não consegui abrir este PDF.'); });
  };
  I.epub = function (buf, nome) {
    var zip, base, opf, imgs = {}, X = function (t) { return new DOMParser().parseFromString(t, 'application/xml'); };
    function caminho(b, r) { r = decodeURIComponent(r.split('#')[0]); var p = (b ? b.split('/') : []).concat(r.split('/')), o = []; p.forEach(function (x) { if (x === '..') o.pop(); else if (x && x !== '.') o.push(x); }); return o.join('/'); }
    function t1(n) { var e = opf.getElementsByTagNameNS('*', n)[0]; return e ? e.textContent.trim() : ''; }
    return script('lib/jszip.min.js').then(function () { return window.JSZip.loadAsync(buf); }).then(function (z) {
      zip = z; var c = zip.file('META-INF/container.xml'); if (!c) throw new Error('Este ficheiro não parece ser um livro EPUB.');
      if (zip.file('META-INF/rights.xml') || zip.file('META-INF/license.lcpl')) throw new Error('Este livro está protegido contra cópia (DRM) e só abre na app da loja onde foi comprado.');
      return c.async('string');
    }).then(function (t) { var p = X(t).getElementsByTagNameNS('*', 'rootfile')[0].getAttribute('full-path'); base = p.indexOf('/') >= 0 ? p.replace(/\/[^/]*$/, '') : ''; return zip.file(p).async('string'); }).then(function (t) {
      opf = X(t); var it = {}; [].forEach.call(opf.getElementsByTagNameNS('*', 'item'), function (e) { it[e.getAttribute('id')] = e; });
      var ord = [].map.call(opf.getElementsByTagNameNS('*', 'itemref'), function (e) { return it[e.getAttribute('idref')]; }).filter(function (e) { return e && !/\bnav\b/.test(e.getAttribute('properties') || ''); });
      return Promise.all(ord.map(function (e) { var c = caminho(base, e.getAttribute('href')), f = zip.file(c); return f ? f.async('string').then(function (s) { return { c: c, s: s }; }) : null; }));
    }).then(function (caps) {
      var B = [];
      caps.forEach(function (k) {
        if (!k) return; var d = new DOMParser().parseFromString(k.s.replace(/<(title|script|style|a|p|div|span|i|b|em|h[1-6])\b([^>]*)\/>/gi, '<$1$2></$1>'), 'text/html'), dir = k.c.replace(/[^/]*$/, '').replace(/\/$/, '');
        B = B.concat(I.blocos(d, function (s) { if (/^data:|^https?:/.test(s)) return null; var c = caminho(dir, s); if (!zip.file(c) || /\.svg$/i.test(c)) return null; imgs[c] = 1; return c; }));
      });
      return Promise.all(Object.keys(imgs).slice(0, 200).map(function (c) { return zip.file(c).async('arraybuffer').then(function (a) { imgs[c] = a; }); })).then(function () {
        B = B.filter(function (b) { return !b.img || (imgs[b.img] !== 1 && imgs[b.img].byteLength > 2500); });
        return { titulo: t1('title') || nome, autor: t1('creator'), blocos: B, imgs: imgs };
      });
    });
  };

  /* ---------- Procurar na net ---------- */
  var WS = 'https://pt.wikisource.org/w/api.php?format=json&origin=*&';
  I.procurarWiki = function (q) {
    return pedir(WS + 'action=query&list=search&srnamespace=0&srlimit=20&srsearch=' + encodeURIComponent(q), 'json').then(function (r) {
      return ((r.query && r.query.search) || []).map(function (x) { return { de: 'wiki', id: x.title, titulo: x.title.replace(/\//g, ' › '), info: Math.max(1, Math.round((x.wordcount || 0) / 100) * 100) + ' palavras · Wikisource', url: 'https://pt.wikisource.org/wiki/' + encodeURIComponent(x.title.replace(/ /g, '_')) }; });
    });
  };
  function paginaWiki(t) { return pedir(WS + 'action=parse&prop=text&redirects=1&page=' + encodeURIComponent(t), 'json').then(function (r) { if (!r.parse) throw new Error('Essa página já não existe.'); return I.blocos(new DOMParser().parseFromString(r.parse.text['*'], 'text/html')); }); }
  I.abrirWiki = function (r) {
    return paginaWiki(r.id).then(function (B) {
      var tam = B.reduce(function (s, b) { return s + (b.t || '').length; }, 0);
      if (tam > 2500) return B;
      // índice com capítulos em subpáginas: juntar os primeiros
      return pedir(WS + 'action=parse&prop=links&redirects=1&page=' + encodeURIComponent(r.id), 'json').then(function (x) { return ((x.parse && x.parse.links) || []).map(function (l) { return l['*']; }).filter(function (t) { return t.indexOf(r.id + '/') === 0; }).slice(0, 40); }).then(function (subs) {
        if (!subs.length) return B; var o = [];
        return subs.reduce(function (p, s) { return p.then(function () { return paginaWiki(s).then(function (b) { o.push({ h: s.slice(r.id.length + 1) }); o = o.concat(b); }, function () {}); }); }, Promise.resolve()).then(function () { return o.length ? o : B; });
      });
    }).then(function (B) { return { titulo: r.id.split('/').pop(), autor: '', blocos: B, fonte: r.url }; });
  };
  I.procurarGut = function (q) { // catálogo do próprio Gutenberg (formato OPDS), só em português
    return pedir('/net/gutenberg/procurar?query=' + encodeURIComponent(q + ' l.pt')).then(function (x) {
      var d = new DOMParser().parseFromString(x, 'application/xml'), g = function (e, n) { var y = e.getElementsByTagNameNS('*', n)[0]; return y ? y.textContent.trim() : ''; };
      return [].map.call(d.getElementsByTagNameNS('*', 'entry'), function (e) {
        var m = /ebooks\/(\d+)\b/.exec(g(e, 'id')); if (!m) return null; var a = g(e, 'content').replace(/^by /i, ''); if (/^\d+ downloads?$/.test(a)) a = '';
        return { de: 'gut', id: m[1], titulo: g(e, 'title').replace(/ \(Portuguese\)$/, ''), autor: a, info: (a ? a + ' · ' : '') + 'Projeto Gutenberg', url: 'https://www.gutenberg.org/ebooks/' + m[1] };
      }).filter(Boolean).slice(0, 20);
    });
  };
  function moderna(d) { // alguns livros trazem também o texto em português atual: ficar só com esse
    var a = A.$$('a[href^="#"]', d).filter(function (x) { return /^\s*modern/i.test(x.textContent); })[0], id = a && a.getAttribute('href').slice(1), e = id && (d.getElementById(id) || d.getElementsByName(id)[0]);
    if (e) { var r = d.createRange(); r.setStart(d.body, 0); r.setEndBefore(e); r.deleteContents(); }
    return d;
  }
  I.abrirGut = function (r) {
    return pedir('/net/gutenberg/' + r.id + '.html').then(function (t) { return { titulo: r.titulo, autor: r.autor, blocos: I.blocos(moderna(new DOMParser().parseFromString(t, 'text/html'))), fonte: r.url }; });
  };
})();
