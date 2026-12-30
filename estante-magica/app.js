(function () {
  var A = window.App, $ = A.$, $$ = A.$$, esc = A.esc, app = $('#app'), bolha = $('#bolha');
  var LEITORES = {
    laura: { nome: 'Laura', fig: '🦄', cor: '#ff5fa2', letra: 4, vel: 0.75, maiusc: false, resumo: false, tam: 170 },
    simao: { nome: 'Simão', fig: '⚽', cor: '#1d6fa5', letra: 2, vel: 0.95, maiusc: false, resumo: true, tam: 520 }
  };
  var ELOGIOS = ['Boa leitura! Chegaste ao fim, página a página.', 'Leste o livro todo. Isso pede paciência e atenção!', 'Mais um livro lido com o teu esforço.', 'Continuaste até ao fim. É assim que se treina a leitura!'];
  var quem = null, P = null, juntos = [], limpar = null; // limpar: o que fechar ao sair de um ecrã

  function vazio() { return { lidos: {}, marca: {}, pags: 0, seg: 0, dias: [], finais: {}, palavras: {}, resumos: {}, perg: {} }; }
  function perfil(id) { var d = A.ler('p_' + id, {}), v = vazio(), L = LEITORES[id], k; for (k in v) if (d[k] == null) d[k] = v[k]; ['letra', 'vel', 'maiusc', 'resumo'].forEach(function (x) { if (d[x] == null) d[x] = L[x]; }); if (!d.fundo) d.fundo = 'creme'; return d; }
  function salvar() { A.guardar('p_' + quem, P); }
  function hoje() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function livros() { return window.LIVROS.concat(juntos); }
  function livro(id) { return livros().filter(function (l) { return l.id === id; })[0]; }
  function ecra(cls, h) { if (limpar) { limpar(); limpar = null; } A.calar(); esconde(); document.body.className = cls; app.innerHTML = h; window.scrollTo(0, 0); }
  function esconde() { bolha.hidden = true; $$('.w.sel').forEach(function (e) { e.classList.remove('sel'); }); }
  function clicar(sel, f, r) { $$(sel, r).forEach(function (e) { e.addEventListener('click', function (ev) { f(e, ev); }); }); }
  function plural(n, a, b) { return n + ' ' + (n === 1 ? a : b); }
  var SETA = { e: '<svg viewBox="0 0 24 24"><path d="M15 4 L7 12 L15 20"/></svg>', d: '<svg viewBox="0 0 24 24"><path d="M9 4 L17 12 L9 20"/></svg>', x: '<svg viewBox="0 0 24 24"><path d="M5 5 L19 19 M19 5 L5 19"/></svg>' };
  function opcao(t) { var m = /^(\S+) (.+)$/.exec(t); return m && m[1].charCodeAt(0) > 0x2100 ? fig(m[1]) + '<span>' + esc(m[2]) + '</span>' : '<span>' + esc(t) + '</span>'; }

  /* ---------- Capa ---------- */
  function capa(l) {
    var dentro = l.capa ? cena(l.capa, true) : '<div class="capa-lisa">' + fig(l.fig || '📖') + '</div>';
    return '<span class="capa" style="background:' + l.cor + '"><span class="capa-t">' + esc(l.titulo) + '</span><span class="capa-img">' + dentro + '</span><span class="capa-a">' + esc(l.capa ? l.tema : (l.autor || 'Livro da net')) + '</span></span>';
  }
  function cartao(l) {
    var lido = P.lidos[l.id], m = P.marca[l.id], tot = l.pdf ? l.n : l.paginas.length, pc = !l.ramos && m ? Math.round((m + 1) / tot * 100) : 0;
    return '<button class="livro" data-l="' + esc(l.id) + '" aria-label="' + esc(l.titulo) + '">' + capa(l) +
      (lido ? '<span class="selo">' + fig(l.premio || '🌟') + '</span>' : '') +
      '<span class="pe">' + (l.nivel ? '<span class="nivel" title="Dificuldade">' + [1, 2, 3].map(function (n) { return '<i class="' + (n <= l.nivel ? 'on' : '') + '"></i>'; }).join('') + '</span>' : '') +
      (pc && pc < 100 ? '<span class="barra"><i style="width:' + pc + '%"></i></span>' : lido ? '<span class="ja">Já li' + (lido.n > 1 ? ' ' + lido.n + ' vezes' : '') + '</span>' : '<span class="ja novo">Por ler</span>') + '</span></button>';
  }

  /* ---------- Quem vai ler ---------- */
  function ecraQuem() {
    quem = null;
    ecra('t-quem', '<div class="quem"><h1>Estante Mágica</h1><p class="sub">Quem vai ler hoje?</p><div class="quem-l">' + Object.keys(LEITORES).map(function (k) { var L = LEITORES[k], p = perfil(k), n = Object.keys(p.lidos).length; return '<button class="leitor" data-q="' + k + '" style="border-color:' + L.cor + '">' + fig(L.fig) + '<b>' + L.nome + '</b><span>' + (n ? plural(n, 'livro lido', 'livros lidos') : 'Vamos começar!') + '</span></button>'; }).join('') + '</div></div>' + engrenagem());
    clicar('.leitor', function (e) { A.som.toque(); entrar(e.getAttribute('data-q')); }); ligarEng();
  }
  function entrar(q) { quem = q; P = perfil(q); A.guardar('quem', q); estante(); }
  function engrenagem() { return '<button class="eng" aria-label="Área dos pais">' + fig('⚙️') + '</button>'; }
  function ligarEng() {
    var b = $('.eng'), t = null; if (!b) return;
    function ini(e) { e.preventDefault(); b.classList.add('aperta'); clearTimeout(t); t = setTimeout(function () { t = null; b.classList.remove('aperta'); pais('juntar'); }, 1300); }
    function fim() { if (t) { clearTimeout(t); t = null; b.classList.remove('aperta'); aviso('Área dos pais: carrega sem largar.'); } }
    b.addEventListener('touchstart', ini); b.addEventListener('touchend', fim); b.addEventListener('mousedown', ini); b.addEventListener('mouseup', fim);
    b.addEventListener('keydown', function (e) { if (e.key === 'Enter') pais('juntar'); });
  }
  function aviso(t) { $$('.aviso').forEach(function (x) { x.hidden = true; }); var d = document.createElement('div'); d.className = 'aviso'; d.textContent = t; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 2600); }

  /* ---------- Estante ---------- */
  function estante() {
    var L = LEITORES[quem], outro = quem === 'laura' ? 'simao' : 'laura', todos = livros();
    var meus = window.LIVROS.filter(function (l) { return l.para === quem; }), net = juntos.filter(function (l) { return l.para === quem || l.para === 'ambos'; }), dele = window.LIVROS.concat(juntos).filter(function (l) { return l.para === outro; });
    var ult = P.ultimo && P.marca[P.ultimo] ? todos.filter(function (l) { return l.id === P.ultimo; })[0] : null, lidos = Object.keys(P.lidos).length;
    function prat(t, ls) { return ls.length ? '<section><h2>' + t + '</h2><div class="prat">' + ls.map(cartao).join('') + '</div></section>' : ''; }
    ecra('t-estante l-' + quem, '<header class="topo"><button class="eu" aria-label="Mudar de leitor">' + fig(L.fig) + '<b>' + L.nome + '</b></button><div class="nums"><span>' + fig('📚') + '<b>' + lidos + '</b> ' + (lidos === 1 ? 'livro lido' : 'livros lidos') + '</span><span>' + fig('📖') + '<b>' + P.pags + '</b> ' + (P.pags === 1 ? 'página' : 'páginas') + '</span><span>' + fig('📅') + '<b>' + P.dias.length + '</b> ' + (P.dias.length === 1 ? 'dia a ler' : 'dias a ler') + '</span></div>' + engrenagem() + '</header>' +
      (ult ? '<button class="cont" data-l="' + esc(ult.id) + '">' + fig('📖') + '<span>Continuar a ler <b>' + esc(ult.titulo) + '</b></span></button>' : '') +
      prat('Os meus livros', meus) + prat('Livros novos que juntámos', net) + prat('Espreitar a estante ' + (outro === 'laura' ? 'da Laura' : 'do Simão'), dele));
    clicar('.livro,.cont', function (e) { A.som.pagina(); abrir(e.getAttribute('data-l')); }); clicar('.eu', function () { A.som.toque(); ecraQuem(); }); ligarEng();
  }

  /* ---------- Leitor ---------- */
  function abrir(id, pg) {
    var l = livro(id); if (!l) return estante();
    var tot = l.pdf ? l.n : l.paginas.length, i = pg != null ? pg : (P.marca[id] || 0), hist = [], entrou = Date.now(), aFalar = false, doc = null, urls = [], morto = false;
    if (l.ramos || i >= tot) i = pg || 0;
    P.ultimo = id; salvar();
    ecra('t-livro f-' + P.fundo + ' l-' + quem, '<div class="lt"><button class="ib sair" aria-label="Voltar à estante">' + SETA.x + '</button><div class="lt-t">' + esc(l.titulo) + '</div><button class="ib ouvir">' + fig('🔊') + '<span>Ouvir</span></button><button class="ib aa" aria-label="Tamanho e cor">Aa</button></div><div class="folha"></div><div class="lb"><button class="vira ant" aria-label="Página anterior">' + SETA.e + '</button><button class="prog" aria-label="Capítulos"><i></i><span></span></button><button class="vira seg" aria-label="Página seguinte">' + SETA.d + '</button></div><div class="menu-aa" hidden></div>');
    var folha = $('.folha'), menu = $('.menu-aa');
    limpar = function () { contar(false); morto = true; urls.forEach(function (u) { URL.revokeObjectURL(u); }); if (doc) doc.destroy(); document.removeEventListener('keydown', tecla); window.removeEventListener('resize', rodou); };

    function contar(pagina) { // só conta páginas lidas com calma
      var s = Math.min(180, (Date.now() - entrou) / 1000); entrou = Date.now(); P.seg += Math.round(s);
      if (pagina && s >= 2) { P.pags++; var h = hoje(); if (P.dias.indexOf(h) < 0) P.dias.push(h); } salvar();
    }
    function palavras(t, ini) { // envolve cada palavra para tocar e para acompanhar a voz
      var o = '', re = /[A-Za-zÀ-ÿ0-9]+(?:-[A-Za-zÀ-ÿ]+)*/g, m, k = 0;
      while ((m = re.exec(t))) { o += esc(t.slice(k, m.index)) + '<span class="w" data-i="' + (ini + m.index) + '">' + esc(m[0]) + '</span>'; k = m.index + m[0].length; }
      return o + esc(t.slice(k));
    }
    var falado = '';
    function txt(t, cls) { var ini = falado.length; falado += t + '\n'; var k = 0; return '<div class="txt ' + (cls || '') + '">' + t.split('\n').map(function (p) { var h = p ? '<p>' + palavras(p, ini + k) + '</p>' : '<p class="esp"></p>'; k += p.length + 1; return h; }).join('') + '</div>'; }

    function mostra(dir) {
      A.calar(); aFalar = false; botao(); esconde(); falado = '';
      var p = l.pdf ? {} : l.paginas[i], h = '', img = '';
      $('.prog span').textContent = l.ramos ? (hist.length ? 'Escolhas: ' + hist.length : 'Início') : (i + 1) + ' de ' + tot; $('.prog i').style.width = (l.ramos ? Math.min(100, (hist.length + 1) * 16) : (i + 1) / tot * 100) + '%';
      $('.ant').disabled = l.ramos ? !hist.length : i === 0; $('.seg').style.visibility = l.ramos ? 'hidden' : '';
      if (l.pdf) { folha.innerHTML = '<div class="pdf"><canvas></canvas><p class="espera">A abrir a página...</p></div>'; marca(); return pdf(); }
      if (p.c) img = '<div class="im">' + cena(p.c) + '</div>';
      else if (p.img) img = '<div class="im foto"><img alt="" data-k="' + esc(p.img) + '"></div>';
      if (p.cap) h += '<h2 class="cap">' + esc(p.cap) + '</h2>';
      if (i === 0 && l.intro) h += '<p class="intro">' + esc(l.intro) + '</p>';
      if (p.fim) h += '<h2 class="cap">Final: ' + esc(p.fim) + '</h2>';
      if (p.t) h += txt(p.t);
      if (p.k === 'piada') h += txt(p.q, 'perg') + '<button class="bt revela">Ver a resposta</button><div class="resp" hidden></div>';
      if (p.k === 'vf') h += txt(p.q, 'perg') + '<div class="vf"><button class="bt" data-v="1">Verdade</button><button class="bt" data-v="0">Mentira</button></div><div class="resp" hidden></div>';
      if (p.k === 'palpite') h += '<div class="ops">' + p.o.map(function (o) { return '<button class="op">' + opcao(o) + '</button>'; }).join('') + '</div><div class="resp" hidden></div>';
      if (p.e) h += '<div class="ops esc">' + p.e.map(function (e, n) { return '<button class="op" data-e="' + n + '">' + esc(e[0]) + '</button>'; }).join('') + '</div>';
      if (p.fim) { var f = P.finais[id] || (P.finais[id] = []); if (f.indexOf(p.id) < 0) f.push(p.id); salvar(); var nf = l.paginas.filter(function (x) { return x.fim; }).length; h += '<p class="achados">Já descobriste ' + f.length + ' de ' + nf + ' finais.</p><div class="ops"><button class="op outra">Procurar outro final</button><button class="op termina">Fechar o livro</button></div>'; }
      folha.innerHTML = '<div class="pg ' + (img ? '' : 'so') + (P.maiusc ? ' mai' : '') + ' d' + (dir || 0) + '">' + img + '<div class="tx"><div class="tx-d">' + h + '</div></div></div>';
      ajusta(); marca();
      var im = $('.foto img'); if (im) { var eu = i; A.bd.ficheiro(id + ':' + p.img).then(function (b) { if (b && eu === i && !morto) { var u = URL.createObjectURL(new Blob([b])); urls.push(u); im.onload = ajusta; im.src = u; } }, function () {}); }
      function resp(t) { var r = $('.resp'); r.hidden = false; r.innerHTML = txt(t); ajusta(); r.scrollIntoView && r.scrollIntoView({ block: 'nearest' }); }
      clicar('.revela', function (e) { e.remove(); A.som.festa(); resp(p.r); });
      clicar('.vf .bt', function (e) { var ok = (e.getAttribute('data-v') === '1') === p.v; $$('.vf .bt').forEach(function (b) { b.disabled = true; if ((b.getAttribute('data-v') === '1') === p.v) b.classList.add('certo'); }); if (ok) A.som.certo(); else A.som.ainda(); resp((ok ? 'Descobriste! ' : 'Essa enganava bem! ') + 'É ' + (p.v ? 'verdade' : 'mentira') + '. ' + p.r); }, folha);
      if (p.k === 'palpite') clicar('.op', function (e) { $$('.op', folha).forEach(function (b) { b.disabled = true; }); e.classList.add('certo'); A.som.certo(); resp(p.r); }, folha);
      clicar('.esc .op', function (e) { contar(true); hist.push(i); var al = p.e[+e.getAttribute('data-e')][1]; l.paginas.forEach(function (x, n) { if (x.id === al) i = n; }); A.som.pagina(); mostra(1); }, folha);
      clicar('.outra', function () { contar(true); hist = []; i = 0; mostra(-1); }, folha); clicar('.termina', function () { contar(true); fim(l); }, folha);
      clicar('.w', toca, folha);
    }
    function marca() { if (!l.ramos) { P.marca[id] = i; salvar(); } }
    var TAM = [0, 18, 22, 28, 35, 43];
    function ajusta() { // a letra encolhe um pouco se a página não couber; depois disso, desliza
      var t = $('.tx-d', folha), c = $('.tx', folha); if (!t) return;
      var larg = innerWidth < 600 ? 0.82 : 1, s = TAM[P.letra] * larg, m = s * 0.74; t.style.fontSize = s + 'px';
      while (s > m && t.scrollHeight > c.clientHeight - 16) { s -= 1; t.style.fontSize = s + 'px'; }
    }
    function rodou() { if (l.pdf) pdf(); else ajusta(); }
    function anda(d) {
      if (l.ramos) { if (d < 0 && hist.length) { i = hist.pop(); A.som.pagina(); mostra(-1); } return; }
      if (d < 0 && i > 0) { i--; entrou = Date.now(); A.som.pagina(); mostra(-1); }
      if (d > 0) { contar(true); if (i < tot - 1) { i++; A.som.pagina(); mostra(1); } else fim(l); }
    }
    function tecla(e) { if (e.key === 'ArrowRight') anda(1); if (e.key === 'ArrowLeft') anda(-1); }

    /* tocar numa palavra: ouvir e ver as sílabas */
    function toca(e, ev) {
      ev.stopPropagation(); var w = e.textContent, ja = e.classList.contains('sel'); esconde(); if (ja) return;
      parar(); e.classList.add('sel'); var low = w.toLowerCase(); P.palavras[low] = (P.palavras[low] || 0) + 1; salvar();
      bolha.innerHTML = '<b>' + A.silabas(w).map(function (s, n) { return '<i class="s' + n % 2 + '">' + esc(s) + '</i>'; }).join('') + '</b>'; bolha.className = 'bolha' + (P.maiusc ? ' mai' : ''); bolha.hidden = false;
      var r = e.getBoundingClientRect(), bw = bolha.offsetWidth, bh = bolha.offsetHeight, y = r.top - bh - 12; if (y < 6) y = r.bottom + 12;
      bolha.style.left = Math.max(8, Math.min(innerWidth - bw - 8, r.left + r.width / 2 - bw / 2)) + 'px'; bolha.style.top = y + 'px';
      A.falar(w, Math.min(P.vel, 0.75));
    }
    folha.addEventListener('click', function () { esconde(); menu.hidden = true; });

    /* ouvir a página */
    function botao() { var b = $('.ouvir'); if (!b) return; b.classList.toggle('on', aFalar); $('span', b).textContent = aFalar ? 'Parar' : 'Ouvir'; }
    function parar() { A.calar(); aFalar = false; botao(); $$('.w.lendo').forEach(function (x) { x.classList.remove('lendo'); }); }
    function ouvir() {
      if (aFalar) return parar(); esconde();
      if (!A.temVoz()) return aviso('Este aparelho não tem voz para ler em voz alta.');
      var fr = [], re = /[^.!?…\n]+[.!?…]*[»”"]?/g, m; while ((m = re.exec(falado))) if (/[A-Za-zÀ-ÿ0-9]/.test(m[0])) fr.push({ t: m[0].replace(/[—–«»•]/g, ' '), ini: m.index });
      if (!fr.length) return aviso('Esta página não tem texto que eu consiga ler.');
      aFalar = true; botao(); var ws = $$('.w', folha);
      function marcaW(f) { ws.forEach(function (x) { x.classList.toggle('lendo', f(+x.getAttribute('data-i'))); }); }
      A.falar(fr, P.vel, {
        frase: function (f) { marcaW(function (k) { return k >= f.ini && k < f.ini + f.t.length; }); },
        palavra: function (k) { var a = -1; ws.forEach(function (x) { var v = +x.getAttribute('data-i'); if (v <= k && v > a) a = v; }); marcaW(function (v) { return v === a; }); },
        fim: function () { aFalar = false; botao(); marcaW(function () { return false; }); }
      });
    }

    /* PDF */
    var tarefa = null, vezPdf = 0;
    function pdf() {
      var eu = ++vezPdf, n = i + 1;
      (doc ? Promise.resolve(doc) : Promise.all([A.importar.pdfjs(), A.bd.ficheiro(id + ':pdf')]).then(function (r) { if (!r[1]) throw 0; return r[0].getDocument({ data: new Uint8Array(r[1]), isEvalSupported: false }).promise; }).then(function (d) { doc = d; return d; }))
        .then(function (d) { return d.getPage(n); }).then(function (pg) {
          if (eu !== vezPdf || morto) return; if (tarefa) tarefa.cancel();
          var cv = $('canvas', folha), v0 = pg.getViewport({ scale: 1 }), cx = $('.pdf', folha), esc1 = Math.min(cx.clientWidth / v0.width, cx.clientHeight / v0.height); if (P.letra > 4) esc1 = cx.clientWidth / v0.width;
          var d = Math.min(2, window.devicePixelRatio || 1), v = pg.getViewport({ scale: esc1 * d }); cv.width = v.width; cv.height = v.height; cv.style.width = v.width / d + 'px'; cv.style.height = v.height / d + 'px';
          tarefa = pg.render({ canvasContext: cv.getContext('2d'), viewport: v });
          pg.getTextContent().then(function (t) { if (eu === vezPdf) falado = t.items.map(function (x) { return x.str; }).join(' ').replace(/\s+/g, ' '); }, function () {});
          return tarefa.promise.then(function () { var e = $('.espera', folha); if (e) e.remove(); }, function () {});
        }).catch(function () { var e = $('.espera', folha); if (e) e.textContent = 'Não consegui abrir esta página.'; });
    }

    /* letra, fundo, velocidade */
    function menuAA() {
      menu.innerHTML = '<div class="ln"><span>Letra</span><button data-a="-">A−</button><button data-a="+" class="g">A+</button></div><div class="ln"><span>Papel</span>' + [['creme', 'Creme'], ['branco', 'Branco'], ['noite', 'Noite']].map(function (f) { return '<button class="fd ' + f[0] + (P.fundo === f[0] ? ' on' : '') + '" data-f="' + f[0] + '">' + f[1] + '</button>'; }).join('') + '</div><div class="ln"><span>Voz</span>' + [[0.75, 'Devagar'], [0.95, 'Normal'], [1.15, 'Rápida']].map(function (v) { return '<button data-v="' + v[0] + '" class="' + (P.vel === v[0] ? 'on' : '') + '">' + v[1] + '</button>'; }).join('') + '</div><div class="ln"><span>Letras</span><button data-m="0" class="' + (P.maiusc ? '' : 'on') + '">abc</button><button data-m="1" class="' + (P.maiusc ? 'on' : '') + '">ABC</button></div>';
      clicar('button', function (b, ev) {
        ev.stopPropagation(); var g = function (k) { return b.getAttribute('data-' + k); };
        if (g('a')) P.letra = Math.max(1, Math.min(5, P.letra + (g('a') === '+' ? 1 : -1))); if (g('f')) { P.fundo = g('f'); document.body.className = 't-livro f-' + P.fundo + ' l-' + quem; } if (g('v')) P.vel = +g('v'); if (g('m')) P.maiusc = g('m') === '1';
        salvar(); var pg = $('.pg', folha); if (pg) pg.classList.toggle('mai', P.maiusc); rodou(); menuAA();
      }, menu);
    }
    clicar('.sair', function () { A.som.toque(); estante(); }); clicar('.ouvir', ouvir); clicar('.aa', function () { esconde(); menu.hidden = !menu.hidden; if (!menu.hidden) menuAA(); });
    var caps = l.pdf || l.ramos ? [] : l.paginas.map(function (p, n) { return p.cap ? [p.cap, n] : null; }).filter(Boolean);
    clicar('.prog', function () { // índice de capítulos
      if (caps.length < 2) return; parar(); esconde(); var d = document.createElement('div'); d.className = 'veu';
      d.innerHTML = '<div class="cartao-p indice"><h2>Capítulos</h2>' + caps.map(function (c) { return '<button class="op" data-n="' + c[1] + '"><span>' + esc(c[0]) + '</span></button>'; }).join('') + '<button class="bt cheio">Fechar</button></div>';
      document.body.appendChild(d); d.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b && e.target !== d) return; if (b && b.hasAttribute('data-n')) { i = +b.getAttribute('data-n'); entrou = Date.now(); A.som.pagina(); mostra(1); } document.body.removeChild(d); });
    });
    clicar('.ant', function () { anda(-1); }); clicar('.seg', function () { anda(1); });
    var x0 = null, y0; folha.addEventListener('touchstart', function (e) { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; }, { passive: true });
    folha.addEventListener('touchend', function (e) { if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null; if (window.visualViewport && visualViewport.scale > 1.05) return; if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) anda(dx < 0 ? 1 : -1); }, { passive: true });
    document.addEventListener('keydown', tecla); window.addEventListener('resize', rodou);
    mostra(0);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (!morto && !l.pdf) ajusta(); });
  }

  /* ---------- Fim do livro ---------- */
  function fim(l, calmo) {
    if (!calmo) { var x = P.lidos[l.id] || (P.lidos[l.id] = { n: 0 }); x.n++; x.dia = hoje(); delete P.marca[l.id]; if (P.ultimo === l.id) P.ultimo = null; salvar(); }
    var rs = P.resumos[l.id], temP = l.perguntas && l.perguntas.length, el = ELOGIOS[P.lidos[l.id].n % ELOGIOS.length];
    ecra('t-fim l-' + quem, '<div class="cx fim"><div class="grande">' + fig(l.premio || '🌟') + '</div><h1>Fim!</h1><p class="sub">' + el + '</p>' + (l.conversa ? '<div class="conv">' + fig('💬') + '<p>' + esc(l.conversa) + '</p></div>' : '') +
      '<div class="ops">' + (P.resumo ? '<button class="op forte res">' + fig('✏️') + '<span>' + (rs ? 'Ver ou melhorar o meu resumo' : 'Escrever o resumo') + '</span></button>' : '') + (temP ? '<button class="op per">' + fig('🧩') + '<span>Perguntas sobre o livro</span></button>' : '') + '<button class="op rel">' + fig('📖') + '<span>Ler outra vez</span></button><button class="op est">' + fig('📚') + '<span>Voltar à estante</span></button></div>' + (l.nota ? '<p class="nota">' + esc(l.nota) + '</p>' : '') + (l.fonte ? '<p class="nota">Origem: ' + esc(l.fonte) + '</p>' : '') + '</div>');
    if (!calmo) { A.som.festa(); A.confetis(); if (quem === 'laura') setTimeout(function () { A.falar('Fim! ' + el, P.vel); }, 900); }
    clicar('.res', function () { resumo(l); }); clicar('.per', function () { perguntas(l); }); clicar('.rel', function () { abrir(l.id, 0); }); clicar('.est', estante);
  }

  /* ---------- Perguntas ---------- */
  function perguntas(l) {
    var n = 0;
    function uma() {
      var q = l.perguntas[n], ord = q.o.map(function (_, k) { return k; }).sort(function () { return Math.random() - .5; }), falhou = false;
      ecra('t-perg l-' + quem, '<div class="cx"><button class="ib sair" aria-label="Voltar">' + SETA.x + '</button><p class="conta">Pergunta ' + (n + 1) + ' de ' + l.perguntas.length + '</p><h1 class="pq">' + esc(q.p) + '</h1><button class="bt ouve">' + fig('🔊') + ' Ouvir</button><div class="ops">' + ord.map(function (k) { return '<button class="op" data-k="' + k + '">' + opcao(q.o[k]) + '</button>'; }).join('') + '</div><div class="diz"></div></div>');
      function dizer() { A.falar([{ t: q.p, ini: 0 }].concat(ord.map(function (k) { return { t: q.o[k].replace(/^[^A-Za-zÀ-ÿ0-9]+/, ''), ini: 0 }; })), P.vel); }
      clicar('.ouve', dizer); if (quem === 'laura') dizer(); clicar('.sair', function () { fim(l, true); });
      clicar('.op', function (e) {
        if (e.getAttribute('data-k') === '0') {
          $$('.op').forEach(function (b) { b.disabled = true; }); e.classList.add('certo'); A.som.certo(); var m = falhou ? 'Isso! Pensaste outra vez e descobriste.' : 'Isso! Leste com atenção.';
          $('.diz').innerHTML = '<p>' + m + '</p><button class="bt cheio mais">Continuar</button>'; if (quem === 'laura') A.falar(m, P.vel);
          clicar('.mais', function () { n++; if (n < l.perguntas.length) uma(); else { P.perg[l.id] = hoje(); salvar(); A.som.festa(); A.confetis(); fim(l, true); } });
        } else {
          falhou = true; e.disabled = true; e.classList.add('nao'); A.som.ainda(); var d = 'Ainda não é essa. Queres espreitar a página outra vez?';
          $('.diz').innerHTML = '<p>' + d + '</p><button class="bt pista">Ver a página</button>'; if (quem === 'laura') A.falar(d, P.vel);
          clicar('.pista', function () { espreita(l, q.pag - 1); });
        }
      });
    }
    uma();
  }
  function espreita(l, k) {
    var p = l.paginas[k], d = document.createElement('div'); d.className = 'veu'; d.innerHTML = '<div class="cartao-p">' + cena(p.c, true) + '<div class="ct">' + esc(p.t).replace(/\n/g, '<br>') + '</div><button class="bt cheio">Já vi</button></div>';
    document.body.appendChild(d); $('button', d).addEventListener('click', function () { A.calar(); d.remove(); }); if (quem === 'laura') A.falar(p.t.replace(/—/g, ' '), P.vel);
  }

  /* ---------- Resumo ---------- */
  function resumo(l) {
    var hs = P.resumos[l.id] || (P.resumos[l.id] = []), ras = A.ler('ras_' + quem + '_' + l.id, null), ult = hs[hs.length - 1], ini = ras != null ? ras : ult ? ult.t : '';
    ecra('t-res l-' + quem, '<div class="cx larga"><button class="ib sair" aria-label="Voltar">' + SETA.x + '</button><h1>O meu resumo</h1><p class="sub">' + esc(l.titulo) + '</p><p class="pedido">' + esc(window.pedidoResumo(l)) + '</p><textarea spellcheck="true" lang="pt-PT" rows="8" placeholder="Escreve aqui, por palavras tuas..."></textarea><div class="ln2"><span class="ct-p"></span><span class="ajuda-m">Também podes ditar com o microfone do teclado.</span></div><button class="bt cheio aval">Avaliar o meu resumo</button><div class="aval-r"></div></div>');
    var ta = $('textarea'), R = $('.aval-r'); ta.value = ini;
    function c() { var n = (ta.value.match(/[A-Za-zÀ-ÿ0-9]+/g) || []).length; $('.ct-p').textContent = plural(n, 'palavra', 'palavras'); $('.aval').disabled = n < 3; A.guardar('ras_' + quem + '_' + l.id, ta.value); }
    ta.addEventListener('input', c); c();
    clicar('.sair', function () { fim(l, true); });
    clicar('.aval', function () {
      ta.blur(); var a = window.avaliarResumo(l, ta.value), ant = hs[hs.length - 1];
      if (!ant || ant.t !== ta.value) { hs.push({ t: ta.value, d: hoje(), nivel: a.nivel, ha: a.ha.length, total: a.total }); if (hs.length > 12) hs.splice(1, 1); salvar(); } else ant = hs[hs.length - 2];
      var mel = ant && a.ha.length > ant.ha ? '<p class="melhor">' + fig('🌱') + ' Na versão anterior tinhas ' + plural(ant.ha, 'ideia', 'ideias') + '. Agora tens ' + a.ha.length + '. Rever fez diferença!</p>' : '';
      function li(x) { return '<li>' + x + '</li>'; }
      R.innerHTML = '<div class="ver n' + a.nivel + '"><div class="med">' + [1, 2, 3].map(function (k) { return '<i class="' + (a.nivel >= k ? 'on' : '') + '"></i>'; }).join('') + '</div><h2>' + a.titulo + '</h2><p>' + a.frase + '</p></div>' + mel +
        '<div class="duas"><div class="ha"><h3>' + fig('✅') + ' O que já lá está</h3>' + (a.ha.length + a.fortes.length ? '<ul>' + a.ha.concat(a.fortes).map(esc).map(li).join('') + '</ul>' : '<p>Ainda não encontrei as ideias principais.</p>') + '</div><div class="fa"><h3>' + fig('🔎') + ' O que falta</h3>' + (a.falta.length ? '<ul>' + a.falta.map(function (f) { return li('<b>' + esc(f.n) + '.</b> ' + esc(f.p)); }).join('') + '</ul>' : '<p>As ideias importantes estão todas lá.</p>') + '</div></div>' +
        (a.dicas.length ? '<div class="di"><h3>' + fig('💡') + ' Para ficar ainda melhor</h3><ul>' + a.dicas.map(esc).map(li).join('') + '</ul></div>' : '') +
        '<div class="ops"><button class="op forte mlh">' + fig('✏️') + '<span>Melhorar o meu resumo</span></button><button class="op pag">' + fig('📖') + '<span>Voltar a ver o livro</span></button><button class="op gua">' + fig('📚') + '<span>Está pronto</span></button></div><p class="nota">Esta avaliação procura as ideias do livro nas palavras que escreveste. Se achas que uma ideia já lá está, lê o resumo a alguém e pergunta o que percebeu.</p>';
      if (a.nivel === 3) { A.som.festa(); A.confetis(); } else A.som.certo();
      R.scrollIntoView({ behavior: 'smooth' });
      clicar('.mlh', function () { window.scrollTo(0, 0); ta.focus(); }); clicar('.pag', function () { abrir(l.id, 0); }); clicar('.gua', function () { fim(l, true); });
    });
  }

  /* ---------- Área dos pais ---------- */
  function pais(aba) {
    quem = null;
    ecra('t-pais', '<div class="cx larga pais"><button class="ib sair" aria-label="Voltar">' + SETA.x + '</button><h1>Área dos pais</h1><div class="abas">' + [['juntar', 'Juntar livros'], ['leituras', 'Leituras e resumos'], ['opcoes', 'Opções']].map(function (a) { return '<button data-a="' + a[0] + '" class="' + (a[0] === aba ? 'on' : '') + '">' + a[1] + '</button>'; }).join('') + '</div><div class="corpo"></div></div>');
    clicar('.sair', ecraQuem); clicar('.abas button', function (b) { pais(b.getAttribute('data-a')); });
    ({ juntar: abaJuntar, leituras: abaLeituras, opcoes: abaOpcoes })[aba]($('.corpo'));
  }
  var SUG = [[16429, 'Contos para a infância', 'Guerra Junqueiro'], [30510, 'Contos dos irmãos Grimm', 'Jacob e Wilhelm Grimm'], [22015, 'As Minas de Salomão', 'H. Rider Haggard'], [29394, 'História alegre de Portugal', 'Manuel Pinheiro Chagas'], [30777, 'A Casa do Saltimbanco', 'Mme. de Stolz']];
  function abaJuntar(c) {
    c.innerHTML = '<section class="bl"><h2>' + fig('🌍') + ' Procurar livros livres na net</h2><p>Obras em domínio público, em português. Muitas são antigas ou do Brasil: vê sempre o princípio antes de juntar.</p><form class="proc"><input type="search" placeholder="Título, autor ou tema" aria-label="Procurar" required><select aria-label="Onde procurar"><option value="gut">Projeto Gutenberg</option><option value="wiki">Wikisource</option></select><button class="bt cheio">Procurar</button></form><p class="nota">Já escolhidos, para abrir com um toque:</p><div class="sug">' + SUG.map(function (s, n) { return '<button class="chip" data-s="' + n + '">' + esc(s[1]) + '</button>'; }).join('') + '</div><div class="res-n"></div></section>' +
      '<section class="bl"><h2>' + fig('📁') + ' Abrir um ficheiro</h2><p>EPUB, PDF ou texto. No <a href="https://storyweaver.org.in" target="_blank" rel="noopener">StoryWeaver</a> e no <a href="https://digitallibrary.io" target="_blank" rel="noopener">Global Digital Library</a> há livros ilustrados com licença aberta. No StoryWeaver, escolhe a língua Portuguese, cria uma conta grátis e descarrega o PDF do livro.</p><label class="bt cheio fich">Escolher ficheiro<input type="file" accept=".epub,.pdf,.txt,.html,.htm,application/epub+zip,application/pdf,text/plain,text/html"></label></section>' +
      '<section class="bl"><h2>' + fig('📋') + ' Colar uma história</h2><textarea rows="4" placeholder="Cola aqui o texto. Deixa uma linha em branco entre parágrafos."></textarea><button class="bt cheio colar">Continuar</button></section>' +
      '<section class="bl"><h2>' + fig('📚') + ' Livros que juntaste</h2><div class="meus"></div><p class="nota">Estes livros ficam guardados neste aparelho. Para os teres no outro tablet, junta-os lá também. Junta só livros que possas usar: em domínio público, com licença aberta ou teus.</p></section>';
    var rn = $('.res-n', c);
    function erro(e) { rn.innerHTML = '<p class="erro">' + esc(e && e.message || 'Algo correu mal. Tenta outra vez.') + '</p>'; }
    function procurar(q, onde) {
      rn.innerHTML = '<p>A procurar...</p>';
      A.importar[onde === 'gut' ? 'procurarGut' : 'procurarWiki'](q).then(function (rs) {
        if (!rs.length) { rn.innerHTML = '<p>Não encontrei nada com «' + esc(q) + '». Experimenta menos palavras ou o outro site.</p>'; return; }
        rn.innerHTML = rs.map(function (r, n) { return '<div class="linha"><div><b>' + esc(r.titulo) + '</b><small>' + esc(r.info) + '</small></div><button class="bt" data-n="' + n + '">Ver</button></div>'; }).join('');
        clicar('.linha .bt', function (b) { b.disabled = true; b.textContent = 'A abrir...'; var r = rs[+b.getAttribute('data-n')]; A.importar[r.de === 'gut' ? 'abrirGut' : 'abrirWiki'](r).then(previa, function (e) { b.disabled = false; b.textContent = 'Ver'; aviso(e.message); }); }, rn);
      }, erro);
    }
    $('.proc', c).addEventListener('submit', function (e) { e.preventDefault(); $('input', this).blur(); procurar($('input', this).value.trim(), $('select', this).value); });
    clicar('.chip', function (b) { var s = SUG[+b.getAttribute('data-s')]; rn.innerHTML = '<p>A abrir «' + esc(s[1]) + '»...</p>'; A.importar.abrirGut({ id: s[0], titulo: s[1], autor: s[2], url: 'https://www.gutenberg.org/ebooks/' + s[0] }).then(previa, erro); }, c);
    $('.fich input', c).addEventListener('change', function () { var f = this.files[0], lb = this.parentNode; if (!f) return; lb.firstChild.nodeValue = 'A abrir...'; A.importar.ficheiro(f).then(previa).catch(function (e) { lb.firstChild.nodeValue = 'Escolher ficheiro'; aviso(e.message || 'Não consegui abrir este ficheiro.'); }); this.value = ''; });
    clicar('.colar', function () { var t = $('.bl textarea', c).value.trim(); if (t.length < 20) return aviso('Cola primeiro o texto da história.'); previa({ titulo: '', blocos: A.importar.deTexto(t) }); }, c);
    $('.meus', c).innerHTML = juntos.length ? juntos.map(function (l) { return '<div class="linha"><div><b>' + esc(l.titulo) + '</b><small>' + (l.para === 'ambos' ? 'Para os dois' : 'Para ' + (l.para === 'laura' ? 'a Laura' : 'o Simão')) + ' · ' + plural(l.pdf ? l.n : l.paginas.length, 'página', 'páginas') + '</small></div><button class="bt tira" data-t="' + esc(l.id) + '">Tirar</button></div>'; }).join('') : '<p>Ainda não juntaste nenhum.</p>';
    clicar('.tira', function (b) { if (!b.classList.contains('sim')) { b.classList.add('sim'); b.textContent = 'Tirar mesmo?'; return; } var l = livro(b.getAttribute('data-t')); A.bd.tirar(l).then(function () { juntos = juntos.filter(function (x) { return x !== l; }); pais('juntar'); }, function () { aviso('Não consegui tirar o livro.'); }); }, c);
  }
  var CORES = ['#e76f51', '#2a9d8f', '#457b9d', '#9b5de5', '#f4a261', '#d6336c', '#6a994e', '#bc6c25'], FIGS = ['📖', '🐉', '🚀', '🐶', '🌟', '🏰', '🦊', '🌊', '⚽', '🦄', '🧭', '👑'];
  function previa(d) {
    if (!d.pdf && !d.blocos.some(function (b) { return b.t || b.img; })) return aviso('Este livro não tem texto que eu consiga ler.'), pais('juntar');
    var tudo = (d.blocos || []).map(function (b) { return b.t || ''; }).join('\n'), ant = !d.pdf && A.importar.antigo(tudo), f = FIGS[Math.floor(Math.random() * FIGS.length)], para = 'simao', H = d.pdf ? [] : A.importar.historias(d.blocos), muitas = H.length > 2;
    ecra('t-pais', '<div class="cx larga pais"><button class="ib sair" aria-label="Voltar">' + SETA.x + '</button><h1>Juntar este livro</h1><label class="cp">Título<input class="ti" maxlength="90"></label><label class="cp">Autor<input class="au" maxlength="90"></label><div class="cp">Para quem?<div class="seg3"><button data-p="laura">Laura</button><button data-p="simao" class="on">Simão</button><button data-p="ambos">Os dois</button></div></div><div class="cp">Capa<div class="figs">' + FIGS.map(function (x) { return '<button data-g="' + x + '" class="' + (x === f ? 'on' : '') + '">' + fig(x) + '</button>'; }).join('') + '</div></div>' +
      (ant ? '<label class="ck"><input type="checkbox" class="mod" checked> Atualizar a escrita antiga (é uma aproximação: podem ficar palavras estranhas)</label>' : '') + (d.pdf ? '<p>PDF com ' + plural(d.n, 'página', 'páginas') + '. As páginas aparecem como no original.</p>' : (muitas ? '<div class="cp">Que histórias queres juntar?<p class="nota">Toca no nome para ler a história antes de a escolher. Há contos antigos tristes ou assustadores.</p><div class="hist">' + H.map(function (h, n) { return '<div class="linha"><label class="ck"><input type="checkbox" data-h="' + n + '"' + (H.length < 9 ? ' checked' : '') + '></label><button class="hn" data-n="' + n + '">' + esc(h.n) + '<small>cerca de ' + plural(Math.max(1, Math.round(h.tam / 900)), 'minuto', 'minutos') + '</small></button></div>'; }).join('') + '</div></div>' : '') + '<div class="cp"><span class="am-t">Como começa</span><div class="amostra"></div></div>') + '<p class="tamanho"></p><button class="bt cheio guarda">Pôr na estante</button></div>');
    $('.ti').value = (d.titulo || '').trim(); $('.au').value = (d.autor || '').trim();
    function escolhidas() { return $$('.hist input').filter(function (x) { return x.checked; }).map(function (x) { return H[+x.getAttribute('data-h')]; }); }
    function paginas() { var B = d.blocos; if (muitas) { B = []; escolhidas().forEach(function (h) { B.push({ h: h.n }); B = B.concat(h.b); }); } if (ant && $('.mod').checked) B = B.map(function (b) { return b.img ? b : b.h ? { h: A.importar.modernizar(b.h) } : { t: A.importar.modernizar(b.t) }; }); return A.importar.paginar(B, para === 'ambos' ? 340 : LEITORES[para].tam); }
    function ver() { if (d.pdf) return; var p = paginas(); $('.tamanho').textContent = 'Escolhe pelo menos uma história.'; $('.guarda').disabled = !p.length; if (!p.length) return; if (!muitas) $('.amostra').textContent = p.filter(function (x) { return x.t; }).slice(0, 5).map(function (x) { return x.t; }).join('\n\n').slice(0, 1200); $('.tamanho').textContent = 'Fica com ' + plural(p.length, 'página', 'páginas') + '.' + (p.length > 250 ? ' É um livro comprido!' : ''); }
    $$('.hist input').forEach(function (x) { x.addEventListener('change', ver); });
    clicar('.hn', function (b) { var h = H[+b.getAttribute('data-n')], t = h.b.map(function (x) { return x.t || ''; }).join('\n\n'); $('.am-t').textContent = h.n; $('.amostra').textContent = ant && $('.mod').checked ? A.importar.modernizar(t) : t; $('.amostra').scrollTop = 0; $('.amostra').scrollIntoView({ behavior: 'smooth', block: 'center' }); });
    if (muitas) $('.amostra').textContent = 'Toca no nome de uma história para a leres aqui.';
    ver(); if (ant) $('.mod').addEventListener('change', ver);
    clicar('.seg3 button', function (b) { para = b.getAttribute('data-p'); $$('.seg3 button').forEach(function (x) { x.classList.toggle('on', x === b); }); ver(); }); clicar('.figs button', function (b) { f = b.getAttribute('data-g'); $$('.figs button').forEach(function (x) { x.classList.toggle('on', x === b); }); });
    clicar('.sair', function () { pais('juntar'); });
    clicar('.guarda', function (b) {
      var t = $('.ti').value.trim(); if (!t) { $('.ti').focus(); return aviso('Falta o título.'); } var es = muitas ? escolhidas() : []; if (es.length === 1 && t === (d.titulo || '').trim()) t = es[0].n;
      b.disabled = true; b.textContent = 'A guardar...';
      var l = { id: 'n' + Date.now(), para: para, titulo: t, autor: $('.au').value.trim(), cor: CORES[Math.floor(Math.random() * CORES.length)], fig: f, fonte: d.fonte || '' }, fs = [];
      if (d.pdf) { l.pdf = true; l.n = d.n; fs.push(['pdf', d.pdf]); } else { l.paginas = paginas(); var us = {}; l.paginas.forEach(function (p) { if (p.img) us[p.img] = 1; }); Object.keys(us).forEach(function (k) { fs.push([k, d.imgs[k]]); }); }
      fs.reduce(function (p, x) { return p.then(function () { return A.bd.porFicheiro(l.id + ':' + x[0], x[1]); }); }, Promise.resolve()).then(function () { return A.bd.por(l); }).then(function () { juntos.push(l); if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); A.som.festa(); pais('juntar'); aviso('«' + t + '» já está na estante.'); }, function () { A.bd.tirar(l).catch(function () {}); b.disabled = false; b.textContent = 'Pôr na estante'; aviso('Não consegui guardar. O aparelho pode estar sem espaço.'); });
    });
  }
  function abaLeituras(c) {
    c.innerHTML = Object.keys(LEITORES).map(function (k) {
      var p = perfil(k), L = LEITORES[k], ids = Object.keys(p.lidos), pal = Object.keys(p.palavras).sort(function (a, b) { return p.palavras[b] - p.palavras[a]; }).slice(0, 14);
      var rs = Object.keys(p.resumos).filter(function (id) { return p.resumos[id].length; });
      return '<section class="bl"><h2>' + fig(L.fig) + ' ' + L.nome + '</h2><p><b>' + p.pags + '</b> páginas em <b>' + p.dias.length + '</b> dias, cerca de <b>' + Math.round(p.seg / 60) + '</b> minutos de leitura.</p>' + (ids.length ? '<p>Livros lidos: ' + ids.map(function (i) { var l = livro(i); return esc(l ? l.titulo : 'livro retirado') + (p.lidos[i].n > 1 ? ' (' + p.lidos[i].n + ' vezes)' : ''); }).join(', ') + '.</p>' : '<p>Ainda não acabou nenhum livro.</p>') + (pal.length ? '<p>Palavras que quis ouvir: ' + pal.map(esc).join(', ') + '.</p>' : '') +
        rs.map(function (id) { var l = livro(id), h = p.resumos[id], u = h[h.length - 1]; return '<details><summary>Resumo de ' + esc(l ? l.titulo : 'livro retirado') + ' · ' + u.ha + ' de ' + u.total + ' ideias · ' + plural(h.length, 'versão', 'versões') + '</summary>' + h.slice().reverse().map(function (x) { return '<div class="versao"><small>' + x.d.split('-').reverse().join('/') + ' · ' + x.ha + ' de ' + x.total + ' ideias</small><p>' + esc(x.t).replace(/\n/g, '<br>') + '</p></div>'; }).join('') + '</details>'; }).join('') + '</section>';
    }).join('');
  }
  function abaOpcoes(c) {
    var v = A.vozInfo();
    c.innerHTML = '<section class="bl"><h2>Voz</h2><p>' + (v ? 'A app está a ler com a voz «' + esc(v.name) + '» (' + esc(v.lang) + ').' + (/pt[-_]PT/i.test(v.lang) ? '' : ' Não é uma voz de Portugal. Nas definições do tablet podes instalar a voz «Português (Portugal)».') : 'Este aparelho não tem uma voz em português. Podes instalar uma nas definições do tablet, em acessibilidade ou conversão de texto em voz.') + '</p><button class="bt ex">Experimentar a voz</button></section><section class="bl"><h2>Sons</h2><label class="ck"><input type="checkbox" class="som"' + (A.ler('som', true) ? ' checked' : '') + '> Sons ao virar a página e no fim dos livros</label></section><section class="bl"><h2>Resumo no fim dos livros</h2>' + Object.keys(LEITORES).map(function (k) { return '<label class="ck"><input type="checkbox" class="rz" data-k="' + k + '"' + (perfil(k).resumo ? ' checked' : '') + '> ' + LEITORES[k].nome + '</label>'; }).join('') + '</section><section class="bl"><h2>Sobre</h2><p>Os livros de origem são textos originais desta app e dois contos tradicionais portugueses recontados. Figuras: Fluent Emoji, da Microsoft (licença MIT). Letras: Andika e Baloo 2 (licença OFL). Tudo o que é escrito aqui fica só neste aparelho.</p></section>';
    clicar('.ex', function () { A.falar('Olá! Vamos ler um livro?', 0.9); }, c); $('.som', c).addEventListener('change', function () { A.guardar('som', this.checked); });
    $$('.rz', c).forEach(function (x) { x.addEventListener('change', function () { var k = x.getAttribute('data-k'), p = perfil(k); p.resumo = x.checked; A.guardar('p_' + k, p); }); });
  }

  /* ---------- Começar ---------- */
  function comeca() {
    var q = new URLSearchParams(location.search), l = q.get('leitor');
    if (LEITORES[l]) { entrar(l); if (q.get('livro')) abrir(q.get('livro'), +q.get('p') || 0); } else ecraQuem();
  }
  var feito = false; function vai(x) { if (feito) return; feito = true; juntos = x || []; comeca(); }
  A.bd.livros().then(vai, function () { vai([]); }); setTimeout(function () { vai([]); }, 2500);
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(function () {});
})();
