/* Base: memória, voz, sons, sílabas. Compatível com iOS 12. */
(function () {
  var A = window.App = {};
  A.ler = function (k, d) { try { var v = localStorage.getItem('estante_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  A.guardar = function (k, v) { try { localStorage.setItem('estante_' + k, JSON.stringify(v)); } catch (e) {} };
  A.esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  A.$ = function (s, r) { return (r || document).querySelector(s); };
  A.$$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- Voz (pt-PT) ---------- */
  var voz = null, SS = window.speechSynthesis;
  function escolher() {
    if (!SS) return; var vs = SS.getVoices(), f = function (re) { return vs.filter(re)[0]; };
    voz = f(function (v) { return /pt[-_]PT/i.test(v.lang) && /joana|catarina|helena|fernanda|raquel|duarte/i.test(v.name); }) || f(function (v) { return /pt[-_]PT/i.test(v.lang); }) || f(function (v) { return /^pt/i.test(v.lang); }) || null;
  }
  if (SS) { escolher(); SS.onvoiceschanged = escolher; }
  A.temVoz = function () { return !!SS; };
  A.vozInfo = function () { escolher(); return voz; };
  var vez = 0;
  A.calar = function () { vez++; if (SS) try { SS.cancel(); } catch (e) {} };
  /* frases: [{t, ini}] ; cb.palavra(indice no texto) ; cb.frase(i) ; cb.fim() */
  A.falar = function (frases, vel, cb) {
    cb = cb || {}; A.calar(); var eu = vez, i = 0;
    if (typeof frases === 'string') frases = [{ t: frases, ini: 0 }];
    if (!SS) { if (cb.fim) cb.fim(); return; }
    function seguinte() {
      if (eu !== vez) return;
      if (i >= frases.length) { if (cb.fim) cb.fim(); return; }
      var f = frases[i++], u = new SpeechSynthesisUtterance(f.t), acabou = false;
      u.lang = 'pt-PT'; if (voz) u.voice = voz; u.rate = vel || 0.9; u.pitch = 1.05;
      u.onboundary = function (e) { if (eu === vez && cb.palavra && (!e.name || e.name === 'word')) cb.palavra(f.ini + e.charIndex, f); };
      function fim() { if (acabou) return; acabou = true; clearTimeout(rel); setTimeout(seguinte, 180); }
      u.onend = fim; u.onerror = fim;
      var rel = setTimeout(fim, 3000 + f.t.length * 220);
      if (cb.frase) cb.frase(f);
      A._u = u; // o Safari antigo perde o "onend" se a fala for apagada da memória
      try { if (SS.paused) SS.resume(); SS.speak(u); } catch (e) { fim(); }
    }
    setTimeout(seguinte, 60);
  };

  /* ---------- Sons ---------- */
  var ctx = null, calado = null;
  function ac() { if (!ctx) { var C = window.AudioContext || window.webkitAudioContext; if (C) ctx = new C(); } if (ctx && ctx.state !== 'running') try { ctx.resume(); } catch (e) {} return ctx; }
  function acordar() {
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
    ac();
    if (!calado) { calado = new Audio('data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA='); calado.setAttribute('playsinline', ''); var p = calado.play(); if (p && p.catch) p.catch(function () {}); }
  }
  ['touchend', 'click'].forEach(function (e) { document.addEventListener(e, acordar, { capture: true, passive: true }); });
  function nota(f, ini, dur, tipo, vol) {
    var c = ac(); if (!c || A.ler('som', true) === false) return; var t = c.currentTime + ini, o = c.createOscillator(), g = c.createGain();
    o.type = tipo || 'triangle'; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || .12, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + dur + .05);
  }
  A.som = {
    pagina: function () { nota(420, 0, .07, 'sine', .07); nota(620, .05, .09, 'sine', .06); },
    toque: function () { nota(660, 0, .08); },
    certo: function () { nota(784, 0, .14); nota(1047, .1, .22); },
    ainda: function () { nota(392, 0, .14, 'sine'); nota(440, .12, .2, 'sine'); },
    festa: function () { [523, 659, 784, 1047, 784, 1047].forEach(function (f, i) { nota(f, i * .12, i === 5 ? .5 : .16); }); }
  };

  A.confetis = function () {
    var d = document.createElement('div'), h = '', cor = ['#ff5fa2', '#ffd23f', '#5ad06a', '#4cc9f0', '#9b5de5', '#ff8c42'], i; d.className = 'confetis';
    for (i = 0; i < 46; i++) h += '<i style="left:' + Math.random() * 100 + '%;background:' + cor[i % 6] + ';animation-delay:' + Math.random() * .8 + 's;animation-duration:' + (1.8 + Math.random() * 1.6) + 's"></i>';
    d.innerHTML = h; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 4500);
  };

  /* ---------- Sílabas (divisão para quem está a aprender a ler) ---------- */
  A.silabas = function (p) {
    if (/[^a-zà-úç]/i.test(p) || p.length < 3) return [p];
    var V = 'aeiouáâãàéêíóôõú', u = [], i = 0, l = p.toLowerCase();
    function vog(c) { return c && V.indexOf(c) >= 0; }
    // 1) unidades: consoantes (com dígrafos e grupos) e vogais
    while (i < l.length) {
      var d = l.substr(i, 2), prox = l[i + 2];
      if (/^(ch|lh|nh)$/.test(d)) { u.push({ t: p.substr(i, 2) }); i += 2; }
      else if (/^[qg]u$/.test(d) && vog(prox) && (d === 'qu' || 'eiéêí'.indexOf(prox) >= 0)) { u.push({ t: p.substr(i, 2) }); i += 2; }
      else if (/^[pbtdcgfv][rl]$/.test(d)) { u.push({ t: p.substr(i, 2) }); i += 2; }
      else { u.push({ t: p[i], v: vog(l[i]) }); i++; }
    }
    // 2) núcleos: juntar ditongos
    var nuc = [], j;
    for (j = 0; j < u.length; j++) {
      if (!u[j].v) { nuc.push(u[j]); continue; }
      var a = u[j].t.toLowerCase(), b = u[j + 1] && u[j + 1].v ? u[j + 1].t.toLowerCase() : '', c = u[j + 2] ? u[j + 2].t.toLowerCase() : '', junto = false;
      if (b) {
        if (/^(ãe|ão|õe|ãi)$/.test(a + b)) junto = true;
        else if (/[aeoáéóâêô]/.test(a) && /[iu]/.test(b) || a + b === 'ui' || a + b === 'iu') {
          junto = true;
          if (c === 'nh') junto = false;
          else if (/^[rlzmn]$/.test(c) && j + 2 === u.length - 1) junto = false;
          else if (c && u[j + 2].v && b + c === 'iu') junto = false;
        }
        else if (a + b === 'ao' && l.replace(/s$/, '') === 'ao') junto = true;
      }
      if (junto) { nuc.push({ t: u[j].t + u[j + 1].t, v: true }); j++; } else nuc.push(u[j]);
    }
    // 3) sílabas: a consoante antes da vogal passa para a frente
    var s = [], at = '';
    for (j = 0; j < nuc.length; j++) {
      at += nuc[j].t;
      if (nuc[j].v) {
        var k = j + 1, cs = [];
        while (k < nuc.length && !nuc[k].v) { cs.push(nuc[k].t); k++; }
        if (k >= nuc.length) { at += cs.join(''); s.push(at); at = ''; break; }
        var ficam = Math.max(0, cs.length - 1); at += cs.slice(0, ficam).join(''); s.push(at); at = ''; j += ficam;
      }
    }
    if (at) s.push(at);
    return s;
  };

  /* ---------- Livros juntos pelos pais (ficam neste aparelho) ---------- */
  var bd = null;
  function abrir() {
    return new Promise(function (ok, ko) {
      if (bd) return ok(bd); if (!window.indexedDB) return ko(new Error('sem base de dados'));
      var r = indexedDB.open('estante', 1);
      r.onupgradeneeded = function () { r.result.createObjectStore('livros', { keyPath: 'id' }); r.result.createObjectStore('ficheiros'); };
      r.onsuccess = function () { bd = r.result; ok(bd); }; r.onerror = function () { ko(r.error); };
    });
  }
  function op(loja, modo, f) { return abrir().then(function (b) { return new Promise(function (ok, ko) { var t = b.transaction(loja, modo), r = f(t.objectStore(loja)); t.oncomplete = function () { ok(r && r.result); }; t.onerror = t.onabort = function () { ko(t.error || new Error('sem espaço')); }; }); }); }
  A.bd = {
    livros: function () { return op('livros', 'readonly', function (s) { return s.getAll(); }); },
    por: function (l) { return op('livros', 'readwrite', function (s) { return s.put(l); }); },
    ficheiro: function (k) { return op('ficheiros', 'readonly', function (s) { return s.get(k); }); },
    porFicheiro: function (k, v) { return op('ficheiros', 'readwrite', function (s) { return s.put(v, k); }); },
    tirar: function (l) { return op('livros', 'readwrite', function (s) { return s.delete(l.id); }).then(function () { return op('ficheiros', 'readwrite', function (s) { return s.delete(IDBKeyRange.bound(l.id + ':', l.id + ':\uffff')); }); }); }
  };
})();
