/* O Ateliê da Laura: pintar, desenhar e escrever (traçar) */
(function () {
  const L = window.Laura;
  const $ = s => document.querySelector(s);
  const CORES = ['#ff4f5e', '#ff8c42', '#ffd23f', '#b5e655', '#2fbf71', '#4cc9f0', '#3a86ff', '#9b5de5', '#ff6fb5', '#ffc4dd', '#c08552', '#ffffff', '#9aa0a6', '#3b2a59'];
  const NOMES_COR = { '#ff4f5e': 'vermelho', '#ff8c42': 'cor de laranja', '#ffd23f': 'amarelo', '#b5e655': 'verde-claro', '#2fbf71': 'verde', '#4cc9f0': 'azul-claro', '#3a86ff': 'azul', '#9b5de5': 'roxo', '#ff6fb5': 'cor de rosa', '#ffc4dd': 'rosa-claro', '#c08552': 'castanho', '#ffffff': 'branco', '#9aa0a6': 'cinzento', '#3b2a59': 'preto' };
  const SELOS = ['⭐', '💖', '🌸', '🦋', '✨', '🎀', '🌈', '🍭', '🐞', '👑', '🌟', '🍓', '🐱', '🦄', '🍀', '🎈', '🐣', '❄️', '🍩', '🎵'];

  // contadores nos cartões do menu (a Laura vê o que já fez)
  function contadores() {
    const p = Object.keys(L.ler('pinturas', {})).length, n = L.ler('palavras_feitas', 0);
    const pos = (sel, txt) => { const c = document.querySelector(sel); if (!c) return; let e = c.querySelector('.conta'); if (!e) { e = document.createElement('div'); e.className = 'conta'; c.appendChild(e); } e.textContent = txt; e.style.display = txt ? '' : 'none'; };
    pos('.carta[data-ir=galeria]', p ? '🖍️ ' + p + (p === 1 ? ' desenho' : ' desenhos') : '');
    pos('.carta[data-ir=tracar]', n ? '✍️ ' + n + (n === 1 ? ' palavra' : ' palavras') : '');
  }
  function ir(id) { if (id === 'menu') contadores(); L.calar(); L.ecra(id); if (id === 'galeria') montarGaleria(); if (id === 'desenhar') abrirDesenho(); if (id === 'tracar') abrirTracar(); }
  document.querySelectorAll('[data-ir]').forEach(b => b.onclick = () => {
    L.som.pop(); ir(b.dataset.ir);
    L.falar({ galeria: 'Escolhe um desenho para pintar!', desenhar: 'Desenha o que quiseres!', tracar: 'Vamos escrever! Segue os pontinhos com o dedo.' }[b.dataset.ir]);
  });
  document.querySelectorAll('.voltar').forEach(b => b.onclick = () => { L.som.toque(); ir('menu'); });

  /* ================= PINTAR ================= */
  const DEFS = `<defs>
    <linearGradient id="arco" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff4f5e"/><stop offset=".2" stop-color="#ff8c42"/><stop offset=".4" stop-color="#ffd23f"/><stop offset=".6" stop-color="#2fbf71"/><stop offset=".8" stop-color="#3a86ff"/><stop offset="1" stop-color="#9b5de5"/></linearGradient>
    <pattern id="bolinhas" width="18" height="18" patternUnits="userSpaceOnUse"><rect width="18" height="18" fill="#ffc4dd"/><circle cx="9" cy="9" r="4.5" fill="#fff"/></pattern>
    <pattern id="riscas" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="16" height="16" fill="#b8e6ff"/><rect width="8" height="16" fill="#fff"/></pattern>
  </defs>`;
  const ESPECIAIS = [['url(#arco)', 'linear-gradient(135deg,#ff4f5e,#ffd23f,#2fbf71,#3a86ff,#9b5de5)', 'arco-íris'], ['url(#bolinhas)', 'radial-gradient(circle,#fff 30%,#ffc4dd 32%) 0 0/16px 16px', 'bolinhas'], ['url(#riscas)', 'repeating-linear-gradient(45deg,#b8e6ff 0 6px,#fff 6px 12px)', 'riscas']];
  let pinturas = L.ler('pinturas', {});
  let atual = null, corP = CORES[0], seloP = null, hist = [];
  const svgDe = (d, mini) => `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">${DEFS}${d.svg}</svg>`;
  function aplicar(svg, id) {
    const p = pinturas[id]; if (!p) return;
    const rs = svg.querySelectorAll('.r');
    (p.f || []).forEach((c, i) => { if (c && rs[i]) rs[i].style.fill = c; });
    (p.s || []).forEach(s => juntarSelo(svg, s[0], s[1], s[2]));
  }
  function juntarSelo(svg, e, x, y) {
    const t = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    t.setAttribute('x', x); t.setAttribute('y', y); t.setAttribute('font-size', '54'); t.setAttribute('text-anchor', 'middle'); t.setAttribute('dominant-baseline', 'central');
    t.setAttribute('class', 'selo'); t.textContent = e; t.style.pointerEvents = 'none'; svg.appendChild(t); return t;
  }
  let categoria = L.ler('categoria', 'pop');
  function montarCategorias(falar) {
    const c = $('#categorias'); c.innerHTML = '';
    (window.CATEGORIAS || []).forEach(cat => {
      const b = document.createElement('button'); b.className = 'cat' + (cat.id === categoria ? ' sel' : '');
      const vistas = L.ler('cats_vistas', []);
      b.innerHTML = `<span class="ci">${cat.ic}</span>${cat.nome}` + (cat.novo && vistas.indexOf(cat.id) < 0 && cat.id !== categoria ? '<span class="novo">NOVO</span>' : '');
      if (cat.id === categoria && vistas.indexOf(cat.id) < 0) { vistas.push(cat.id); L.guardar('cats_vistas', vistas); }
      b.onclick = () => { categoria = cat.id; L.guardar('categoria', categoria); L.som.toque(); montarGaleria(); L.falar(cat.falar); };
      c.appendChild(b);
    });
  }
  function montarGaleria() {
    if (!(window.CATEGORIAS || []).some(c => c.id === categoria)) categoria = 'pop';
    montarCategorias();
    const g = $('#listaDesenhos'); g.innerHTML = ''; g.scrollTop = 0;
    DESENHOS.filter(d => !window.CATEGORIAS || d.cat === categoria).forEach(d => {
      const b = document.createElement('button'); b.className = 'miniatura'; b.innerHTML = svgDe(d);
      aplicar(b.querySelector('svg'), d.id);
      const rs = b.querySelectorAll('.r'), pint = ((pinturas[d.id] || {}).f || []).filter(c => c && c !== 'rgb(255, 255, 255)' && c !== '#ffffff').length;
      if (rs.length && pint === rs.length) { b.classList.add('feito'); b.insertAdjacentHTML('beforeend', '<div class="emblema">⭐</div>'); }
      else if (pint) b.insertAdjacentHTML('beforeend', `<div class="emblema meio">${Math.round(pint / rs.length * 100)}%</div>`);
      b.onclick = () => { L.som.pop(); abrirPintura(d); };
      g.appendChild(b);
    });
  }
  function guardarPintura() {
    const svg = $('#folha svg'); if (!svg) return;
    const f = [...svg.querySelectorAll('.r')].map(r => r.style.fill || null);
    const s = [...svg.querySelectorAll('.selo')].map(t => [t.textContent, +t.getAttribute('x'), +t.getAttribute('y')]);
    pinturas[atual.id] = { f, s }; L.guardar('pinturas', pinturas);
  }
  function montarPaleta(el, aoEscolher, extras) {
    el.innerHTML = '';
    const lista = CORES.map(c => [c, c, NOMES_COR[c]]).concat(extras || []);
    lista.forEach(([valor, fundo, nome], k) => {
      const b = document.createElement('button'); b.className = 'cor' + (k === 0 ? ' sel' : ''); b.style.background = fundo;
      b.onclick = () => { el.querySelectorAll('.cor,.ferr').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); L.som.toque(); L.falar(nome); aoEscolher(valor); };
      el.appendChild(b);
    });
  }
  function montarSelos(el, aoEscolher) {
    el.innerHTML = '';
    SELOS.forEach(s => {
      const b = document.createElement('button'); b.textContent = s;
      b.onclick = () => { el.querySelectorAll('button').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); L.som.toque(); aoEscolher(s); };
      el.appendChild(b);
    });
  }
  function abrirPintura(d) {
    atual = d; hist = []; seloP = null;
    L.ecra('pintar');
    const f = $('#folha'); f.innerHTML = svgDe(d); ajustarFolha(); requestAnimationFrame(ajustarFolha);
    const svg = f.querySelector('svg'); aplicar(svg, d.id);
    const pal = $('#pPaleta');
    montarPaleta(pal, c => { corP = c; seloP = null; $('#pSelos').classList.remove('ver'); }, ESPECIAIS);
    corP = CORES[0];
    const bs = document.createElement('button'); bs.className = 'ferr'; bs.textContent = '⭐';
    bs.onclick = () => { pal.querySelectorAll('.cor,.ferr').forEach(x => x.classList.remove('sel')); bs.classList.add('sel'); $('#pSelos').classList.add('ver'); seloP = seloP || SELOS[0]; $('#pSelos button').classList.add('sel'); L.som.toque(); L.falar('Autocolantes! Toca no desenho para colar.'); };
    pal.appendChild(bs);
    montarSelos($('#pSelos'), s => seloP = s);
    $('#pSelos').classList.remove('ver');
    svg.addEventListener('click', ev => {
      if (seloP) {
        const pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY;
        const p = pt.matrixTransform(svg.getScreenCTM().inverse());
        const t = juntarSelo(svg, seloP, Math.round(p.x), Math.round(p.y)); L.animarEl(t, 'pop');
        hist.push({ selo: t }); L.som.pop(); guardarPintura(); return;
      }
      const r = ev.target.closest('.r'); if (!r) return;
      hist.push({ r, antes: r.style.fill }); if (hist.length > 60) hist.shift();
      r.style.fill = corP; L.som.pop(); brilhar(ev.clientX, ev.clientY, corP); guardarPintura(); verificarCompleto(svg);
    });
    L.falar('Escolhe uma cor e toca no desenho para pintar o ' + d.nome.toLowerCase() + '.');
  }
  // brilhinhos no sítio onde a Laura pinta
  function brilhar(x, y, cor) {
    const c = /^#/.test(cor) ? cor : '#ffd23f';
    for (let k = 0; k < 8; k++) {
      const g = document.createElement('div'); g.className = 'faisca'; g.style.left = x + 'px'; g.style.top = y + 'px'; g.style.background = c;
      document.body.appendChild(g); void g.offsetWidth;
      const a = k / 8 * Math.PI * 2, d = 30 + Math.random() * 30;
      g.style.transform = `translate(${(Math.cos(a) * d).toFixed(1)}px,${(Math.sin(a) * d).toFixed(1)}px) scale(.2)`; g.style.opacity = '0';
      setTimeout(() => g.remove(), 650);
    }
  }
  function ajustarFolha() {
    const f = $('#folha'), a = f.parentNode; if (!a.clientWidth) return;
    const lado = Math.max(120, Math.min(a.clientWidth, a.clientHeight) - 4);
    f.style.width = lado + 'px'; f.style.height = lado + 'px';
  }
  function verificarCompleto(svg) {
    const rs = [...svg.querySelectorAll('.r')];
    const pintadas = rs.filter(r => r.style.fill && r.style.fill !== 'rgb(255, 255, 255)' && r.style.fill !== '#ffffff').length;
    if (pintadas === rs.length && !svg.dataset.festa) { svg.dataset.festa = 1; L.som.fanfarra(); L.confetis(160); medalha(atual.nome, '🎨'); L.falar('Pintaste o desenho todo, com tanto cuidado e paciência! Escolheste as cores uma a uma.'); }
  }
  $('#pVoltar').onclick = () => { L.som.toque(); guardarPintura(); ir('galeria'); };
  $('#pDesfazer').onclick = () => {
    const h = hist.pop(); if (!h) return; L.som.toque();
    if (h.selo) h.selo.remove(); else h.r.style.fill = h.antes || '';
    guardarPintura();
  };
  $('#pLimpar').onclick = () => {
    L.som.toque(); const svg = $('#folha svg');
    svg.querySelectorAll('.r').forEach(r => r.style.fill = ''); svg.querySelectorAll('.selo').forEach(t => t.remove());
    delete svg.dataset.festa; hist = []; guardarPintura(); L.falar('Folha nova!');
  };

  /* ================= DESENHAR ================= */
  const tela = $('#tela'), tx = tela.getContext('2d');
  let corD = CORES[0], tam = 14, ferr = 'pincel', seloD = SELOS[0], desfazer = [], hue = 0, iniciado = false;
  function dimensionar() {
    const r = tela.getBoundingClientRect(), d = devicePixelRatio || 1;
    if (!r.width) return;
    const w = Math.round(r.width * d), h = Math.round(r.height * d);
    if (tela.width === w && tela.height === h) return;
    const copia = document.createElement('canvas'); copia.width = tela.width; copia.height = tela.height;
    if (tela.width) copia.getContext('2d').drawImage(tela, 0, 0);
    tela.width = w; tela.height = h; tx.fillStyle = '#fff'; tx.fillRect(0, 0, w, h);
    if (copia.width) tx.drawImage(copia, 0, 0, copia.width, copia.height, 0, 0, w, w * copia.height / copia.width);
  }
  function abrirDesenho() {
    requestAnimationFrame(() => {
      dimensionar();
      if (!iniciado) {
        iniciado = true;
        const g = L.ler('desenho', null);
        if (g) { const im = new Image(); im.onload = () => tx.drawImage(im, 0, 0, tela.width, tela.width * im.height / im.width); im.src = g; }
      }
    });
    const pal = $('#dPaleta');
    if (pal.children.length) return;
    montarPaleta(pal, c => { corD = c; if (ferr !== 'pincel') escolherFerr('pincel'); });
    const fs = [['pincel', '🖌️'], ['arco', '🌈'], ['brilho', '✨'], ['selo', '⭐'], ['borracha', '🧽']];
    fs.forEach(([f, ic]) => {
      const b = document.createElement('button'); b.className = 'ferr' + (f === 'pincel' ? ' sel' : ''); b.dataset.f = f; b.textContent = ic;
      b.onclick = () => { L.som.toque(); escolherFerr(f); L.falar({ pincel: 'Pincel', arco: 'Pincel arco-íris!', brilho: 'Estrelinhas!', selo: 'Autocolantes!', borracha: 'Borracha' }[f]); };
      pal.appendChild(b);
    });
    [8, 16, 30].forEach(s => {
      const b = document.createElement('button'); b.className = 'ferr tam' + (s === 16 ? ' sel' : ''); b.innerHTML = `<div class="pt" style="width:${s * .9 + 4}px;height:${s * .9 + 4}px"></div>`;
      b.onclick = () => { L.som.toque(); tam = s; pal.querySelectorAll('.tam').forEach(x => x.classList.toggle('sel', x === b)); };
      pal.appendChild(b);
    });
    tam = 16;
    montarSelos($('#dSelos'), s => seloD = s);
  }
  function escolherFerr(f) {
    ferr = f;
    $('#dPaleta').querySelectorAll('.ferr:not(.tam)').forEach(x => x.classList.toggle('sel', x.dataset.f === f));
    if (f !== 'pincel') $('#dPaleta').querySelectorAll('.cor').forEach(x => x.classList.remove('sel'));
    $('#dSelos').classList.toggle('ver', f === 'selo');
    if (f === 'selo') { seloD = seloD || SELOS[0]; const b = [...$('#dSelos').children].find(x => x.textContent === seloD); if (b) b.classList.add('sel'); }
  }
  let ultimo = null, ativo = null;
  const ponto = e => { const r = tela.getBoundingClientRect(), d = tela.width / r.width; return [(e.clientX - r.left) * d, (e.clientY - r.top) * d]; };
  function guardarDesfazer() { try { desfazer.push(tx.getImageData(0, 0, tela.width, tela.height)); if (desfazer.length > 6) desfazer.shift(); } catch (e) {} }
  function estrela(x, y, r, cor) {
    tx.save(); tx.translate(x, y); tx.rotate(Math.random() * 6); tx.fillStyle = cor; tx.beginPath();
    for (let k = 0; k < 10; k++) { const rr = k % 2 ? r * .45 : r; tx.lineTo(Math.cos(k * Math.PI / 5) * rr, Math.sin(k * Math.PI / 5) * rr); }
    tx.closePath(); tx.fill(); tx.restore();
  }
  tela.addEventListener('pointerdown', e => {
    if (ativo !== null) return; ativo = e.pointerId; tela.setPointerCapture(e.pointerId);
    guardarDesfazer(); const [x, y] = ponto(e); ultimo = [x, y];
    const d = devicePixelRatio || 1;
    if (ferr === 'selo') { tx.font = `${70 * d}px sans-serif`; tx.textAlign = 'center'; tx.textBaseline = 'middle'; tx.fillText(seloD, x, y); L.som.pop(); return; }
    traco(x, y, x + .1, y + .1);
  });
  tela.addEventListener('pointermove', e => {
    if (e.pointerId !== ativo || ferr === 'selo') return;
    const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    evs.forEach(ev => { const [x, y] = ponto(ev); traco(ultimo[0], ultimo[1], x, y); ultimo = [x, y]; });
  });
  const fimTraco = e => {
    if (e.pointerId !== ativo) return; ativo = null;
    try { L.guardar('desenho', tela.toDataURL('image/jpeg', .7)); } catch (er) {}
  };
  tela.addEventListener('pointerup', fimTraco); tela.addEventListener('pointercancel', fimTraco);
  function traco(x0, y0, x1, y1) {
    const d = devicePixelRatio || 1, w = tam * d;
    if (ferr === 'brilho') {
      const dist = Math.hypot(x1 - x0, y1 - y0);
      if (dist < w * 1.2 && dist > .5) return; // espaçar as estrelas
      estrela(x1 + (Math.random() - .5) * w, y1 + (Math.random() - .5) * w, w * (.6 + Math.random() * .6), `hsl(${Math.random() * 360},95%,60%)`);
      if (Math.random() < .3) L.som.pincel(); ultimo = [x1, y1]; return;
    }
    tx.lineCap = 'round'; tx.lineJoin = 'round'; tx.lineWidth = ferr === 'borracha' ? w * 2.2 : w;
    if (ferr === 'arco') { hue = (hue + 4) % 360; tx.strokeStyle = `hsl(${hue},90%,58%)`; }
    else tx.strokeStyle = ferr === 'borracha' ? '#fff' : corD;
    tx.beginPath(); tx.moveTo(x0, y0); tx.lineTo(x1, y1); tx.stroke();
  }
  $('#dDesfazer').onclick = () => { const im = desfazer.pop(); if (im) { tx.putImageData(im, 0, 0); L.som.toque(); try { L.guardar('desenho', tela.toDataURL('image/jpeg', .7)); } catch (e) {} } };
  $('#dLimpar').onclick = () => { guardarDesfazer(); tx.fillStyle = '#fff'; tx.fillRect(0, 0, tela.width, tela.height); L.som.toque(); L.falar('Folha nova!'); L.guardar('desenho', null); };

  /* ================= ESCREVER (traçar) ================= */
  const NOME_L = { A: 'á', B: 'bê', C: 'cê', D: 'dê', E: 'é', F: 'éfe', G: 'guê', H: 'agá', I: 'i', J: 'jota', K: 'capa', L: 'éle', M: 'éme', N: 'éne', O: 'ó', P: 'pê', Q: 'quê', R: 'érre', S: 'ésse', T: 'tê', U: 'u', V: 'vê', W: 'dâblio', X: 'xis', Y: 'ípsilon', Z: 'zê' };
  const EXEMPLO = { A: 'abelha', B: 'bola', C: 'casa', D: 'dado', E: 'estrela', F: 'flor', G: 'gato', H: 'hipopótamo', I: 'ilha', J: 'joaninha', K: 'kiwi', L: 'lua', M: 'maçã', N: 'nuvem', O: 'ovo', P: 'pato', Q: 'queijo', R: 'rato', S: 'sol', T: 'tartaruga', U: 'uva', V: 'vaca', W: 'web', X: 'xilofone', Y: 'iate', Z: 'zebra' };
  const quadro = $('#quadro'), qx = quadro.getContext('2d');
  let modo = 'nome', seq = [], k = 0, amostras = [], tinta = [], corT = '#ff6fb5', feito = false, escala = 1, ox = 0, oy = 0, apontador = null, ultimoT = null;
  const svgNS = 'http://www.w3.org/2000/svg';
  const medidor = document.createElementNS(svgNS, 'svg'); medidor.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden'; document.body.appendChild(medidor);
  function amostrar(d) {
    const p = document.createElementNS(svgNS, 'path'); p.setAttribute('d', d); medidor.appendChild(p);
    const len = p.getTotalLength(), n = Math.max(2, Math.ceil(len / 3)), pts = [];
    for (let i = 0; i <= n; i++) { const q = p.getPointAtLength(len * i / n); pts.push({ x: q.x, y: q.y, ok: false }); }
    p.remove(); return pts;
  }
  // nome a treinar no ecrã Escrever (guardado à parte: 'nome' continua a ser o da Laura na Aventura)
  const nomeGuardado = () => (L.ler('nome_tracar', null) || L.ler('nome', 'LAURA') || 'LAURA');
  const limparNome = n => n.normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z ]/g, '').replace(/ +/g, ' ').trim().slice(0, 14);
  // nomes da família, prontos a escolher (pedido do pai)
  const FAMILIA = ['Laura', 'Simão', 'Sandra', 'Alceu', 'Mariana', 'Tia Rita', 'Vó Laura'];
  // mais nomes (nomes portugueses comuns, para os amigos da escola)
  const MAIS_NOMES = ['Maria', 'Leonor', 'Matilde', 'Beatriz', 'Carolina', 'Alice', 'Inês', 'Sofia', 'Clara', 'Francisca', 'Margarida', 'Rita', 'Ana', 'Eva',
    'Francisco', 'Santiago', 'Tomás', 'Afonso', 'Duarte', 'Rodrigo', 'Martim', 'Gabriel', 'Lourenço', 'Salvador', 'Miguel', 'João', 'Pedro', 'Rafael'];
  let verMais = false;
  // palavras com desenho para escrever (opção nova)
  const PALAVRAS_T = [['☀️', 'SOL'], ['🌙', 'LUA'], ['🌊', 'MAR'], ['🍇', 'UVA'], ['🐱', 'GATO'], ['🦆', 'PATO'], ['⚽', 'BOLA'], ['🏠', 'CASA'], ['🧚', 'FADA'],
    ['🐭', 'RATO'], ['🐸', 'SAPO'], ['🌸', 'FLOR'], ['🎂', 'BOLO'], ['🐟', 'PEIXE'], ['⭐', 'ESTRELA'], ['🦋', 'BORBOLETA'], ['🎄', 'NATAL'], ['❤️', 'AMOR'],
    ['🐮', 'VACA'], ['🦁', 'LEAO'], ['🍎', 'MACA'], ['🌈', 'ARCO IRIS'], ['🐰', 'COELHO'], ['🦄', 'UNICORNIO'], ['🍓', 'MORANGO'], ['🐶', 'CAO']];
  let palavraI = L.ler('palavra_i', 0) % PALAVRAS_T.length;
  const palavraAtual = () => PALAVRAS_T[palavraI];
  function mostrarNomes() {
    const caixa = $('#nomesFam'); if (!caixa) return;
    caixa.style.display = (modo === 'nome' || modo === 'palavras') ? '' : 'none';
    caixa.classList.remove('rolaX');
    if (modo === 'palavras') {
      caixa.innerHTML = PALAVRAS_T.map((p, i) => `<button class="nomeFam pal${i === palavraI ? ' sel' : ''}" data-p="${i}">${p[0]}</button>`).join('');
      caixa.classList.add('rolaX');
      const sel = caixa.querySelector('.sel'); if (sel) caixa.scrollLeft = Math.max(0, sel.offsetLeft - caixa.clientWidth / 2 + sel.offsetWidth / 2);
      return;
    }
    if (modo !== 'nome') return;
    const atual = nomeGuardado(), extra = L.ler('nomes_extra', []);
    const lista = FAMILIA.concat(extra.filter(n => !FAMILIA.some(f => limparNome(f) === limparNome(n))));
    const chip = (n, cl) => `<button class="nomeFam${cl || ''}${limparNome(n) === atual ? ' sel' : ''}" data-n="${n}">${n}</button>`;
    caixa.innerHTML = lista.map(n => chip(n)).join('') +
      `<button class="nomeFam mais" data-mais="1">${verMais ? '▲ Menos' : '➕ Mais nomes'}</button>` +
      (verMais ? '<div class="quebra"></div>' + MAIS_NOMES.map(n => chip(n, ' outro')).join('') : '');
  }
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('.nomeFam'); if (!b) return;
    L.som.pop();
    if (b.dataset.mais) { verMais = !verMais; mostrarNomes(); requestAnimationFrame(() => { dimQuadro(); desenharQuadro(); }); return; }
    if (b.dataset.p != null) { palavraI = +b.dataset.p; L.guardar('palavra_i', palavraI); escolherModo('palavras'); return; }
    if (b.classList.contains('outro')) verMais = false;
    L.guardar('nome_tracar', limparNome(b.dataset.n)); escolherModo('nome');
  });
  // texto que se está a escrever (nome ou palavra), com espaços
  const textoAtual = () => modo === 'palavras' ? palavraAtual()[1] : nomeGuardado();
  const temTexto = () => modo === 'nome' || modo === 'palavras';
  // medalha de festa quando acaba um nome ou uma palavra
  function medalha(txt, emo) {
    let m = $('#medalha');
    if (!m) { m = document.createElement('div'); m.id = 'medalha'; document.body.appendChild(m); }
    m.innerHTML = `<div class="raiosM"></div><div class="disco"><div class="emoM">${emo}</div><div class="txtM">${txt}</div><div class="fita">Que esforço! ✨</div></div>`;
    m.classList.remove('ver'); void m.offsetWidth; m.classList.add('ver');
    setTimeout(() => m.classList.remove('ver'), 3400);
  }
  function sequencia() {
    if (temTexto()) return textoAtual().split('').filter(c => TRACOS[c]);
    if (modo === 'letras') return 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    return '0123456789'.split('');
  }
  function abrirTracar() {
    if (!$('#tPaleta').children.length) {
      montarPaleta($('#tPaleta'), c => { corT = c; desenharQuadro(); }, ESPECIAIS.slice(0, 1).map(e => ['arco', e[1], e[2]]));
      const sel = $('#tPaleta').children[8]; $('#tPaleta').querySelectorAll('.cor').forEach(x => x.classList.remove('sel')); sel.classList.add('sel');
      const lapis = document.createElement('button'); lapis.className = 'ferr'; lapis.textContent = '✏️'; lapis.title = 'Mudar o nome (para os pais)';
      lapis.onclick = () => {
        const n = prompt('Que nome ou palavra queres treinar? (só letras)', nomeGuardado());
        if (n == null) return;
        const limpo = limparNome(n);
        if (limpo) {
          const extra = L.ler('nomes_extra', []), bonito = n.trim().slice(0, 14);
          if (!FAMILIA.concat(extra).some(f => limparNome(f) === limpo)) { extra.push(bonito); L.guardar('nomes_extra', extra.slice(-6)); }
          L.guardar('nome_tracar', limpo); escolherModo('nome');
        }
      };
      $('#tPaleta').appendChild(lapis);
    }
    escolherModo(modo, true);
  }
  document.querySelectorAll('.modo').forEach(b => b.onclick = () => { L.som.toque(); escolherModo(b.dataset.m); });
  function escolherModo(m, calado) {
    modo = m; seq = sequencia(); k = 0;
    document.querySelectorAll('.modo').forEach(b => b.classList.toggle('sel', b.dataset.m === m));
    mostrarNomes();
    carregar(!calado || true);
  }
  function topo() {
    const t = $('#palavraTopo');
    if (temTexto()) { let i = 0; t.innerHTML = (modo === 'palavras' ? `<span class="emoP">${palavraAtual()[0]}</span>` : '') + textoAtual().split('').map(c => { if (!TRACOS[c]) return '<span class="esp"></span>'; const j = i++; return `<span data-i="${j}" class="${j < k ? 'feita' : j === k ? 'atual' : ''}">${c}</span>`; }).join(''); }
    else t.innerHTML = `<span class="atual">${seq[k]}</span>`;
  }
  function falarLetra() {
    const c = seq[k];
    if (/\d/.test(c)) L.falar('O número ' + c + '. Segue os pontinhos com o dedo.');
    else if (temTexto() && k === 0) L.falar(`Vamos escrever ${falado()}! Primeiro, a letra ${NOME_L[c]}.`);
    else L.falar(`A letra ${NOME_L[c]}, de ${temTexto() ? falado() : EXEMPLO[c]}.`);
  }
  // como se diz a palavra (com acentos, para a voz ler bem)
  const DIZER = { LEAO: 'leão', MACA: 'maçã', 'ARCO IRIS': 'arco-íris', UNICORNIO: 'unicórnio', CAO: 'cão' };
  const falado = () => modo === 'palavras' ? (DIZER[palavraAtual()[1]] || palavraAtual()[1].toLowerCase()) : nomeGuardado().toLowerCase();
  function carregar(falar) {
    feito = false; tinta = [];
    amostras = TRACOS[seq[k]].map(amostrar);
    topo(); dimQuadro(); desenharQuadro();
    $('#ant').style.visibility = k > 0 ? 'visible' : 'hidden';
    if (falar) falarLetra();
  }
  $('#tOuvir').onclick = () => { L.som.toque(); falarLetra(); };
  $('#ant').onclick = () => { if (k > 0) { k--; L.som.toque(); carregar(true); } };
  $('#seg').onclick = () => { L.som.toque(); avancar(); };
  function avancar() {
    if (k < seq.length - 1) { k++; carregar(true); }
    else { k = 0; carregar(true); }
  }
  function dimQuadro() {
    const r = quadro.getBoundingClientRect(), d = devicePixelRatio || 1;
    if (!r.width) return;
    quadro.width = Math.round(r.width * d); quadro.height = Math.round(r.height * d);
    escala = Math.min(quadro.width / 120, quadro.height / 145); ox = (quadro.width - 100 * escala) / 2; oy = (quadro.height - 140 * escala) / 2;
  }
  function corTinta(i) { return corT === 'arco' ? `hsl(${(i * 7) % 360},90%,58%)` : corT; }
  function desenharQuadro() {
    const c = qx; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, quadro.width, quadro.height);
    c.setTransform(escala, 0, 0, escala, ox, oy); c.lineCap = 'round'; c.lineJoin = 'round';
    // linhas de caderno
    c.strokeStyle = '#cfe3ff'; c.lineWidth = 1.2; [15, 70, 125].forEach(y => { c.beginPath(); c.moveTo(-60, y); c.lineTo(160, y); c.stroke(); });
    const paths = TRACOS[seq[k]].map(d => new Path2D(d));
    if (feito) {
      const gr = c.createLinearGradient(0, 0, 100, 140);
      if (corT === 'arco') { ['#ff4f5e', '#ff8c42', '#ffd23f', '#2fbf71', '#3a86ff', '#9b5de5'].forEach((cc, i) => gr.addColorStop(i / 5, cc)); }
      else { gr.addColorStop(0, corT); gr.addColorStop(1, corT); }
      c.strokeStyle = 'rgba(0,0,0,.08)'; c.lineWidth = 24; c.save(); c.translate(0, 2.5); paths.forEach(p => c.stroke(p)); c.restore();
      c.strokeStyle = gr; c.lineWidth = 22; paths.forEach(p => c.stroke(p));
      c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 5; c.save(); c.translate(-2.5, -2.5); paths.forEach(p => c.stroke(p)); c.restore();
    } else {
      c.strokeStyle = '#e9dcf3'; c.lineWidth = 25; paths.forEach(p => c.stroke(p));
      c.strokeStyle = '#f7f0fc'; c.lineWidth = 19; paths.forEach(p => c.stroke(p));
      c.fillStyle = '#b48fd0';
      amostras.forEach(st => st.forEach((p, i) => { if (i % 3 === 0 && !p.ok) { c.beginPath(); c.arc(p.x, p.y, 2.3, 0, 7); c.fill(); } }));
    }
    // tinta da criança
    c.lineWidth = 15;
    for (let i = 1; i < tinta.length; i++) { const a = tinta[i - 1], b = tinta[i]; if (b.novo) continue; c.strokeStyle = corTinta(i); c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); }
    if (!feito) { c.lineWidth = 4; c.strokeStyle = 'rgba(255,255,255,.5)';
      for (let i = 1; i < tinta.length; i++) { const a = tinta[i - 1], b = tinta[i]; if (b.novo) continue; c.beginPath(); c.moveTo(a.x - 2.5, a.y - 2.5); c.lineTo(b.x - 2.5, b.y - 2.5); c.stroke(); } }
    // pontos de partida
    if (!feito) amostras.forEach((st, i) => {
      if (st.filter(p => p.ok).length / st.length > .8) return;
      const p = st[0], q = st[Math.min(6, st.length - 1)], an = Math.atan2(q.y - p.y, q.x - p.x);
      c.fillStyle = '#ffd23f'; c.save(); c.translate(p.x, p.y); c.rotate(an); c.beginPath(); c.moveTo(17, 0); c.lineTo(9, -6); c.lineTo(9, 6); c.closePath(); c.fill(); c.restore();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(p.x, p.y, 10.5, 0, 7); c.fill();
      c.fillStyle = '#2fbf71'; c.beginPath(); c.arc(p.x, p.y, 8.5, 0, 7); c.fill();
      c.fillStyle = '#fff'; c.font = 'bold 11px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(i + 1, p.x, p.y + .5);
    });
  }
  const pontoQ = e => { const r = quadro.getBoundingClientRect(), d = quadro.width / r.width; return { x: ((e.clientX - r.left) * d - ox) / escala, y: ((e.clientY - r.top) * d - oy) / escala }; };
  function marcar(p) {
    amostras.forEach(st => st.forEach(q => { if (!q.ok && Math.hypot(q.x - p.x, q.y - p.y) < 12) q.ok = true; }));
  }
  function verificar() {
    if (feito) return;
    const tot = [].concat.apply([], amostras), ok = tot.filter(p => p.ok).length / tot.length;
    const cadaUm = amostras.every(st => st.filter(p => p.ok).length / st.length > .85);
    if (ok > .9 && cadaUm) {
      feito = true; desenharQuadro(); L.som.certo(); L.confetis(80);
      const fim = k === seq.length - 1;
      if (temTexto()) {
        topo(); $('#palavraTopo').querySelector('[data-i="' + k + '"]').className = 'feita';
        if (fim) {
          L.som.fanfarra(); L.confetis(220); medalha(textoAtual(), modo === 'palavras' ? palavraAtual()[0] : '🏅'); L.guardar('palavras_feitas', L.ler('palavras_feitas', 0) + 1);
          L.falar(`${falado()}! Escreveste ${falado()}! Treinaste letra a letra, com muita atenção. Que esforço!`);
          setTimeout(() => {
            if (modo === 'palavras') { palavraI = (palavraI + 1) % PALAVRAS_T.length; L.guardar('palavra_i', palavraI); escolherModo('palavras'); }
            else { k = 0; carregar(false); }
          }, 3800);
        }
        else { L.falar(L.escolher(['Foste devagarinho pelos pontinhos!', 'Seguiste o caminho com cuidado!', 'Estás a treinar a tua mão!', 'Esforçaste-te nesta letra!'])); setTimeout(avancar, 1400); }
      } else { L.elogiar(() => setTimeout(avancar, 400)); }
    }
  }
  quadro.addEventListener('pointerdown', e => {
    if (apontador !== null || feito) return; apontador = e.pointerId; quadro.setPointerCapture(e.pointerId);
    const p = pontoQ(e); p.novo = true; tinta.push(p); marcar(p); desenharQuadro();
  });
  quadro.addEventListener('pointermove', e => {
    if (e.pointerId !== apontador || feito) return;
    (e.getCoalescedEvents ? e.getCoalescedEvents() : [e]).forEach(ev => { const p = pontoQ(ev); tinta.push(p); marcar(p); });
    desenharQuadro(); if (Math.random() < .15) L.som.pincel();
  });
  const fimQ = e => { if (e.pointerId !== apontador) return; apontador = null; verificar(); };
  quadro.addEventListener('pointerup', fimQ); quadro.addEventListener('pointercancel', fimQ);

  window.addEventListener('resize', () => {
    if ($('#desenhar').classList.contains('ativo')) dimensionar();
    if ($('#pintar').classList.contains('ativo')) ajustarFolha();
    if ($('#tracar').classList.contains('ativo')) { dimQuadro(); desenharQuadro(); }
  });

  /* ================= ARRANQUE ================= */
  $('#btnVoz').textContent = L.vozLigada ? '🔊' : '🔇';
  $('#btnVoz').onclick = () => { L.vozLigada = !L.vozLigada; localStorage.setItem('laura_voz', L.vozLigada ? '1' : '0'); $('#btnVoz').textContent = L.vozLigada ? '🔊' : '🔇'; if (L.vozLigada) L.falar('Voz ligada'); };
  L.cena('atelie');
  L.tituloArcoIris(document.querySelector('#menu h1'));
  L.toqueInicial('O Ateliê da Laura', L.paleta(), 'linear-gradient(160deg,#ff8cc6,#ffd166)', () => {
    L.ecra('menu'); contadores(); L.falar('Bem-vinda ao teu ateliê! Queres pintar, desenhar ou escrever?');
  });
})();
