/* Voa com o Pip: ecrãs, voos (rondas), passaporte e zona dos pais */
(function () {
  var B = window.B, A = window.Arte, T = window.T, $ = B.$, J, est, ronda;
  var PAL = {}, POR = {};
  [1, 2].forEach(function (n) { window.ILHAS[n].forEach(function (il) { il.nivel = n; il.ws = il.p.map(function (p) { var w = { id: n + '.' + il.id + '.' + p[0], en: p[0], pt: p[1], img: p[2], fen: p[3], fpt: p[4], ilha: il.id, il: il }; PAL[w.id] = w; return w; }); POR[n + il.id] = il; }); });
  var CORES = POR['1colours'].ws;

  /* ---------- Jogadores ---------- */
  var jogs = B.ler('jogadores', null) || [{ id: 'laura', nome: 'Laura', nivel: 1, balao: 6 }, { id: 'simao', nome: 'Simão', nivel: 2, balao: 5 }];
  function gJ() { B.guardar('jogadores', jogs); }
  function carrega(j) { J = j; est = B.ler('p_' + j.id, null) || { milhas: 0, forca: {}, rever: [], carimbos: {}, dias: [], tipos: {}, dlg: 0 }; }
  function grava() { B.guardar('p_' + J.id, est); }
  function ecra(id) { B.calar(); Array.prototype.forEach.call(document.querySelectorAll('.ecra'), function (e) { e.classList.toggle('ativo', e.id === id); }); window.scrollTo(0, 0); }

  function inicio() {
    var l = $('#lista-jog'); l.innerHTML = '';
    jogs.forEach(function (j) { B.botao('jog', '<div class="flutua">' + A.balao(j.balao) + '</div><b></b><small>' + (j.nivel === 1 ? '👂 Ouvir e tocar' : '📖 Ler e escrever') + '</small>', function () { B.som.voo(); entra(j); }, l).querySelector('b').textContent = j.nome; });
    ecra('inicio');
  }
  function entra(j) { carrega(j); menu(); B.dizer([['en', 'Hello, ' + j.nome + '! Where do we fly today?']]); }

  /* ---------- Mapa das ilhas ---------- */
  function visto(w) { return est.forca[w.id] != null; }
  function menu() {
    $('#quem').textContent = J.nome; $('#milhas').innerHTML = '✈️ ' + est.milhas; ecra('mapa');
    var m = $('#ilhas'), ils = window.ILHAS[J.nivel], prox = ils.filter(function (i) { return !est.carimbos[J.nivel + i.id]; })[0] || ils.slice().sort(function (a, b) { return est.carimbos[J.nivel + a.id] - est.carimbos[J.nivel + b.id]; })[0];
    m.innerHTML = '<svg id="rota"></svg>';
    var rp = $('#rapidos'); rp.innerHTML = '';
    if (est.rever.length) B.botao('rap rev', '<img src="img/1f9f3.png" alt=""><b>Treinar outra vez</b><i>' + est.rever.length + '</i>', function () { voa({ rever: 1 }); }, rp);
    (J.nivel === 1 ? [['baloes', '1f388', 'Balões', 4], ['pintar', '1f3a8', 'Pintar', 3], ['pares', '1f0cf', 'Pares', 3], ['dar', '1f34e', 'O Pip pede', 6]] : [['penalti', '26bd', 'Penáltis', 5], ['caminho', '1f5fa-fe0f', 'Caminhos', 5], ['conversa', '1f44b', 'Conversas', 5], ['pares', '1f0cf', 'Pares', 3]]).forEach(function (r) {
      B.botao('rap', '<img src="img/' + r[1] + '.png" alt=""><b>' + r[2] + '</b>', function () { voa({ livre: r[0], n: r[3] }); }, rp);
    });
    ils.forEach(function (il, i) {
      var n = est.carimbos[J.nivel + il.id] || 0, v = il.ws.filter(visto).length;
      var b = B.botao('ilha-b' + (i % 2 ? ' baixo' : ''), (il === prox ? '<div class="aqui">' + A.balao(J.balao) + '</div>' : '') + '<div class="flutua" style="animation-delay:-' + i * .7 + 's">' + A.ilha(il.cor, [il.ws[0].img, il.ws[1].img, il.ws[2].img], n > 0) + '</div><span class="placa-il" style="background:' + A.tom(il.cor, -.28) + '"><b>' + il.en + '</b><small>' + il.pt + '</small><em><u style="width:' + v / il.ws.length * 100 + '%"></u></em></span>', function () { B.som.voo(); voa({ il: il }); }, m);
      if (il === prox) b.id = 'prox';
    });
    rota();
  }
  function rota() {
    var m = $('#ilhas'), s = $('#rota'); if (!s || !m.offsetWidth) return; s.setAttribute('width', m.offsetWidth); s.setAttribute('height', m.offsetHeight);
    var d = '', p = null; Array.prototype.forEach.call(m.querySelectorAll('.ilha-b'), function (b) { var x = b.offsetLeft + b.offsetWidth / 2, y = b.offsetTop + b.offsetHeight * .4; d += p ? 'Q' + (p[0] + x) / 2 + ' ' + (Math.min(p[1], y) - 26) + ' ' + x + ' ' + y : 'M' + x + ' ' + y; p = [x, y]; });
    s.innerHTML = '<path d="' + d + '" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="2 15" stroke-linecap="round" opacity=".9"/>';
  }
  B.aoMedir = function () { if ($('#mapa').classList.contains('ativo')) rota(); };

  /* ---------- Um voo ---------- */
  function forca(w) { return est.forca[w.id] || 0; }
  function voa(o) {
    var ws, pl = [], i; ronda = { o: o, i: 0, erros: 0, retomou: 0, treinadas: [], hist: [] };
    if (o.il) {
      ws = B.baralhar(o.il.ws).sort(function (a, b) { return (visto(a) ? forca(a) + 1 : 0) - (visto(b) ? forca(b) + 1 : 0); });
      if (!o.il.ws.some(visto)) ws = o.il.ws.slice(); ws = ws.slice(0, 4); ronda.ws = ws;
      ws.forEach(function (w) { if (forca(w) < 3) pl.push({ t: 'aprende', w: w }); });
      var esp = { colours: 'pintar', numbers: 'quantos', body: 'corpo' }[o.il.id], q = J.nivel === 1
        ? ['ouvir', 'ouvir', esp || 'simnao', 'baloes', o.il.dar ? 'dar' : 'ouvir', 'pares', esp || (o.il.dar ? 'dar' : 'simnao'), 'ouvir']
        : ['escolhe', 'fraseOuvida', 'letras', 'penalti', o.il.id === 'town' || o.il.id === 'travel' ? 'caminho' : 'lacuna', 'pares', 'frase', 'conversa'];
      q.forEach(function (t, k) { pl.push({ t: t === 'letras' && o.il.id === 'time' ? 'lacuna' : t, w: ws[k % ws.length] }); });
    } else if (o.rever) {
      ws = B.baralhar(est.rever.map(function (id) { return PAL[id]; }).filter(Boolean)).slice(0, 8); ronda.ws = ws;
      ws.forEach(function (w, k) { pl.push({ t: w.il.nivel === 1 ? ['ouvir', 'simnao', 'baloes'][k % 3] : ['escolhe', 'lacuna', 'fraseOuvida'][k % 3], w: w }); });
    } else {
      var todas = []; window.ILHAS[J.nivel].forEach(function (il) { todas = todas.concat(il.ws); });
      var con = todas.filter(visto); if (con.length < 8) con = todas.slice(0, 8).concat(window.ILHAS[J.nivel][2].ws);
      if (o.livre === 'dar') { con = con.filter(function (w) { return w.il.dar; }); if (con.length < 6) con = POR['1food'].ws; }
      if (o.livre === 'pintar') con = CORES;
      con = B.baralhar(con); ronda.ws = con.slice(0, 4);
      for (i = 0; i < o.n; i++) pl.push({ t: o.livre, w: con[i % con.length], g: B.baralhar(con).slice(0, 4) });
    }
    ronda.pl = pl; var h = ''; pl.forEach(function () { h += '<i></i>'; }); $('#pontos').innerHTML = h + '<div id="mini">' + A.balao(J.balao) + '</div>';
    ecra('voo'); passo();
  }
  function distratores(w, n, nivel) { return B.baralhar(w.il.ws.filter(function (x) { return x !== w; })).slice(0, n); }
  function passo() {
    var r = ronda, p = r.pl[r.i], pal = $('#palco'); if (!p) return fim(); var meu = r;
    pal.innerHTML = ''; pal.className = 't-' + p.t; $('#voo').classList.toggle('lendo', false);
    Array.prototype.forEach.call($('#pontos').querySelectorAll('i'), function (e, k) { e.className = k < r.i ? 'f' : ''; }); $('#mini').style.left = r.i / r.pl.length * 100 + '%';
    if (p.t === 'aprende') return aprende(p.w, meu);
    var il = p.w.il, dl = il.d || [];
    var c = { w: p.w, palco: pal, nivel: p.w.il.nivel, n: r.i, forca: forca(p.w), erros: 0, fim: false, balao: J.balao, cores: CORES, grupo: p.g || (r.ws.length >= 4 ? r.ws : il.ws),
      outras: function (n) { return distratores(p.w, n); },
      instr: function (en, pt) { $('#instr-en').innerHTML = en; $('#instr-pt').innerHTML = pt; c.pt = pt.replace(/<[^>]+>/g, ''); },
      fala: function (partes) { c.partes = partes; var a = []; if (!est.tipos[p.t] || est.tipos[p.t] < 2) { a.push(['pt', c.pt]); est.tipos[p.t] = (est.tipos[p.t] || 0) + 1; grava(); } B.dizer(a.concat(partes)); },
      certo: function (el, diz) { if (c.fim) return; c.fim = true; certo(c, el, diz, meu); },
      erro: function (el, tocada, diz) { erro(c, el, tocada, diz); }
    };
    if (p.t === 'conversa') { if (r.o.livre || !dl.length) { dl = []; window.ILHAS[2].forEach(function (i) { dl = dl.concat(i.d); }); } c.dialogo = dl[est.dlg++ % dl.length]; }
    r.c = c; T[p.t === 'simnao' && /^(yes|no)$/.test(p.w.en) ? 'ouvir' : p.t](c); B.anima(pal, 'entra'); pipDiz('feliz');
  }
  function pipDiz(h) { $('#pip-mini').innerHTML = A.pip(h, { busto: 1 }); }
  function aprende(w, meu) {
    var pal = $('#palco'), a = [['en', w.en], ['pt', w.pt], ['en', w.en, .6]]; ronda.c = { partes: a, pt: 'Ouve e repete em voz alta.' };
    $('#instr-en').innerHTML = 'New word!'; $('#instr-pt').textContent = 'Ouve e repete em voz alta.'; pipDiz('fala');
    var z = B.el('aprende', '<div class="ap-fig">' + A.img(w.img) + '</div><div class="ap-txt"><div class="ap-en"></div><div class="ap-pt"></div><div class="ap-bts"></div><div class="ap-fr"></div></div>', pal);
    z.querySelector('.ap-en').textContent = w.en; if (w.en.length > 9) z.querySelector('.ap-en').className += ' longa'; z.querySelector('.ap-pt').textContent = w.pt;
    z.querySelector('.ap-fr').innerHTML = '<b>' + w.fen + '</b><small>' + w.fpt + '</small>'; z.querySelector('.ap-fr').addEventListener('click', function () { B.dizer([['en', w.fen], ['pt', w.fpt], ['en', w.fen, .65]]); });
    var bs = z.querySelector('.ap-bts');
    B.botao('bt azul', '🔊 Ouvir', function () { B.dizer([['en', w.en]]); }, bs); B.botao('bt verde', '🐢 Devagar', function () { B.dizer([['en', w.en, .4]]); }, bs);
    var pronto = false, ok = B.botao('bt laranja', '🗣️ Já disse!', function () { if (pronto) return; pronto = true; if (!visto(w)) est.forca[w.id] = 0; grava(); B.som.certo(); pipDiz('uau'); B.dizer([['en', 'I can hear you! ' + w.fen]], null); setTimeout(function () { if (ronda === meu && $('#voo').classList.contains('ativo')) { ronda.i++; passo(); } }, 1500 + w.fen.length * 75); }, bs);
    B.dizer(a); B.anima(pal, 'entra');
  }
  function balaoTxt(t, tipo) { var e = $('#recado'); e.className = 'ver ' + tipo; e.innerHTML = '<b>' + t[0] + '</b><small>' + t[1] + '</small>'; clearTimeout(e.t); e.t = setTimeout(function () { e.className = ''; }, tipo === 'ainda' ? 2300 : 1900); }
  function certo(c, el, diz, meu) {
    var t = B.um(c.erros ? B.PERSISTE : B.ESFORCO); if (el) el.classList.add('boa'); B.som.certo(); B.confetis(c.erros ? 90 : 60); pipDiz('uau'); balaoTxt(t, 'bem');
    est.milhas += c.erros ? 3 : 2; if (c.erros) ronda.retomou++;
    if (!c.semPalavra) {
      var id = c.w.id; est.forca[id] = Math.max(0, Math.min(5, forca(c.w) + (c.erros ? 0 : 1))); var k = est.rever.indexOf(id);
      if (c.erros && k < 0) est.rever.push(id); else if (!c.erros && k >= 0) est.rever.splice(k, 1);
      if (ronda.treinadas.indexOf(c.w) < 0) ronda.treinadas.push(c.w);
    }
    grava(); $('#milhas').innerHTML = '✈️ ' + est.milhas;
    var seguiu = false; function seg() { if (seguiu || ronda !== meu || !$('#voo').classList.contains('ativo')) return; seguiu = true; ronda.i++; passo(); }
    var min = Date.now() + 1700; B.dizer((diz || (c.semPalavra ? [] : [['en', c.w.en]])).concat([['en', t[0]]]), function () { setTimeout(seg, Math.max(100, min - Date.now())); });
    setTimeout(seg, 8000);
  }
  function erro(c, el, tocada, diz) {
    c.erros++; ronda.erros++; B.som.ainda(); if (el) B.anima(el, 'abana'); pipDiz('pensa'); var t = B.um(B.AINDA); balaoTxt(t, 'ainda');
    var f = [['en', 'Not yet.']]; if (tocada) f.push(['en', 'That is ' + tocada.en + '.']);
    B.dizer(f.concat(diz || (c.w && c.partes ? [c.partes[c.partes.length - 1]] : [])));
    if (c.erros >= 2 && c.pista) c.pista();
  }

  /* ---------- Fim do voo ---------- */
  function hoje() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function desbloq(m) { return Math.min(A.BALOES.length, 3 + Math.floor(m / 60)); }
  function livre(i, m) { return i < desbloq(m) || i === J.balao; }
  function fim() {
    var r = ronda, il = r.o.il, h; est.milhas += 5; if (est.dias.indexOf(hoje()) < 0) est.dias.push(hoje());
    if (il) est.carimbos[J.nivel + il.id] = (est.carimbos[J.nivel + il.id] || 0) + 1;
    var nb = est.baloesVistos || 3, ag = desbloq(est.milhas); est.baloesVistos = Math.max(nb, ag); grava();
    var t = r.retomou ? ['You kept trying!', 'Tentaste outra vez ' + (r.retomou === 1 ? 'num desafio' : 'em ' + r.retomou + ' desafios') + ' e continuaste a voar.'] : ['What a lot of practice!', 'Treinaste com atenção do princípio ao fim.'];
    h = '<div class="fim-pip">' + A.pip('ola') + '</div><div class="fim-cx"><h2>' + t[0] + '</h2><p>' + t[1] + '</p>';
    if (il) h += '<div class="carimbo" style="color:' + A.tom(il.cor, -.3) + '"><span>PIP AIR</span><b>' + il.en + '</b><span>★ ' + il.pt + ' ★</span></div>';
    var ws = r.treinadas.slice(0, 6); if (ws.length) h += '<div class="fim-pal">' + ws.map(function (w, k) { return '<button data-k="' + k + '">' + A.img(w.img) + '<b>' + w.en + '</b></button>'; }).join('') + '</div>';
    h += ag > nb ? '<div class="novo-bal">' + A.balao(ag - 1, true) + '<span>Tens um balão novo: <b>' + A.BALOES[ag - 1].n + '</b>!</span></div>' : '<p class="mil">✈️ ' + est.milhas + ' milhas de treino' + (ag < A.BALOES.length ? (est.milhas % 60 === 59 ? '. Falta ' : '. Faltam ') + (60 - est.milhas % 60) + ' para um balão novo.' : '.') + '</p>';
    $('#fim-dentro').innerHTML = h + '<div class="fim-bts"></div></div>'; var b = $('.fim-bts');
    if (ag > nb) B.botao('bt verde', '🎈 Usar este balão', function (x) { J.balao = ag - 1; gJ(); B.som.festa(); x.textContent = '✓ Já está!'; }, b);
    B.botao('bt laranja', '🔁 Voar outra vez', function () { voa(r.o.rever && !est.rever.length ? { il: window.ILHAS[J.nivel][0] } : r.o); }, b); B.botao('bt azul', '🗺️ Ilhas', menu, b);
    Array.prototype.forEach.call(document.querySelectorAll('.fim-pal button'), function (x) { x.addEventListener('click', function () { B.dizer([['en', ws[x.getAttribute('data-k')].en]]); }); });
    ecra('fim'); B.som.festa(); setTimeout(function () { B.som.carimbo(); }, 700); B.confetis(140); B.dizer([['en', t[0] + ' See you on the next flight!']]);
  }

  /* ---------- Passaporte: carimbos, balões, palavras ---------- */
  function passaporte() {
    var p = $('#pass-dentro'), ils = window.ILHAS[J.nivel], tot = 0; ils.forEach(function (i) { tot += i.ws.filter(visto).length; });
    p.innerHTML = '<div class="pass-topo"><div class="pp">' + A.pip('feliz', { busto: 1 }) + '</div><div><h2></h2><p>✈️ ' + est.milhas + ' milhas de treino<br>📅 ' + est.dias.length + (est.dias.length === 1 ? ' dia' : ' dias') + ' a voar<br>💬 ' + tot + ' palavras conhecidas</p></div></div><h3>Os meus balões</h3><div class="bals"></div><h3>As minhas palavras <small>(toca para ouvir)</small></h3><div class="pals"></div>';
    p.querySelector('h2').textContent = 'Passaporte · ' + J.nome;
    var bs = p.querySelector('.bals'); A.BALOES.forEach(function (b, i) { var ok = livre(i, est.milhas); B.botao('bal' + (ok ? '' : ' tranca') + (J.balao === i ? ' sel' : ''), A.balao(i, true) + '<small>' + (ok ? b.n : '✈️ ' + (i - 2) * 60) + '</small>', function () { if (!ok) { B.dizer([['pt', 'Este balão abre com mais treino.']]); return; } J.balao = i; gJ(); B.som.pop(); Array.prototype.forEach.call(bs.children, function (x, k) { x.classList.toggle('sel', k === i); }); }, bs); });
    var pl = p.querySelector('.pals'); ils.forEach(function (il) { var n = est.carimbos[J.nivel + il.id] || 0, g = B.el('grupo', '<div class="gt" style="background:' + il.cor + '"><b>' + il.en + '</b> ' + (n ? '<span>' + (n > 5 ? '★ × ' + n : '★★★★★'.slice(0, n)) + '</span>' : '') + '</div>', pl); il.ws.forEach(function (w) { B.botao('pw' + (visto(w) ? '' : ' nova'), A.img(w.img) + '<b>' + w.en + '</b><small>' + w.pt + '</small><em><u style="width:' + forca(w) * 20 + '%"></u></em>', function () { B.dizer([['en', w.en], ['en', w.fen]]); }, g); }); });
    ecra('passaporte');
  }

  /* ---------- Pais ---------- */
  function pais() {
    var p = $('#pais-dentro'); p.innerHTML = '<h2>Para os pais</h2><p>O nível 1 é só ouvir e tocar, sem precisar de ler. O nível 2 pede para ler, escrever palavras, construir frases e conversar. Quando sentirem que é a altura, mudem aqui.</p>';
    jogs.forEach(function (j) {
      var l = B.el('pj', '<input maxlength="14" aria-label="Nome"><div class="nv"></div>', p), i = l.querySelector('input'), nv = l.querySelector('.nv'); i.value = j.nome; i.addEventListener('change', function () { j.nome = i.value.trim() || j.nome; gJ(); });
      [1, 2].forEach(function (n) { B.botao('nvb' + (j.nivel === n ? ' sel' : ''), n === 1 ? '1 · Ouvir e tocar' : '2 · Ler e escrever', function () { j.nivel = n; gJ(); pais(); }, nv); });
      if (j.id !== 'laura' && j.id !== 'simao') B.botao('nvb tira', '✕', function (b) { if (b.t) { jogs.splice(jogs.indexOf(j), 1); gJ(); pais(); } else { b.t = 1; b.textContent = 'Tirar?'; } }, nv);
    });
    if (jogs.length < 5) B.botao('bt verde', '➕ Outro jogador', function () { jogs.push({ id: 'j' + Date.now(), nome: 'Jogador', nivel: 1, balao: jogs.length % 3 }); gJ(); pais(); }, p);
    B.el('voz-info', '<h3>Voz</h3><p>' + (B.semVozEN ? '⚠️ Este aparelho não tem uma voz inglesa instalada. No iPad: Definições › Acessibilidade › Conteúdo falado › Vozes › Inglês.' : 'O jogo usa a voz inglesa do aparelho' + (B.nomeVoz() ? ': ' + B.nomeVoz() : '') + '. Se não se ouvir, vejam o volume e o modo silencioso.') + '</p>', p);
    B.botao('bt azul', '🔊 Experimentar a voz', function () { B.dizer([['en', 'Hello! I am Pip. Let\'s fly!']]); }, p);
    B.el('voz-info', '<p class="lic">Tudo fica guardado só neste aparelho. O Pip, os balões e os cenários são desenhos originais. Ilustrações das palavras: Fluent Emoji, da Microsoft (licença MIT).</p>', p); ecra('pais');
  }

  /* ---------- Ligações ---------- */
  function liga(id, fn) { $(id).addEventListener('click', function () { B.som.toque(); fn(); }); }
  liga('#sair-mapa', inicio); liga('#sair-voo', function () { ronda = null; menu(); }); liga('#ver-pass', passaporte); liga('#sair-pass', menu); liga('#sair-pais', inicio);
  liga('#ouvir', function () { if (ronda && ronda.c && ronda.c.partes) B.dizer(ronda.c.partes); });
  liga('#ajuda', function () { if (ronda && ronda.c) B.dizer([['pt', ronda.c.pt]].concat(ronda.c.partes || [])); });
  liga('#pip-mini', function () { if (ronda && ronda.c && ronda.c.partes) B.dizer(ronda.c.partes); });
  (function () { var b = $('#abre-pais'), t; function a(e) { b.classList.add('press'); clearTimeout(t); t = setTimeout(function () { b.classList.remove('press'); pais(); }, 1300); } function s() { b.classList.remove('press'); clearTimeout(t); } b.addEventListener('touchstart', a, { passive: true }); b.addEventListener('mousedown', a); ['touchend', 'touchcancel', 'mouseup', 'mouseleave'].forEach(function (e) { b.addEventListener(e, s); }); b.addEventListener('contextmenu', function (e) { e.preventDefault(); }); })();
  $('#ceu').innerHTML = A.ceu(); $('#logo-pip').innerHTML = A.pip('ola');
  B.medir(); inicio();
  var q = (location.search.match(/jogador=([a-z0-9]+)/) || [])[1]; if (q) jogs.forEach(function (j) { if (j.id === q) { carrega(j); menu(); } });
  window.PIP = { voa: voa, entra: entra, PAL: PAL, POR: POR, est: function () { return est; }, ronda: function () { return ronda; }, jogs: jogs };
})();
