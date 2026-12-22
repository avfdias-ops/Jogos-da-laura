/* Comum aos jogos da Laura: voz pt-PT, sons, confetis, elogios, memória */
(function () {
  const L = (window.Laura = {});

  /* ---------- Voz ---------- */
  let voz = null;
  function escolherVoz() {
    if (!('speechSynthesis' in window)) return;
    const vs = speechSynthesis.getVoices();
    voz =
      vs.find(v => /pt[-_]PT/i.test(v.lang) && /joana|catarina|helena/i.test(v.name)) ||
      vs.find(v => /pt[-_]PT/i.test(v.lang)) ||
      vs.find(v => /^pt/i.test(v.lang)) || null;
  }
  if ('speechSynthesis' in window) {
    escolherVoz();
    speechSynthesis.onvoiceschanged = escolherVoz;
  }
  L.vozLigada = localStorage.getItem('laura_voz') !== '0';
  L.falar = function (texto, depois) {
    if (!L.vozLigada || !('speechSynthesis' in window)) { if (depois) setTimeout(depois, 300); return; }
    try {
      if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel();
      if (speechSynthesis.paused) speechSynthesis.resume();
      const u = new SpeechSynthesisUtterance(texto);
      u.lang = 'pt-PT';
      if (voz) u.voice = voz;
      u.rate = 0.88; u.pitch = 1.15;
      if (depois) { let f = false; const fim = () => { if (!f) { f = true; depois(); } }; u.onend = fim; setTimeout(fim, 600 + texto.length * 110); }
      speechSynthesis.speak(u);
    } catch (e) { if (depois) depois(); }
  };
  L.calar = () => { try { speechSynthesis.cancel(); } catch (e) {} };

  /* ---------- Sons (sintetizados, sem ficheiros) ---------- */
  let ctx = null;
  L.somLigado = localStorage.getItem('laura_som') !== '0';
  function ac() {
    if (!ctx) { const C = window.AudioContext || window.webkitAudioContext; if (C) ctx = new C(); }
    if (ctx && ctx.state !== 'running') { try { ctx.resume(); } catch (e) {} }
    return ctx;
  }
  L.ctx = ac; // um só AudioContext para tudo (sons e música)

  /* iPad/iPhone: o som só arranca depois de um toque e o modo silencioso cala o Web Audio.
     A cada toque: acordar o áudio e pedir ao Safari para tocar como "media" (ignora o modo silencioso). */
  let silencio = null;
  function acordarAudio() {
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
    const c = ac();
    if (c) { try { const b = c.createBuffer(1, 1, 22050), s = c.createBufferSource(); s.buffer = b; s.connect(c.destination); s.start(0); } catch (e) {} }
    if (!silencio) {
      // pequeno ficheiro de silêncio: em iOS mais antigo põe o áudio da página em modo "media"
      silencio = new Audio('data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=');
      silencio.setAttribute('playsinline', ''); silencio.loop = false;
      silencio.play().catch(() => {});
    }
  }
  ['touchend', 'pointerdown', 'click', 'keydown'].forEach(ev => document.addEventListener(ev, acordarAudio, { capture: true, passive: true }));
  document.addEventListener('visibilitychange', () => { if (!document.hidden && ctx && ctx.state !== 'running') { try { ctx.resume(); } catch (e) {} } });
  function nota(freq, ini, dur, tipo = 'sine', vol = 0.18) {
    const c = ac(); if (!c || !L.somLigado) return;
    const t = c.currentTime + ini, o = c.createOscillator(), g = c.createGain();
    o.type = tipo; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + dur + 0.05);
  }
  L.som = {
    toque: () => nota(660, 0, 0.09, 'triangle', 0.12),
    pop: () => { nota(500, 0, 0.06, 'sine', .15); nota(900, 0.04, 0.08, 'sine', .12); },
    certo: () => { nota(784, 0, .14, 'triangle'); nota(1047, .1, .22, 'triangle'); },
    errado: () => { nota(300, 0, .16, 'sine', .14); nota(250, .12, .22, 'sine', .12); },
    moeda: () => { nota(1319, 0, .08, 'square', .06); nota(1760, .07, .18, 'square', .06); },
    fanfarra: () => { [523, 659, 784, 1047, 784, 1047].forEach((f, i) => nota(f, i * .12, i == 5 ? .5 : .16, 'triangle', .16)); },
    pincel: () => nota(200 + Math.random() * 300, 0, .05, 'sine', .03)
  };
  L.desbloquearAudio = () => { acordarAudio(); if ('speechSynthesis' in window) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } };

  /* ---------- Confetis ---------- */
  let cv, cx, pecas = [], anim = null;
  L.confetis = function (n = 120) {
    if (!cv) { cv = document.createElement('canvas'); cv.id = 'confetis'; document.body.appendChild(cv); cx = cv.getContext('2d'); }
    cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio;
    const cores = ['#ff5fa2', '#ffd23f', '#5ad06a', '#4cc9f0', '#9b5de5', '#ff8c42', '#ffb3d9', '#7ee0ff'];
    for (let i = 0; i < n; i++) pecas.push({
      x: innerWidth / 2 + (Math.random() - .5) * 200, y: innerHeight * .45,
      vx: (Math.random() - .5) * 16, vy: -Math.random() * 16 - 6, r: Math.random() * 6 + 5,
      c: cores[i % cores.length], a: Math.random() * 6, va: (Math.random() - .5) * .4, f: Math.random() < .3, k: i % 3
    });
    if (!anim) passo();
  };
  function estrelaC(r) {
    cx.beginPath();
    for (let k = 0; k < 10; k++) { const rr = k % 2 ? r * .45 : r, an = k * Math.PI / 5 - Math.PI / 2; cx.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); }
    cx.closePath(); cx.fill();
  }
  function passo() {
    const d = devicePixelRatio; cx.setTransform(d, 0, 0, d, 0, 0); cx.clearRect(0, 0, innerWidth, innerHeight);
    pecas.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.vy += .45; p.vx *= .99; p.a += p.va;
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.fillStyle = p.c;
      if (p.f) { estrelaC(p.r * 1.6); } else if (p.k === 1) { cx.beginPath(); cx.arc(0, 0, p.r * .7, 0, 7); cx.fill(); }
      else if (p.k === 2) { cx.scale(1, Math.cos(p.a * 2)); cx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); } else cx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r);
      cx.restore();
    });
    pecas = pecas.filter(p => p.y < innerHeight + 40);
    anim = pecas.length ? requestAnimationFrame(passo) : (cx.clearRect(0, 0, innerWidth, innerHeight), null);
  }

  /* ---------- Elogios (mindset de crescimento, Carol Dweck) ----------
     Elogiamos o esforço, a atenção, a estratégia e a persistência; nunca o talento ("és esperta")
     nem só o resultado. Um erro é um "ainda não" e uma oportunidade para o cérebro crescer. */
  const ELOGIOS = [
    ['Que esforço!', 'Esforçaste-te e conseguiste!'],
    ['Que atenção!', 'Estiveste com muita atenção!'],
    ['Pensaste bem!', 'Pensaste com calma e isso ajudou!'],
    ['Com cuidado!', 'Fizeste isto com muito cuidado!'],
    ['Bom trabalho!', 'Trabalhaste bem nesta! Estás a treinar o teu cérebro.'],
    ['Ouviste bem!', 'Ouviste bem e escolheste com cuidado!'],
    ['A treinar!', 'Cada vez que treinas, aprendes mais!']
  ];
  const PERSISTIU = [
    ['Não desististe!', 'Não desististe e conseguiste!'],
    ['Tentaste outra vez!', 'Experimentaste outra vez e encontraste!'],
    ['Os erros ajudaram!', 'Os erros ajudaram-te a aprender. Continuaste a tentar!'],
    ['Que persistência!', 'Continuaste a tentar até conseguir. Isso é que é esforço!']
  ];
  const EMO = ['🌟', '🎉', '💖', '🦄', '🌈', '✨', '💪', '🥳'];
  let el, errosTarefa = 0;
  (function () { const st = document.createElement('style'); st.textContent = '.elogio{font-size:max(36px,min(6.6vw,68px))}'; document.head.appendChild(st); })();
  L.elogiar = function (depois, falar = true) {
    if (!el) { el = document.createElement('div'); el.className = 'elogio'; document.body.appendChild(el); }
    const lista = errosTarefa > 0 ? PERSISTIU : ELOGIOS;
    errosTarefa = 0;
    const t = lista[Math.floor(Math.random() * lista.length)];
    el.textContent = t[0] + ' ' + EMO[Math.floor(Math.random() * EMO.length)];
    el.classList.add('ver'); L.som.certo(); L.confetis(70);
    // espera que a frase de elogio acabe antes de passar à pergunta seguinte (para não a cortar)
    let falta = falar ? 2 : 1;
    const seguir = () => { if (--falta === 0) { el.classList.remove('ver'); if (depois) depois(); } };
    if (falar) L.falar(t[1], seguir);
    setTimeout(seguir, 1400);
  };
  const ANIMO = ['Ainda não. Tenta outra vez!', 'Ainda não está, mas estás a aprender. Experimenta outra!', 'Os erros ajudam o cérebro a crescer. Tenta de novo!', 'Pensa com calma e tenta outra vez.'];
  const ESTRATEGIA = ['Experimenta ouvir outra vez a pergunta. Toca no altifalante.', 'Vai devagarinho e olha com atenção para cada uma.', 'Tu consegues aprender isto. Vamos tentar de outra maneira, com calma.'];
  L.animar = () => {
    errosTarefa++; L.som.errado();
    const lista = errosTarefa >= 3 ? ESTRATEGIA : ANIMO;
    L.falar(lista[Math.floor(Math.random() * lista.length)]);
  };
  L.novaTarefa = () => { errosTarefa = 0; };

  /* ---------- Memória ---------- */
  L.ler = (k, def) => { try { const v = localStorage.getItem('laura_' + k); return v == null ? def : JSON.parse(v); } catch (e) { return def; } };
  L.guardar = (k, v) => { try { localStorage.setItem('laura_' + k, JSON.stringify(v)); } catch (e) {} };

  /* ---------- Utilidades ---------- */
  L.baralhar = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  L.aleat = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  L.escolher = a => a[Math.floor(Math.random() * a.length)];
  L.ecra = id => {
    document.body.setAttribute('data-ecra', id);
    document.querySelectorAll('.ecra').forEach(e => {
      const era = e.classList.contains('ativo'), fica = e.id === id;
      e.classList.toggle('ativo', fica);
      if (fica && !era) { e.classList.remove('entra'); void e.offsetWidth; e.classList.add('entra'); }
    });
    L.ajustarRolar();
  };
  /* Se o conteúdo de um ecrã não cabe (ecrã pequeno, telemóvel), esse ecrã passa a deslizar com o dedo */
  let rolarT = null;
  function medirRolar() {
    document.querySelectorAll('.ecra.ativo, .inicio-toque').forEach(e => {
      const tinha = e.classList.contains('rola');
      let cima = Infinity, baixo = -Infinity;
      Array.prototype.forEach.call(e.children, c => {
        const st = getComputedStyle(c);
        if (st.position === 'fixed' || st.position === 'absolute' || st.display === 'none') return;
        if (!c.offsetHeight) return; // medidas sem animações/transformações, para não oscilar
        cima = Math.min(cima, c.offsetTop - (parseFloat(st.marginTop) || 0));
        baixo = Math.max(baixo, c.offsetTop + c.offsetHeight + (parseFloat(st.marginBottom) || 0));
      });
      if (cima === Infinity) return;
      const pad = parseFloat(getComputedStyle(e).paddingTop) + parseFloat(getComputedStyle(e).paddingBottom);
      const precisa = baixo - cima + pad > e.clientHeight + 2;
      if (precisa && !tinha) { e.classList.add('rola'); e.scrollTop = 0; }
      else if (!precisa && tinha) e.classList.remove('rola');
    });
  }
  L.ajustarRolar = () => { clearTimeout(rolarT); medirRolar(); rolarT = setTimeout(medirRolar, 350); };
  window.addEventListener('resize', L.ajustarRolar);
  window.addEventListener('orientationchange', () => setTimeout(L.ajustarRolar, 300));
  window.addEventListener('load', L.ajustarRolar);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(L.ajustarRolar);
  document.addEventListener('DOMContentLoaded', L.ajustarRolar);
  setInterval(medirRolar, 2000); // o conteúdo de um ecrã pode mudar (ronda nova, outra categoria)
  L.animarEl = (e, cls) => { e.classList.remove(cls); void e.offsetWidth; e.classList.add(cls); };

  /* Ecrã "Toca para começar" (o iPad só deixa falar depois de um toque) */
  L.toqueInicial = function (titulo, emoji, cor, depois) {
    const d = document.createElement('div'); d.className = 'inicio-toque';
    d.style.background = cor;
    const heroi = /^</.test(emoji) ? `<div class="heroi">${emoji}</div>` : `<div class="flutua" style="font-size:140px">${emoji}</div>`;
    d.innerHTML = (L.raios ? L.raios('#fff') : '') + heroi +
      `<div class="tit">${titulo}</div>
      <button class="btn-grande">▶ Jogar</button>`;
    document.body.appendChild(d); L.ajustarRolar();
    d.querySelector('button').addEventListener('click', () => { L.desbloquearAudio(); L.som.pop(); d.remove(); depois(); });
  };


  /* ---------- iPad antigo (iOS 12) ---------- */
  // 1) flexbox sem "gap": marcar a página para usar margens (ver comum.css)
  (function () {
    const d = document.createElement('div'); d.style.cssText = 'display:flex;flex-direction:column;row-gap:1px;position:absolute;visibility:hidden';
    d.appendChild(document.createElement('div')); d.appendChild(document.createElement('div'));
    document.body.appendChild(d); const tem = d.scrollHeight === 1; document.body.removeChild(d);
    if (!tem) document.documentElement.classList.add('sem-gap');
  })();
  // 2) sem Pointer Events (Safari < 13): converter toques em pointerdown/move/up
  if (!window.PointerEvent) {
    if (!Element.prototype.setPointerCapture) Element.prototype.setPointerCapture = function () {};
    const MAPA = { touchstart: 'pointerdown', touchmove: 'pointermove', touchend: 'pointerup', touchcancel: 'pointercancel' };
    Object.keys(MAPA).forEach(function (t) {
      document.addEventListener(t, function (e) {
        for (let i = 0; i < e.changedTouches.length; i++) {
          const toq = e.changedTouches[i], ev = document.createEvent('Event');
          ev.initEvent(MAPA[t], true, true);
          ev.pointerId = toq.identifier; ev.clientX = toq.clientX; ev.clientY = toq.clientY; ev.pointerType = 'touch';
          (e.target || document).dispatchEvent(ev);
        }
      }, { capture: true, passive: false });
    });
  }
  // 3) não deixar a página escorregar nem fazer zoom com os dedos (exceto listas que deslizam)
  document.addEventListener('touchmove', function (e) {
    const t = e.target.closest ? e.target : null;
    if (!t) return e.preventDefault();
    if (t.closest('.galeria, .painel-jog, .rolaX')) return;
    // ecrãs que não cabem deixam deslizar, menos em cima das folhas de pintar/escrever
    if (t.closest('.ecra.rola, .inicio-toque.rola') && !t.closest('#tela, #quadro, #folha, .sem-rolar')) return;
    e.preventDefault();
  }, { passive: false });
  document.addEventListener('gesturestart', function (e) { e.preventDefault(); });

  /* Funciona sem rede depois da 1.ª visita */
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {});
  }
})();
