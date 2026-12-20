/* A Aventura da Lili: letras e números */
(function () {
  const L = window.Laura;
  const $ = s => document.querySelector(s);
  const palco = $('#palco'), pergunta = $('#pergunta');

  /* ---------- Dados ---------- */
  const NOME = { A: 'á', E: 'é', I: 'i', O: 'ó', U: 'u', P: 'pê', T: 'tê', L: 'éle', M: 'éme', D: 'dê', V: 'vê', B: 'bê', C: 'cê', F: 'éfe', G: 'guê', R: 'érre', S: 'ésse', N: 'éne', J: 'jota' };
  const PALAVRAS = {
    A: [['🐝', 'Abelha'], ['✈️', 'Avião'], ['🌳', 'Árvore'], ['💍', 'Anel'], ['🍍', 'Ananás']],
    E: [['🐘', 'Elefante'], ['⭐', 'Estrela'], ['✉️', 'Envelope']],
    I: [['🏝️', 'Ilha'], ['⛪', 'Igreja'], ['🧲', 'Íman']],
    O: [['🥚', 'Ovo'], ['🐑', 'Ovelha'], ['👓', 'Óculos'], ['👂', 'Orelha']],
    U: [['🍇', 'Uva'], ['🦄', 'Unicórnio'], ['🐻', 'Urso']],
    P: [['🦆', 'Pato'], ['🐟', 'Peixe'], ['🐷', 'Porco'], ['🐧', 'Pinguim'], ['🍐', 'Pera']],
    T: [['🐢', 'Tartaruga'], ['🍅', 'Tomate'], ['🐯', 'Tigre'], ['🥁', 'Tambor']],
    L: [['🦁', 'Leão'], ['🌙', 'Lua'], ['🍊', 'Laranja'], ['📖', 'Livro'], ['✏️', 'Lápis']],
    M: [['🍎', 'Maçã'], ['🐵', 'Macaco'], ['🍓', 'Morango'], ['🛵', 'Mota']],
    D: [['🎲', 'Dado'], ['🦷', 'Dente'], ['🦕', 'Dinossauro'], ['🐉', 'Dragão']],
    V: [['🐮', 'Vaca'], ['🕯️', 'Vela'], ['🎻', 'Violino'], ['🌋', 'Vulcão']],
    B: [['⚽', 'Bola'], ['🍌', 'Banana'], ['🐳', 'Baleia'], ['🦋', 'Borboleta'], ['🎂', 'Bolo']],
    C: [['🐶', 'Cão'], ['🏠', 'Casa'], ['🐰', 'Coelho'], ['🚗', 'Carro']],
    F: [['🌸', 'Flor'], ['🧚', 'Fada'], ['🔥', 'Fogo'], ['🐜', 'Formiga']],
    G: [['🐱', 'Gato'], ['🐔', 'Galinha'], ['🍦', 'Gelado']],
    R: [['🐭', 'Rato'], ['🌹', 'Rosa'], ['🦊', 'Raposa'], ['⌚', 'Relógio']],
    S: [['☀️', 'Sol'], ['🐸', 'Sapo'], ['👞', 'Sapato'], ['🐍', 'Serpente']],
    N: [['☁️', 'Nuvem'], ['👃', 'Nariz'], ['🚢', 'Navio']],
    J: [['🐞', 'Joaninha'], ['🐊', 'Jacaré']]
  };
  const VOGAIS = ['A', 'E', 'I', 'O', 'U'];
  const CONS1 = ['P', 'T', 'L', 'M', 'D', 'V'];
  const CONS2 = ['B', 'C', 'F', 'G', 'R', 'S', 'N', 'J'];
  const PAL_FORMAR = [['☀️', 'SOL'], ['🌙', 'LUA'], ['🍇', 'UVA'], ['🦆', 'PATO'], ['🐱', 'GATO'], ['⚽', 'BOLA'], ['🐸', 'SAPO'], ['🎲', 'DADO'], ['🧚', 'FADA'], ['🐭', 'RATO'], ['🛵', 'MOTA'], ['🐮', 'VACA'], ['🎂', 'BOLO'], ['🌸', 'FLOR']];
  const COISAS = [['🍎', 'maçãs', 'f'], ['🍓', 'morangos', 'm'], ['🍌', 'bananas', 'f'], ['🥕', 'cenouras', 'f'], ['🍪', 'bolachas', 'f'], ['🧁', 'bolinhos', 'm'], ['🍋', 'limões', 'm'], ['🍐', 'peras', 'f'], ['🌸', 'flores', 'f'], ['🎈', 'balões', 'm'], ['⭐', 'estrelas', 'f'], ['🐟', 'peixinhos', 'm']];
  const CLIENTES = ['🐰', '🐻', '🐼', '🦊', '🐨', '🐷', '🐸', '🐵', '🦁', '🐯'];
  const PRODUTOS = [['🧸', 'o ursinho'], ['🎈', 'o balão'], ['🍦', 'o gelado'], ['🪁', 'o papagaio'], ['📒', 'o caderno'], ['🖍️', 'os lápis de cera'], ['🎀', 'o laço'], ['🍭', 'o chupa-chupa'], ['⚽', 'a bola'], ['🧃', 'o sumo'], ['🥐', 'o croissant'], ['🪀', 'o ioiô']];
  const NUM_F = ['zero', 'uma', 'duas'];
  const numTxt = (n, gen) => (gen === 'f' && n <= 2) ? NUM_F[n] : String(n);

  const ESTACOES = [
    { t: 'letra', tipo: 'letras', ic: '🅰️', set: VOGAIS, nome: 'As vogais' },
    { t: 'contar', tipo: 'numeros', ic: '🍎', max: 5, nome: 'Contar até 5' },
    { t: 'inicial', tipo: 'letras', ic: '🐝', set: VOGAIS, nome: 'Com que letra começa?' },
    { t: 'cesto', tipo: 'numeros', ic: '🧺', max: 6, nome: 'Encher o cesto' },
    { t: 'letra', tipo: 'letras', ic: '🔤', set: VOGAIS.concat(CONS1), nome: 'Mais letras' },
    { t: 'contar', tipo: 'numeros', ic: '🍓', max: 10, nome: 'Contar até 10' },
    { t: 'inicial', tipo: 'letras', ic: '🦆', set: CONS1, nome: 'Letras e bichos' },
    { t: 'somar', tipo: 'numeros', ic: '➕', max: 5, nome: 'Juntar' },
    { t: 'loja', tipo: 'numeros', ic: '🪙', moedas: [1], max: 5, nome: 'A lojinha' },
    { t: 'palavra', tipo: 'letras', ic: '📝', nome: 'Formar palavras' },
    { t: 'inicial', tipo: 'letras', ic: '🐳', set: CONS2, nome: 'Novas letras' },
    { t: 'somar', tipo: 'numeros', ic: '🧮', max: 10, nome: 'Juntar mais' },
    { t: 'letra', tipo: 'letras', ic: '🔠', set: VOGAIS.concat(CONS1, CONS2), nome: 'Todas as letras' },
    { t: 'loja', tipo: 'numeros', ic: '💶', moedas: [1, 2], max: 9, nome: 'A loja grande' }
  ];
  const POS = (() => { // caminho em serpentina, de baixo para cima
    const xs = [10, 30, 50, 70, 90], ys = [86, 58, 30], p = [];
    let k = 0;
    for (let r = 0; r < 3 && k < ESTACOES.length; r++) {
      const linha = r % 2 ? xs.slice().reverse() : xs;
      for (const x of linha) { if (k >= ESTACOES.length) break; p.push([x, ys[r] - ((k % 2) ? 5 : 0)]); k++; }
    }
    return p;
  })();
  POS.length = Math.min(POS.length, ESTACOES.length);

  let estrelas = L.ler('aventura_estrelas', []); // estrelas por estação
  const desbloqueada = i => i === 0 || (estrelas[i - 1] || 0) > 0;

  /* ---------- Mapa ---------- */
  function desenharMapa(animarPara) {
    const t = $('#terreno');
    let path = '';
    POS.forEach(([x, y], i) => {
      if (i === 0) path += `M${x} ${y}`;
      else { const [px, py] = POS[i - 1]; const my = (py + y) / 2; path += ` C${px} ${my} ${x} ${my} ${x} ${y}`; }
    });
    const deco = [['🌳', 4, 70], ['🌷', 22, 96], ['🍄', 60, 96], ['🌻', 96, 72], ['🌳', 80, 44], ['🌼', 40, 44], ['🐌', 20, 44], ['☁️', 15, 8], ['☁️', 62, 10], ['🌈', 92, 14], ['🌲', 3, 40], ['🌺', 50, 72]];
    t.innerHTML = `<svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="${path}" fill="none" stroke="#000" stroke-width="40" stroke-linecap="round" vector-effect="non-scaling-stroke" opacity=".08" transform="translate(0 1.2)"/>
        <path d="${path}" fill="none" stroke="#b9773a" stroke-width="38" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
        <path d="${path}" fill="none" stroke="#f2c98a" stroke-width="28" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
        <path d="${path}" fill="none" stroke="#fff4d6" stroke-width="10" stroke-dasharray="1 22" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
      </svg>` + deco.map(([e, x, y]) => `<div class="deco" style="left:${x}%;top:${y}%">${e}</div>`).join('');
    const atual = Math.min(estrelas.filter(e => e > 0).length, ESTACOES.length - 1);
    ESTACOES.forEach((e, i) => {
      const b = document.createElement('button');
      const ok = desbloqueada(i);
      b.className = `estacao ${e.tipo}` + (ok ? '' : ' fechada') + (i === atual && !estrelas[i] ? ' atual' : '');
      b.style.left = POS[i][0] + '%'; b.style.top = POS[i][1] + '%';
      const s = estrelas[i] || 0;
      b.innerHTML = `<div class="num">${i + 1}</div><div class="ic">${ok ? e.ic : '🔒'}</div><div class="st">${s ? '⭐'.repeat(s) : ''}</div>`;
      b.onclick = () => {
        if (!ok) { L.som.errado(); L.falar('Primeiro acaba a etapa anterior!'); L.animarEl(b, 'abana'); return; }
        L.som.pop(); comecar(i);
      };
      t.appendChild(b);
    });
    const lili = document.createElement('div'); lili.id = 'lili';
    const tudo = estrelas.filter(e => e > 0).length >= ESTACOES.length;
    lili.innerHTML = tudo ? L.borboleta() : L.lili(); if (tudo) lili.classList.add('borb');
    const ini = animarPara != null ? animarPara - 1 : atual;
    lili.style.left = POS[Math.max(0, ini)][0] + '%'; lili.style.top = POS[Math.max(0, ini)][1] + '%';
    t.appendChild(lili);
    if (animarPara != null && animarPara < ESTACOES.length) {
      if (POS[animarPara][0] < POS[Math.max(0, ini)][0]) lili.classList.add('vira');
      setTimeout(() => { lili.style.left = POS[animarPara][0] + '%'; lili.style.top = POS[animarPara][1] + '%'; }, 400);
    }
  }
  function abrirMapa(animarPara) {
    L.calar(); L.ecra('mapa'); desenharMapa(animarPara);
  }

  /* ---------- Estação ---------- */
  let RONDAS = 5;
  let est = null, ronda = 0, erros = 0, repetir = () => {}, bloqueado = false;

  /* ---------- 2 jogadores à vez (ex.: a Laura e a prima) ---------- */
  const OUTROS = ['Mariana', 'Prima', 'Primo', 'Amiga', 'Amigo', 'Mana', 'Mano', 'Mãe', 'Pai', 'Avó', 'Avô'];
  let jog = L.ler('aventura_jogadores', { dois: false, outro: 'Mariana' });
  const nomeLaura = () => { const n = String(L.ler('nome', 'LAURA') || 'LAURA').toLowerCase(); return n.charAt(0).toUpperCase() + n.slice(1); };
  const nomes = () => [nomeLaura(), jog.outro || 'Mariana'];
  function mostrarJogadores() {
    document.body.classList.toggle('dois', !!jog.dois);
    $('#btnJogadores').textContent = jog.dois ? '👤👤 2' : '👤';
  }
  function painelJogadores() {
    L.som.toque();
    const p = document.createElement('div'); p.className = 'painel-jog';
    let dois = !!jog.dois, outro = jog.outro || 'Mariana';
    const desenhar = () => {
      const lista = OUTROS.indexOf(outro) < 0 ? OUTROS.concat([outro]) : OUTROS;
      p.innerHTML = `<div class="cartao"><h2>Quem vai jogar?</h2>
        <div class="modos"><button class="modo${dois ? '' : ' sel'}" data-m="1">👤 1 jogador</button><button class="modo${dois ? ' sel' : ''}" data-m="2">👤👤 2 jogadores</button></div>
        ${dois ? `<p>${nomeLaura()} joga com:</p><div class="nomes">${lista.map(n => `<button class="nome${n === outro ? ' sel' : ''}" data-n="${n}">${n}</button>`).join('')}<button class="nome" data-n="+">✏️ Outro nome</button></div>
        <p style="font-size:20px;font-weight:700;opacity:.75">Jogam à vez: um desafio cada um.</p>` : ''}
        <button class="btn-grande" data-ok="1">Pronto ✔</button></div>`;
    };
    p.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      L.som.pop();
      if (b.dataset.m) { dois = b.dataset.m === '2'; desenhar(); }
      else if (b.dataset.n === '+') {
        const n = (window.prompt('Nome do segundo jogador:', '') || '').trim().slice(0, 14);
        if (n) outro = n.charAt(0).toUpperCase() + n.slice(1);
        desenhar();
      } else if (b.dataset.n) { outro = b.dataset.n; desenhar(); }
      else if (b.dataset.ok) {
        jog = { dois: dois, outro: outro }; L.guardar('aventura_jogadores', jog); mostrarJogadores(); p.remove();
        L.falar(dois ? nomes()[0] + ' e ' + nomes()[1] + ', vão jogar à vez. Ajudem a Lili juntos!' : 'Muito bem, joga só uma pessoa.');
      }
    });
    desenhar(); document.body.appendChild(p);
  }
  // mostra de quem é a vez (um desafio cada um) e depois segue
  function anunciarVez(depois) {
    if (!jog.dois) return depois();
    const k = ronda % 2, n = nomes()[k], v = $('#vez');
    v.className = 'j' + k; v.textContent = (k ? '⭐ ' : '🦄 ') + 'Vez de ' + n;
    let g = document.querySelector('.vez-grande');
    if (!g) { g = document.createElement('div'); g.className = 'vez-grande'; g.innerHTML = '<div></div>'; document.body.appendChild(g); }
    g.className = 'vez-grande j' + k; g.firstChild.textContent = (k ? '⭐ ' : '🦄 ') + n + ', é a tua vez!';
    void g.offsetWidth; g.classList.add('ver'); L.som.pop();
    let feito = false;
    const seguir = () => { if (feito) return; feito = true; g.classList.remove('ver'); depois(); };
    L.falar(n + ', é a tua vez!', seguir);
    setTimeout(seguir, 3500);
  }
  function comecar(i) {
    RONDAS = jog.dois ? 6 : 5; // com 2 jogadores, 3 desafios para cada um
    est = Object.assign({ i }, ESTACOES[i]); ronda = 0; erros = 0; bloqueado = true;
    palco.innerHTML = `<div class="flutua" style="font-size:150px">${est.ic}</div>`; pergunta.textContent = est.nome; progresso();
    L.ecra('jogo');
    L.falar(est.nome + '!', () => proxima());
  }
  function progresso() {
    const pc = ronda / RONDAS * 100;
    let m = '';
    for (let k = 1; k <= RONDAS; k++) m += `<div class="marca" style="left:${k / RONDAS * 100}%">${k <= ronda ? '🌸' : '⚪'}</div>`;
    const pr = $('#progresso');
    if (!pr.firstChild) pr.innerHTML = `<div class="pista"><div class="enchido"></div><div class="marcas"></div><div class="mini">${L.lili()}</div></div>`;
    pr.querySelector('.enchido').style.width = pc + '%';
    pr.querySelector('.marcas').innerHTML = m;
    pr.querySelector('.mini').style.left = pc + '%';
  }
  function proxima() {
    bloqueado = false; L.novaTarefa();
    progresso();
    if (ronda >= RONDAS) return terminar();
    palco.innerHTML = '';
    bloqueado = !!jog.dois;
    anunciarVez(() => {
      if (!$('#jogo').classList.contains('ativo')) return; // saiu para o mapa entretanto
      bloqueado = false; palco.innerHTML = '';
      ({ letra: rLetra, inicial: rInicial, palavra: rPalavra, contar: rContar, cesto: rCesto, somar: rSomar, loja: rLoja })[est.t]();
      caber();
    });
  }
  /* encolhe o conteúdo quando não cabe no ecrã (iPad com barras do Safari) */
  function caber() {
    const filhos = Array.prototype.filter.call(palco.children, c => c.id !== 'bolhas');
    if (!filhos.length) return;
    filhos.forEach(c => c.style.zoom = '');
    palco.classList.add('medir');
    const disp = palco.clientHeight;
    for (let z = 1, k = 0; k < 9; k++) {
      const a = filhos[0].getBoundingClientRect().top, b = filhos[filhos.length - 1].getBoundingClientRect().bottom;
      const prim = palco.getBoundingClientRect();
      if (a >= prim.top - 1 && b <= prim.bottom + 1 && b - a <= disp) break;
      z -= .05; filhos.forEach(c => c.style.zoom = z);
    }
    palco.classList.remove('medir');
  }
  window.addEventListener('resize', () => { if ($('#jogo').classList.contains('ativo')) caber(); });
  function acertou() {
    if (bloqueado) return; bloqueado = true;
    ronda++; progresso();
    L.elogiar(() => setTimeout(proxima, 250));
  }
  function errou(el) { erros++; if (el) L.animarEl(el, 'abana'); L.animar(); }
  function dizer(txt, voz) { pergunta.textContent = txt; repetir = () => L.falar(voz || txt); repetir(); }
  $('#btnRepetir').onclick = () => { L.som.toque(); repetir(); };
  $('#btnMapa').onclick = () => { L.som.toque(); abrirMapa(); };

  function terminar() {
    // Estrelas de esforço: cada vez que a Laura completa uma etapa ganha mais uma (até 3).
    // Premeia o treino e a persistência, não a ausência de erros (mindset de crescimento).
    const antes = estrelas[est.i] || 0;
    const s = Math.min(3, antes + 1);
    estrelas[est.i] = s; L.guardar('aventura_estrelas', estrelas);
    const ultima = est.i === ESTACOES.length - 1 && !antes;
    $('#fimEstrelas').innerHTML = [0, 1, 2].map(k => `<span class="${k < s ? '' : 'vazia'}" style="animation-delay:${.3 + k * .35}s">⭐</span>`).join('');
    $('#fimEmo').innerHTML = ultima ? L.borboleta() : L.lili({ feliz: true });
    L.ecra('fim'); L.som.fanfarra(); L.confetis(200);
    if (jog.dois) {
      // 2 jogadores: elogiar o esforço de equipa, sem vencedores nem comparações
      const [a, b] = nomes();
      $('#fimTxt').textContent = ultima ? 'A Lili virou borboleta!' : a + ' e ' + b + ': grande equipa!';
      const esf2 = erros > 0 ? 'Enganaram-se algumas vezes, mas não desistiram. Foi assim que aprenderam!' : 'Estiveram com muita atenção do princípio ao fim!';
      L.falar(ultima ? a + ' e ' + b + ', com tanto treino e esforço, a Lili transformou-se numa linda borboleta!'
        : a + ' e ' + b + ', jogaram à vez e ajudaram-se um ao outro. ' + esf2 + (s > antes ? ' Ganharam uma estrela de esforço!' : ' Cada treino deixa o cérebro mais forte.'));
    } else {
      $('#fimTxt').textContent = ultima ? 'A Lili virou borboleta!' : (s > antes ? 'Mais uma estrela de esforço!' : 'Treinaste outra vez!');
      const esforco = erros > 0 ? 'Enganaste-te algumas vezes, mas não desististe. Foi assim que aprendeste!' : 'Estiveste com muita atenção do princípio ao fim!';
      L.falar(ultima ? 'Conseguiste! Com tanto treino e esforço, a Lili transformou-se numa linda borboleta!'
        : (s > antes ? 'Ganhaste uma estrela de esforço! ' + esforco + (s < 3 ? ' Se treinares esta etapa outra vez, ganhas mais uma estrela.' : '')
          : 'Treinaste outra vez esta etapa! ' + esforco + ' Cada treino deixa o teu cérebro mais forte.'));
    }
    $('#btnContinuar').onclick = () => { L.som.pop(); abrirMapa(!antes ? est.i + 1 : null); };
  }

  /* ---------- Letras ---------- */
  const CORES_BOLHA = ['#ff6fb5', '#ffb72b', '#4cc9f0', '#7bd389', '#9b5de5', '#ff8c42', '#f15bb5', '#00bbf9'];
  function rLetra() {
    const alvo = L.escolher(est.set);
    const ex = L.escolher(PALAVRAS[alvo]);
    const outras = L.baralhar(est.set.filter(l => l !== alvo).concat(est.set.length < 7 ? ['P', 'M', 'T'].filter(l => !est.set.includes(l)) : [])).slice(0, 5);
    const letras = L.baralhar([alvo].concat(outras));
    dizer('Encontra a letra ' + alvo, `Rebenta a bolha com a letra ${NOME[alvo]}. ${NOME[alvo]}, de ${ex[1]}.`);
    const b = document.createElement('div'); b.id = 'bolhas'; palco.appendChild(b);
    const slots = L.baralhar([[18, 28], [50, 22], [82, 28], [18, 74], [50, 78], [82, 74]]);
    letras.forEach((l, k) => {
      const e = document.createElement('button'); e.className = 'bolha'; e.textContent = l;
      e.style.setProperty('--c', CORES_BOLHA[(k + ronda) % CORES_BOLHA.length]);
      e.style.left = slots[k][0] + (Math.random() * 6 - 3) + '%'; e.style.top = slots[k][1] + (Math.random() * 6 - 3) + '%';
      e.style.animationDelay = (-Math.random() * 4) + 's';
      e.onclick = () => {
        if (bloqueado) return;
        if (l === alvo) { L.som.pop(); salpicos(e); e.classList.add('rebenta'); L.falar(NOME[l] + ', de ' + ex[1] + '!'); bloqueado = true; setTimeout(() => { bloqueado = false; acertou(); }, 1100); }
        else { errou(e); }
      };
      b.appendChild(e);
    });
  }
  function salpicos(e) {
    const r = e.getBoundingClientRect(), pr = palco.getBoundingClientRect(), cor = getComputedStyle(e).getPropertyValue('--c');
    for (let k = 0; k < 10; k++) {
      const g = document.createElement('div'); g.className = 'gota'; g.style.background = cor;
      g.style.left = (r.left + r.width / 2 - pr.left) + 'px'; g.style.top = (r.top + r.height / 2 - pr.top) + 'px';
      palco.appendChild(g); void g.offsetWidth;
      const a = k / 10 * Math.PI * 2, d = 70 + Math.random() * 50;
      g.style.transform = `translate(${Math.cos(a) * d}px,${Math.sin(a) * d}px) scale(.3)`; g.style.opacity = '0';
      setTimeout(() => g.remove(), 700);
    }
  }
  let ultimaPal = null;
  function rInicial() {
    let alvo, ex;
    do { alvo = L.escolher(est.set); ex = L.escolher(PALAVRAS[alvo]); } while (ex[1] === ultimaPal);
    ultimaPal = ex[1];
    const pool = est.set.length >= 3 ? est.set : VOGAIS;
    const ops = L.baralhar([alvo].concat(L.baralhar(pool.filter(l => l !== alvo)).slice(0, 2)));
    const pal = ex[1];
    palco.innerHTML = `<div class="cartao pop"><div class="emo">${ex[0]}</div><div class="pal"><b>${pal[0]}</b>${pal.slice(1)}</div></div><div class="opcoes"></div>`;
    dizer('Com que letra começa?', `${pal}. Com que letra começa ${pal}?`);
    const o = palco.querySelector('.opcoes');
    ops.forEach(l => {
      const b = document.createElement('button'); b.className = 'op'; b.textContent = l;
      b.onclick = () => {
        if (bloqueado) return;
        if (l === alvo) { b.classList.add('certa'); L.falar(`${NOME[l]}, de ${pal}!`); bloqueado = true; setTimeout(() => { bloqueado = false; acertou(); }, 1300); }
        else errou(b);
      };
      o.appendChild(b);
    });
  }
  let palUsadas = [];
  function rPalavra() {
    let p;
    do { p = L.escolher(PAL_FORMAR); } while (palUsadas.includes(p[1]) && palUsadas.length < PAL_FORMAR.length - 1);
    palUsadas.push(p[1]); if (palUsadas.length > 6) palUsadas.shift();
    const w = p[1];
    palco.innerHTML = `<div class="cartao pop"><div class="emo">${p[0]}</div></div><div class="casas"></div><div class="opcoes"></div>`;
    const lento = w.split('').map(c => NOME[c] || c).join(', ');
    dizer('Forma a palavra ' + w, `${w}. Forma a palavra ${w}: ${lento}.`);
    const casas = palco.querySelector('.casas'), op = palco.querySelector('.opcoes');
    const cs = w.split('').map(() => { const c = document.createElement('div'); c.className = 'casa'; casas.appendChild(c); return c; });
    let pos = 0;
    // mostra a 1.ª letra como ajuda nas primeiras rondas
    const extra = L.escolher(['A', 'E', 'O', 'M', 'T', 'L'].filter(c => !w.includes(c)));
    L.baralhar(w.split('').concat(extra)).forEach(ch => {
      const b = document.createElement('button'); b.className = 'peca'; b.textContent = ch;
      b.onclick = () => {
        if (bloqueado || b.classList.contains('usada')) return;
        if (ch === w[pos]) {
          L.som.pop(); cs[pos].textContent = ch; cs[pos].classList.add('cheia'); L.animarEl(cs[pos], 'pop'); b.classList.add('usada');
          L.falar(NOME[ch] || ch); pos++;
          if (pos === w.length) { bloqueado = true; setTimeout(() => { L.falar(w + '!'); setTimeout(() => { bloqueado = false; acertou(); }, 900); }, 500); }
        } else errou(b);
      };
      op.appendChild(b);
    });
  }

  /* ---------- Números ---------- */
  function botoesNumero(certo, max) {
    const set = new Set([certo]);
    while (set.size < 3) { const n = Math.max(1, Math.min(max + 2, certo + L.aleat(-3, 3))); set.add(n); }
    const o = document.createElement('div'); o.className = 'opcoes';
    L.baralhar([...set]).forEach(n => {
      const b = document.createElement('button'); b.className = 'op'; b.textContent = n;
      b.onclick = () => {
        if (bloqueado) return;
        if (n === certo) { b.classList.add('certa'); L.falar(String(n) + '!'); bloqueado = true; setTimeout(() => { bloqueado = false; acertou(); }, 900); }
        else errou(b);
      };
      o.appendChild(b);
    });
    return o;
  }
  function rContar() {
    const n = L.aleat(est.max <= 5 ? 1 : 4, est.max);
    const c = L.escolher(COISAS);
    dizer(`Quantos há?`, `Quantas ${c[1]} há? Toca em cada uma para contar.`);
    if (c[2] === 'm') { pergunta.textContent = 'Quantos há?'; repetir = () => L.falar(`Quantos ${c[1]} há? Toca em cada um para contar.`); L.calar(); repetir(); }
    const pr = document.createElement('div'); pr.className = 'prateleira pop';
    let contados = 0;
    for (let k = 0; k < n; k++) {
      const o = document.createElement('div'); o.className = 'obj'; o.textContent = c[0];
      o.onclick = () => {
        if (o.classList.contains('contado')) return;
        contados++; o.classList.add('contado'); o.insertAdjacentHTML('beforeend', `<span class="n">${contados}</span>`);
        L.som.toque(); L.falar(numTxt(contados, c[2]));
      };
      pr.appendChild(o);
    }
    palco.appendChild(pr); palco.appendChild(botoesNumero(n, est.max));
  }
  function rCesto() {
    const n = L.aleat(2, est.max), c = L.escolher(COISAS), cli = L.escolher(CLIENTES);
    palco.innerHTML = `<div class="cliente"><div class="ani flutua">${cli}</div><div class="balao">Quero ${n} ${c[0]}</div></div>
      <div class="prateleira" id="banca"></div><div class="linha"><div class="cesto" id="cesto"></div></div>
      <div class="linha"><div class="contador" id="cont">0</div><button class="btn-grande" id="pronto">Pronto ✔</button></div>`;
    dizer(`Põe ${n} no cesto`, `Olá! Quero ${numTxt(n, c[2])} ${c[1]}, por favor. Toca para pôr no cesto.`);
    const banca = $('#banca'), cesto = $('#cesto'), cont = $('#cont');
    const atualiza = () => { const k = cesto.children.length; cont.textContent = k; return k; };
    for (let k = 0; k < Math.min(10, est.max + 3); k++) {
      const o = document.createElement('div'); o.className = 'obj'; o.textContent = c[0];
      o.onclick = () => {
        if (bloqueado) return;
        if (o.parentNode === banca) cesto.appendChild(o); else banca.appendChild(o);
        L.som.pop(); const k2 = atualiza(); L.falar(numTxt(k2, c[2]));
      };
      banca.appendChild(o);
    }
    $('#pronto').onclick = () => {
      if (bloqueado) return;
      const k = atualiza();
      if (k === n) { L.falar('Obrigado!'); acertou(); }
      else { errou($('#cesto')); setTimeout(() => L.falar(k < n ? 'Ainda não. Faltam ' + c[1] + '. Põe mais!' : 'Ainda não. São demasiadas, tira algumas.'), 900); }
    };
  }
  function rSomar() {
    const a = L.aleat(1, est.max - 1), b = L.aleat(1, est.max - a), c = L.escolher(COISAS);
    const g = n => `<div class="grupo">${`<div class="obj">${c[0]}</div>`.repeat(n)}</div>`;
    palco.innerHTML = `<div class="soma pop">${g(a)}<div class="sinal">+</div>${g(b)}<div class="sinal">=</div><div class="sinal">?</div></div>`;
    dizer(`${a} + ${b} = ?`, `${numTxt(a, c[2])} ${c[1]} mais ${numTxt(b, c[2])} ${c[1]}. Quant${c[2] === 'f' ? 'as' : 'os'} são ao todo?`);
    palco.appendChild(botoesNumero(a + b, est.max));
  }
  function rLoja() {
    const p = L.escolher(PRODUTOS), preco = L.aleat(2, est.max);
    const moedas = [];
    if (est.moedas.includes(2)) { for (let k = 0; k < 4; k++) moedas.push(2); for (let k = 0; k < 3; k++) moedas.push(1); }
    else for (let k = 0; k < 6; k++) moedas.push(1);
    palco.innerHTML = `<div class="toldo"></div><div class="balcao pop"><div class="produto">${p[0]}<div class="etiqueta">${preco} €</div></div>
        <div class="cliente"><div class="ani">🧑‍🍳</div><div class="balao" id="lojista">${preco} euros!</div></div></div>
      <div class="mesa" id="mesa"></div>
      <div class="linha"><div class="carteira" id="cart"></div><div class="contador" id="tot">0 €</div><button class="btn-grande" id="pagar">Pagar 💳</button></div>`;
    dizer(`Paga ${preco} euros`, `Queres comprar ${p[1]}? Custa ${preco} euros. Põe as moedas na mesa.` + (est.moedas.includes(2) ? ' Cada moeda grande dourada vale 2 euros.' : ''));
    const mesa = $('#mesa'), cart = $('#cart'), tot = $('#tot');
    const soma = () => { let s = 0; mesa.querySelectorAll('.moeda').forEach(m => s += +m.dataset.v); tot.textContent = s + ' €'; return s; };
    moedas.forEach(v => {
      const m = document.createElement('button'); m.className = 'moeda m' + v; m.dataset.v = v; m.textContent = v + '€';
      m.onclick = () => {
        if (bloqueado) return;
        if (m.parentNode === cart) mesa.appendChild(m); else cart.appendChild(m);
        L.som.moeda(); const s = soma(); L.falar(s + (s === 1 ? ' euro' : ' euros'));
      };
      cart.appendChild(m);
    });
    $('#pagar').onclick = () => {
      if (bloqueado) return;
      const s = soma();
      if (s === preco) { $('#lojista').textContent = 'Obrigado! 😊'; L.som.moeda(); acertou(); }
      else if (s < preco) { errou(mesa); setTimeout(() => L.falar('Ainda falta dinheiro. Põe mais moedas.'), 900); }
      else { errou(mesa); setTimeout(() => L.falar('Ainda não. É dinheiro a mais, tira uma moeda.'), 900); }
    };
  }

  /* ---------- Arranque ---------- */
  $('#btnJogadores').onclick = painelJogadores;
  mostrarJogadores();
  $('#btnVoz').textContent = L.vozLigada ? '🔊' : '🔇';
  $('#btnVoz').onclick = () => { L.vozLigada = !L.vozLigada; localStorage.setItem('laura_voz', L.vozLigada ? '1' : '0'); $('#btnVoz').textContent = L.vozLigada ? '🔊' : '🔇'; if (L.vozLigada) L.falar('Voz ligada'); };
  window.addEventListener('resize', () => { if ($('#mapa').classList.contains('ativo')) desenharMapa(); });
  L.cena('prado'); L.cena('jogo');
  $('#fim').insertAdjacentHTML('afterbegin', L.raios('#fff'));
  L.toqueInicial('A Aventura da Lili', L.lili(), 'linear-gradient(180deg,#8fd3ff,#7fd66b)', () => {
    abrirMapa();
    const feitas = estrelas.filter(e => e > 0).length;
    L.falar(feitas === 0 ? 'Olá! Eu sou a Lili, a lagartinha. Ajuda-me a atravessar o mundo mágico das letras e dos números! Toca na primeira bolinha.' : 'Olá outra vez! Vamos continuar a aventura?');
  });
})();
