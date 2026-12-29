/* Voa com o Pip: base (voz em inglês e em português, sons, confetis, memória, toque). Feito para funcionar também no iPad antigo (iOS 12). */
(function () {
  var B = (window.B = {});
  B.ler = function (k, d) { try { var v = localStorage.getItem('pip_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  B.guardar = function (k, v) { try { localStorage.setItem('pip_' + k, JSON.stringify(v)); } catch (e) {} };
  B.baralhar = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  B.aleat = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
  B.um = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  B.$ = function (s) { return document.querySelector(s); };
  B.el = function (cls, html, pai) { var d = document.createElement('div'); d.className = cls; if (html != null) d.innerHTML = html; if (pai) pai.appendChild(d); return d; };
  B.botao = function (cls, html, fn, pai) { var b = document.createElement('button'); b.className = cls; b.innerHTML = html; b.addEventListener('click', function (e) { fn(b, e); }); if (pai) pai.appendChild(b); return b; };
  B.anima = function (e, c) { e.classList.remove(c); void e.offsetWidth; e.classList.add(c); };

  /* ---------- Voz ---------- */
  var tem = 'speechSynthesis' in window, vEN = null, vPT = null, fila = 0;
  function vozes() {
    if (!tem) return; var vs = speechSynthesis.getVoices();
    function acha(l, n) { return vs.filter(function (v) { return l.test(v.lang) && n.test(v.name); })[0]; }
    vEN = acha(/^en[-_]GB/i, /kate|serena|martha|google|sonia|libby/i) || acha(/^en[-_]GB/i, /./) || acha(/^en[-_](US|AU|IE)/i, /samantha|karen|moira|google|aria|jenny/i) || acha(/^en/i, /./) || null;
    vPT = acha(/^pt[-_]PT/i, /joana|catarina|helena|raquel/i) || acha(/^pt[-_]PT/i, /./) || acha(/^pt/i, /./) || null;
    B.semVozEN = vs.length > 0 && !vEN;
  }
  if (tem) { vozes(); speechSynthesis.onvoiceschanged = vozes; }
  B.nomeVoz = function () { return vEN ? vEN.name + ' (' + vEN.lang + ')' : ''; };
  // partes: [['en','cat'],['pt','gato'],['en','cat',0.6]] ditas por ordem
  B.dizer = function (partes, depois) {
    var meu = ++fila, i = 0;
    if (tem) try { if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel(); if (speechSynthesis.paused) speechSynthesis.resume(); } catch (e) {}
    function prox() {
      if (meu !== fila) return;
      if (i >= partes.length) { if (depois) depois(); return; }
      var p = partes[i++], rit = p[2] || (p[0] === 'en' ? .82 : .95), feito = false;
      function fim() { if (!feito) { feito = true; clearTimeout(t); setTimeout(prox, 130); } }
      var t = setTimeout(fim, 900 + p[1].length * 115 / rit);
      if (!tem) return;
      try { var u = new SpeechSynthesisUtterance(p[1]); u.lang = p[0] === 'en' ? 'en-GB' : 'pt-PT'; var v = p[0] === 'en' ? vEN : vPT; if (v) { u.voice = v; u.lang = v.lang.replace('_', '-'); } u.rate = rit; u.pitch = p[0] === 'en' ? 1.1 : 1.05; u.onend = fim; B.u = u; speechSynthesis.speak(u); } catch (e) { fim(); }
    }
    setTimeout(prox, 40);
  };
  B.calar = function () { fila++; if (tem) try { speechSynthesis.cancel(); } catch (e) {} };

  /* ---------- Sons sintetizados ---------- */
  var ctx = null, sil = null;
  function ac() { if (!ctx) { var C = window.AudioContext || window.webkitAudioContext; if (C) ctx = new C(); } if (ctx && ctx.state !== 'running') try { ctx.resume(); } catch (e) {} return ctx; }
  function acordar() {
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
    var c = ac(); if (c) try { var b = c.createBuffer(1, 1, 22050), s = c.createBufferSource(); s.buffer = b; s.connect(c.destination); s.start(0); } catch (e) {}
    if (!sil) { sil = new Audio('data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA='); var p = sil.play(); if (p && p.catch) p.catch(function () {}); if (tem) try { var u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } catch (e) {} }
  }
  document.addEventListener('touchend', acordar, true); document.addEventListener('click', acordar, true);
  function nota(f, i, d, tipo, v, f2) {
    var c = ac(); if (!c || B.ler('mudo', false)) return; var t = c.currentTime + i, o = c.createOscillator(), g = c.createGain();
    o.type = tipo || 'triangle'; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v || .14, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + d + .05);
  }
  B.som = {
    toque: function () { nota(660, 0, .08, 'triangle', .1); },
    pop: function () { nota(420, 0, .1, 'sine', .2, 1100); },
    certo: function () { nota(784, 0, .14); nota(1047, .1, .24); },
    ainda: function () { nota(392, 0, .16, 'sine', .11); nota(440, .15, .2, 'sine', .11); },
    voo: function () { nota(260, 0, .7, 'sine', .08, 620); },
    remate: function () { nota(160, 0, .12, 'square', .1, 60); },
    apito: function () { nota(2100, 0, .12, 'square', .03); nota(2100, .16, .3, 'square', .03); },
    festa: function () { [523, 659, 784, 1047, 784, 1047].forEach(function (f, i) { nota(f, i * .12, i === 5 ? .5 : .16); }); },
    carimbo: function () { nota(120, 0, .15, 'sine', .3, 50); nota(900, .05, .05, 'square', .03); }
  };

  /* ---------- Confetis ---------- */
  var cv, cx, ps = [], an = null;
  B.confetis = function (n, x, y) {
    if (!cv) { cv = document.createElement('canvas'); cv.id = 'confetis'; document.body.appendChild(cv); cx = cv.getContext('2d'); }
    cv.width = innerWidth; cv.height = innerHeight; var c = ['#ff5a5f', '#ffd21f', '#35b24a', '#4d8dff', '#c77dff', '#ff9d3f'];
    for (var i = 0; i < n; i++) ps.push({ x: x == null ? innerWidth / 2 : x, y: y == null ? innerHeight * .42 : y, vx: (Math.random() - .5) * 15, vy: -Math.random() * 14 - 4, r: Math.random() * 5 + 4, c: c[i % 6], a: Math.random() * 6, v: (Math.random() - .5) * .4 });
    if (!an) (function passo() {
      cx.clearRect(0, 0, cv.width, cv.height);
      ps.forEach(function (p) { p.x += p.vx; p.y += p.vy; p.vy += .42; p.vx *= .99; p.a += p.v; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.fillStyle = p.c; cx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); cx.restore(); });
      ps = ps.filter(function (p) { return p.y < cv.height + 30; }); an = ps.length ? requestAnimationFrame(passo) : null; if (!an) cx.clearRect(0, 0, cv.width, cv.height);
    })();
  };

  /* ---------- Feedback: mentalidade de crescimento (Carol Dweck) ----------
     Elogiar esforço, estratégia e persistência. Nunca o resultado, o talento ou a inteligência. */
  B.ESFORCO = [['You listened carefully!', 'Ouviste com atenção!'], ['You took your time!', 'Foste com calma!'], ['You are practising a lot!', 'Estás a treinar muito!'], ['You are learning step by step!', 'Estás a aprender passo a passo!'], ['What focus!', 'Que concentração!']];
  B.PERSISTE = [['You kept trying!', 'Continuaste a tentar!'], ['You tried again and learned!', 'Tentaste outra vez e aprendeste!'], ['You didn\'t give up!', 'Não desististe!'], ['Mistakes help us learn!', 'Os erros ajudam-nos a aprender!']];
  B.AINDA = [['Not yet. Listen again!', 'Ainda não. Ouve outra vez!'], ['Not yet. Try again!', 'Ainda não. Tenta outra vez!'], ['Almost! Take your time.', 'Quase! Vai com calma.']];

  /* ---------- Unidade de ecrã: tudo no jogo mede-se em --u ---------- */
  function medir() {
    var w = innerWidth, h = innerHeight, r = w < h; document.body.classList.toggle('retrato', r); document.body.classList.toggle('curto', h < 480);
    B.u1 = r ? Math.min(w / 60, h / 106) : Math.min(w / 100, h / 77);
    document.documentElement.style.setProperty('--u', B.u1.toFixed(2) + 'px'); if (B.aoMedir) B.aoMedir();
  }
  B.medir = medir; addEventListener('resize', medir); addEventListener('orientationchange', function () { setTimeout(medir, 250); });

  /* ---------- Arrastar (toque ou rato) ---------- */
  B.arrastar = function (el, op) {
    var x0, y0, ativo = false, mexeu;
    function pt(e) { return e.changedTouches ? e.changedTouches[0] : e; }
    function ini(e) { if (op.pode && !op.pode()) return; var p = pt(e); x0 = p.clientX; y0 = p.clientY; ativo = true; mexeu = false; el.style.transition = 'none'; el.style.zIndex = 50; e.preventDefault(); if (op.pega) op.pega(); }
    function mov(e) { if (!ativo) return; var p = pt(e), dx = p.clientX - x0, dy = p.clientY - y0; if (Math.abs(dx) + Math.abs(dy) > 12) mexeu = true; el.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(1.08)'; e.preventDefault(); }
    function fim(e) { if (!ativo) return; ativo = false; el.style.zIndex = ''; var p = pt(e); op.larga(p.clientX, p.clientY, mexeu); }
    el.volta = function () { el.style.transition = 'transform .35s'; el.style.transform = ''; };
    el.addEventListener('touchstart', ini, { passive: false }); el.addEventListener('touchmove', mov, { passive: false }); el.addEventListener('touchend', fim); el.addEventListener('touchcancel', function () { ativo = false; el.volta(); });
    el.addEventListener('mousedown', function (e) { ini(e); function s(ev) { removeEventListener('mousemove', mov); removeEventListener('mouseup', s); fim(ev); } addEventListener('mousemove', mov); addEventListener('mouseup', s); });
  };
  document.addEventListener('gesturestart', function (e) { e.preventDefault(); });
  document.addEventListener('touchmove', function (e) { if (!(e.target.closest && e.target.closest('.rola'))) e.preventDefault(); }, { passive: false });
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(function () {});
})();
