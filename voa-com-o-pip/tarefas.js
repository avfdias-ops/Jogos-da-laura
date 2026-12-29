/* Voa com o Pip: os tipos de desafio. Cada um recebe c = {w: palavra, outras(n): distratores, palco, instr(), fala(), certo(), erro(), forca} */
(function () {
  var T = (window.T = {}), B = window.B, A = window.Arte;
  // tocar logo ao encostar o dedo (para coisas que se mexem)
  function toca(el, fn) { var t = 0; function f(e) { e.preventDefault(); if (Date.now() - t < 350) return; t = Date.now(); fn(e); } el.addEventListener('touchstart', f, { passive: false }); el.addEventListener('mousedown', f); }
  function cartao(w, cls, extra) { return '<div class="cart-fig">' + A.img(w.img) + '</div>' + (extra || ''); }
  function grelha(c, ops, html, aoTocar, cls) {
    var g = B.el('grelha n' + ops.length + ' ' + (cls || ''), '', c.palco);
    ops.forEach(function (w, i) { var b = B.botao('cartao', html(w), function (bt) { if (c.fim || bt.classList.contains('fora')) return; aoTocar(w, bt); }, g); b.style.animationDelay = i * .07 + 's'; b.w = w; });
    // estratégia: depois de 2 tentativas, sai uma opção errada
    c.pista = function () { var e = Array.prototype.filter.call(g.children, function (b) { return b.w !== c.w && !b.classList.contains('fora'); }); if (e.length > 1) e[0].classList.add('fora'); };
    return g;
  }
  function maiusc(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  /* ---- Ouvir e tocar no desenho ---- */
  T.ouvir = function (c) {
    var w = c.w; c.instr(maiusc(w.en), 'Ouve e toca no desenho certo.');
    c.fala([['en', w.en], ['en', w.en, .6]]);
    grelha(c, B.baralhar([w].concat(c.outras(c.forca < 2 ? 2 : 3))), function (o) { return cartao(o); }, function (o, b) { o === w ? c.certo(b) : c.erro(b, o); });
  };
  /* ---- Ouvir a frase e tocar no desenho ---- */
  T.fraseOuvida = function (c) {
    var w = c.w; c.instr('Listen to the sentence', 'Ouve a frase. De que desenho fala?');
    c.fala([['en', w.fen], ['en', w.fen, .6]]);
    grelha(c, B.baralhar([w].concat(c.outras(3))), function (o) { return cartao(o); }, function (o, b) { if (o === w) { c.instr(w.fen, w.fpt); c.certo(b); } else c.erro(b, o); });
  };
  /* ---- Sim ou não ---- */
  T.simnao = function (c) {
    var w = c.w, sim = Math.random() < .5, dito = sim ? w : c.outras(1)[0];
    c.instr(maiusc(dito.en) + '?', 'O Pip disse bem? Sim ou não?');
    c.fala([['en', dito.en + '?'], ['en', 'Yes, or no?']]);
    var g = B.el('simnao', '<div class="cartao grande">' + cartao(w) + '</div>', c.palco), l = B.el('sn-botoes', '', g);
    [[1, 'Yes', '1f44d', 'sim'], [0, 'No', '1f44e', 'não']].forEach(function (o) {
      B.botao('sn ' + (o[0] ? 's' : 'n'), '<img src="img/' + o[2] + '.png" alt=""><b>' + o[1] + '</b>', function (b) {
        if (c.fim) return;
        if (!!o[0] === sim) c.certo(b); else c.erro(b, null, [['en', w.en]]);
      }, l);
    });
  };
  /* ---- Rebentar balões ---- */
  T.baloes = function (c) {
    var w = c.w, falta = 3, ceu = B.el('ceu-baloes', '', c.palco), ops = [w].concat(c.outras(3)), bs = [], cores = ['#ff5a5f', '#4d8dff', '#35b24a', '#ff9d3f', '#c77dff', '#ff7fbf'], ant = 0;
    c.instr('Pop: ' + w.en + '! <span class="conta">0/3</span>', 'Rebenta 3 balões com este desenho.');
    c.fala([['en', 'Pop the balloons! ' + maiusc(w.en) + '!'], ['en', w.en, .6]]);
    function novo(i, primeira) {
      var alvos = bs.filter(function (b) { return b && b.w === w; }).length, o = alvos < 2 ? w : B.um(ops), b = bs[i] || { el: B.el('balb', '', ceu) };
      b.w = o; b.x = (i + .5) / 6 * 100 + (Math.random() - .5) * 5; b.y = primeira ? 30 + (i * 37 % 70) : 118 + Math.random() * 30; b.v = 9 + Math.random() * 5; b.f = Math.random() * 6; b.fora = false;
      b.el.className = 'balb'; b.el.innerHTML = '<svg viewBox="0 0 100 150"><path d="M50 116q-10 14 0 32" stroke="#fff" stroke-width="2.5" fill="none"/><path d="M50 4c26 0 44 20 44 48c0 30-24 54-44 64C30 106 6 82 6 52C6 24 24 4 50 4z" fill="' + cores[(i + (c.n || 0)) % 6] + '"/><path d="M42 116h16l-3-7h-10z" fill="' + cores[(i + (c.n || 0)) % 6] + '"/><ellipse cx="50" cy="54" rx="33" ry="34" fill="#fff" opacity=".9"/><path d="M20 34q6-16 20-20" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".8"/></svg><div class="bf">' + A.img(o.img) + '</div>';
      bs[i] = b;
    }
    for (var i = 0; i < 6; i++) { novo(i, true); (function (k) { toca(bs[k].el, function (e) {
      var b = bs[k]; if (c.fim || b.fora) return;
      if (b.w === w) { b.fora = true; B.som.pop(); b.el.classList.add('puf'); var r = b.el.getBoundingClientRect(); B.confetis(14, r.left + r.width / 2, r.top + r.height / 3); falta--; var ct = document.querySelector('.conta'); if (ct) ct.textContent = (3 - falta) + '/3'; if (!falta) c.certo(); else { B.dizer([['en', w.en]]); setTimeout(function () { if (!c.fim) novo(k); }, 500); } }
      else c.erro(b.el, b.w);
    }); })(i); }
    function passo(t) {
      if (!ceu.parentNode) return; var d = ant ? Math.min(.05, (t - ant) / 1000) : 0; ant = t; var W = ceu.clientWidth, H = ceu.clientHeight;
      bs.forEach(function (b, i) { b.y -= b.v * d; if (b.y < -28 && !b.fora && !c.fim) novo(i); b.el.style.transform = 'translate(' + (b.x / 100 * W + Math.sin(t / 900 + b.f) * W * .012) + 'px,' + b.y / 100 * H + 'px)'; });
      requestAnimationFrame(passo);
    } requestAnimationFrame(passo);
  };
  /* ---- Dar ao Pip (arrastar) ---- */
  T.dar = function (c) {
    var w = c.w, food = w.ilha === 'food';
    c.instr('Can I have the ' + w.en + ', please?', 'Arrasta para o Pip o que ele pediu.');
    c.fala([['en', 'Can I have the ' + w.en + ', please?'], ['en', w.en, .6]]);
    var z = B.el('dar', '<div class="dar-pip">' + A.pip('fala') + '</div>', c.palco), l = B.el('dar-itens', '', z), pip = z.firstChild;
    B.baralhar([w].concat(c.outras(c.forca < 2 ? 2 : 3))).forEach(function (o) {
      var d = B.el('item', A.img(o.img), l); d.w = o;
      B.arrastar(d, { pode: function () { return !c.fim; }, pega: function () { B.som.toque(); }, larga: function (x, y, mexeu) {
        var r = pip.getBoundingClientRect(), dentro = !mexeu || (x > r.left - 20 && x < r.right + 20 && y > r.top && y < r.bottom + 20);
        if (!dentro) { d.volta(); return; }
        if (o === w) { var q = d.getBoundingClientRect(), b = d.style.transform.match(/translate\(([-\d.]+)px, ?([-\d.]+)px/) || [0, 0, 0]; d.style.transition = 'transform .4s,opacity .4s .25s'; d.style.transform = 'translate(' + (+b[1] + r.left + r.width / 2 - q.left - q.width / 2) + 'px,' + (+b[2] + r.top + r.height * .45 - q.top - q.height / 2) + 'px) scale(.4)'; d.style.opacity = 0; pip.innerHTML = A.pip('uau'); B.anima(pip, 'salta'); c.certo(null, [['en', food ? 'Yummy! Thank you!' : 'Thank you!']]); }
        else { d.volta(); c.erro(d, o); }
      } });
    });
  };
  /* ---- Tocar no corpo do Pip ---- */
  T.corpo = function (c) {
    var w = c.w, z = B.el('corpo', A.pip('feliz'), c.palco); c.instr('Touch Pip\'s ' + w.en + '!', 'Toca nessa parte do corpo do Pip.');
    c.fala([['en', 'Touch my ' + w.en + '!'], ['en', w.en, .6]]);
    z.addEventListener('click', function (e) {
      if (c.fim) return; var p = e.target.closest && e.target.closest('[data-parte]'); if (!p) return; var n = p.getAttribute('data-parte');
      if (n === w.en) { c.certo(z); } else c.erro(z, null, [['en', 'That is my ' + n + '. Touch my ' + w.en + '!']]);
    });
    c.pista = function () { Array.prototype.forEach.call(z.querySelectorAll('[data-parte="' + w.en + '"]'), function (e) { e.classList.add('brilha'); }); };
  };
  /* ---- Quantos são? ---- */
  T.quantos = function (c) {
    var w = c.w, n = +w.img.split(':')[1], a = B.um(['1f986', '1f41f', '1f407', '1f426', '1f34e', '2b50', '1f388']), h = '';
    for (var i = 0; i < n; i++) h += '<img alt="" src="img/' + a + '.png" style="animation-delay:' + i * .12 + 's">';
    c.instr('How many?', 'Conta em inglês e toca no número.'); c.fala([['en', 'How many? Let\'s count!']]);
    B.el('quantos', h, c.palco);
    grelha(c, B.baralhar([w].concat(c.outras(3))), function (o) { return cartao(o); }, function (o, b) { o === w ? c.certo(b) : c.erro(b, o, [['en', 'That is ' + o.en + '. Count again!']]); }, 'baixa');
  };
  /* ---- Pintar ---- */
  T.pintar = function (c) {
    var ds = B.baralhar(A.PINTAR).slice(0, 3), cores = c.cores, alvo = [], k = 0, cor = null, z = B.el('pintar', '', c.palco), tela = B.el('telas', '', z), pal = B.el('paleta', '', z), ops = B.baralhar([c.w].concat(B.baralhar(cores.filter(function (x) { return x !== c.w; })).slice(0, 5)));
    alvo = B.baralhar(ops).slice(0, 3); if (alvo.indexOf(c.w) < 0) alvo[0] = c.w;
    ds.forEach(function (d, i) { B.botao('tela', '<svg viewBox="0 0 200 200">' + d.s + '</svg>', function (b) { pinta(i, b); }, tela); });
    ops.forEach(function (o) { B.botao('lata', '<i style="background:' + o.img.slice(4) + '"></i>', function (b) { if (c.fim) return; cor = o; Array.prototype.forEach.call(pal.children, function (x) { x.classList.toggle('sel', x === b); }); B.som.toque(); B.dizer([['en', o.en]]); }, pal); });
    function pede(calado) { var t = 'Paint the ' + ds[k].en + ' ' + alvo[k].en + '!'; c.instr(t, 'Escolhe a cor e pinta ' + ds[k].pt + '.'); c.fala([['en', t], ['en', alvo[k].en + ' ' + ds[k].en, .65]], calado); }
    function pinta(i, b) {
      if (c.fim || b.classList.contains('feito')) return;
      if (!cor) { B.dizer([['pt', 'Escolhe primeiro uma cor.']]); B.anima(pal, 'abana'); return; }
      if (i !== k) return c.erro(b, null, [['en', 'That is the ' + ds[i].en + '. Find the ' + ds[k].en + '.']]);
      if (cor !== alvo[k]) return c.erro(b, cor);
      Array.prototype.forEach.call(b.querySelectorAll('.tinta'), function (t) { t.style.fill = cor.img.slice(4); }); b.classList.add('feito'); B.som.pop(); var r = b.getBoundingClientRect(); B.confetis(16, r.left + r.width / 2, r.top + r.height / 2);
      if (++k === 3) c.certo(); else setTimeout(pede, 700);
    }
    c.pista = function () { Array.prototype.forEach.call(pal.children, function (x, i) { if (ops[i] === alvo[k]) B.anima(x, 'abana'); }); if (tela.children[k]) B.anima(tela.children[k], 'abana'); };
    pede();
  };
  /* ---- Pares ---- */
  T.pares = function (c) {
    var ws = c.grupo.slice(0, c.nivel === 1 ? 3 : 4), cs = [], ab = [], pr = false, f = 0, g;
    ws.forEach(function (w) { cs.push([w, 0]); cs.push([w, 1]); }); cs = B.baralhar(cs);
    c.instr('Find the pairs!', c.nivel === 1 ? 'Vira duas cartas iguais e diz a palavra.' : 'Junta cada desenho à sua palavra.'); c.fala([['en', 'Find the pairs!']]);
    g = B.el('grelha pares n' + cs.length, '', c.palco); c.semPalavra = true;
    cs.forEach(function (o) {
      B.botao('carta', '<div class="ct"><div class="fr">' + A.balao(c.balao) + '</div><div class="vs">' + (o[1] && c.nivel === 2 ? '<b class="' + (o[0].en.length > 9 ? 'longa' : '') + '">' + o[0].en + '</b>' : A.img(o[0].img)) + '</div></div>', function (b) {
        if (pr || c.fim || b.classList.contains('vira')) return; b.classList.add('vira'); ab.push([b, o[0]]); B.som.toque(); B.dizer([['en', o[0].en]]);
        if (ab.length < 2) return; pr = true; var x = ab; ab = [];
        if (x[0][1] === x[1][1]) { setTimeout(function () { x.forEach(function (y) { y[0].classList.add('par'); }); B.som.certo(); pr = false; if (++f === ws.length) c.certo(); }, 500); }
        else setTimeout(function () { x.forEach(function (y) { y[0].classList.remove('vira'); }); pr = false; }, 1250);
      }, g);
    });
  };

  /* ================= Nível 2 ================= */
  T.escolhe = function (c) {
    var w = c.w; c.instr('What is it?', 'Escolhe a palavra em inglês.'); c.fala([['en', 'What is it?']]);
    B.el('fig-grande', A.img(w.img) + '<small>' + w.pt + '</small>', c.palco);
    grelha(c, B.baralhar([w].concat(c.outras(3))), function (o) { return '<b>' + o.en + '</b>'; }, function (o, b) { o === w ? c.certo(b) : c.erro(b, o); }, 'texto');
  };
  T.lacuna = function (c) {
    var w = c.w, re = new RegExp(w.en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), m = w.fen.match(re)[0];
    c.instr('Complete the sentence', w.fpt); c.fala([['en', w.fen.replace(re, '... hmm ...')]]);
    var f = B.el('frase-lac', '<span class="mini">' + A.img(w.img) + '</span><span>' + w.fen.replace(re, '<u>?</u>') + '</span>', c.palco);
    grelha(c, B.baralhar([w].concat(c.outras(3))), function (o) { return '<b>' + o.en + '</b>'; }, function (o, b) { if (o === w) { var u = f.querySelector('u'); u.textContent = m; u.className = 'ok'; c.certo(b, [['en', w.fen]]); } else c.erro(b, o); }, 'texto');
  };
  // peças para pôr por ordem (letras ou palavras)
  function ordenar(c, alvo, extras, cls) {
    var i = 0, errosAqui = 0, li = B.el('linha ' + cls, '', c.palco), pc = B.el('pecas ' + cls, '', c.palco), livres = [];
    alvo.forEach(function (a) { if (a === ' ' || a === '-') { B.el('espaco', a === '-' ? '-' : '', li); } else livres.push([a, B.el('casa', '', li)]); });
    li.classList.toggle('longa', livres.length > 8);
    function agora() { livres.forEach(function (l, k) { l[1].classList.toggle('agora', k === i); }); }
    B.baralhar(livres.map(function (l) { return l[0]; }).concat(extras)).forEach(function (t) {
      B.botao('peca', t, function (b) {
        if (c.fim || b.classList.contains('usada')) return;
        if (t === livres[i][0]) { b.classList.remove('dica'); b.classList.add('usada'); livres[i][1].textContent = t; livres[i][1].classList.add('cheia'); B.som.toque(); i++; errosAqui = 0; agora(); if (i === livres.length) c.certo(li, [['en', cls === 'pal' ? alvo.join(' ') : c.w.en]]); }
        else { errosAqui++; c.erro(b, null, cls === 'pal' ? [['en', alvo.join(' '), .65]] : [['en', c.w.en, .55]]); if (errosAqui > 1) { var d = Array.prototype.filter.call(pc.children, function (x) { return x.textContent === livres[i][0] && !x.classList.contains('usada'); })[0]; if (d) d.classList.add('dica'); } }
      }, pc);
    }); agora();
  }
  T.letras = function (c) {
    var w = c.w, al = w.en.split(''), ex = []; if (c.forca >= 2) while (ex.length < 2) { var l = B.um('abdefghiklmnoprstuwy'.split('')); if (al.indexOf(l) < 0 && ex.indexOf(l) < 0) ex.push(l); }
    c.instr('Spell the word', 'Ouve e escreve com as letras: ' + w.pt + '.'); c.fala([['en', w.en], ['en', w.en, .5]]);
    B.el('fig-grande media', A.img(w.img), c.palco); ordenar(c, al, ex, 'let');
  };
  T.frase = function (c) {
    var w = c.w; c.instr('Build the sentence', w.fpt); c.fala([['en', w.fen], ['en', w.fen, .6]]);
    B.el('fig-grande media', A.img(w.img), c.palco); ordenar(c, w.fen.split(' '), [], 'pal');
  };
  T.conversa = function (c) {
    var d = c.dialogo, ops; c.semPalavra = true; c.instr('Talk to Pip', 'O que respondes ao Pip?'); c.fala([['en', d[0]], ['en', d[0], .65]]);
    var z = B.el('conversa', '<div class="cv-pip">' + A.pip('ola', { busto: 1 }) + '</div><div class="fala-pip">' + d[0] + '<small>' + d[4] + '</small></div>', c.palco), l = B.el('respostas', '', c.palco);
    ops = B.baralhar(d.slice(1, 4)); ops.forEach(function (o) { B.botao('resposta', o, function (b) { if (c.fim || b.classList.contains('fora')) return; if (o === d[1]) { b.classList.add('boa'); c.certo(b, [['en', d[0]], ['en', o]]); } else c.erro(b, null, [['en', 'Hmm. ' + d[0], .7]]); }, l); });
    c.pista = function () { var e = Array.prototype.filter.call(l.children, function (b, i) { return ops[i] !== d[1] && !b.classList.contains('fora'); }); if (e.length > 1) e[0].classList.add('fora'); };
  };
  T.penalti = function (c) {
    var w = c.w, ops = B.baralhar([w].concat(c.outras(2))), pr = false;
    c.instr('Penalty! Shoot at the right word', 'Como se diz em inglês: <b>' + w.pt + '</b>?'); c.fala([['en', 'Penalty! Take your time.']]); B.som.apito();
    var z = B.el('penalti', A.estadio() + '<div class="gr">' + A.redes() + '</div><div class="bola"><img src="img/26bd.png" alt=""></div><div class="placa">' + A.img(w.img) + '</div><div class="golo-txt">GOAL!</div>', c.palco), gr = z.querySelector('.gr'), bo = z.querySelector('.bola'), xs = [27, 50, 73];
    ops.forEach(function (o, i) {
      var b = B.botao('alvo' + (o.en.length > 8 ? ' longa' : '') + (o.en.length > 12 ? ' xl' : ''), '<b>' + o.en + '</b>', function (bt) {
        if (pr || c.fim) return; pr = true; B.som.remate(); var ok = o === w, dx = (xs[i] - 50) / 100 * z.clientWidth, gx = ok ? xs[(i + (i === 1 ? 1 : i === 0 ? 2 : 1)) % 3] : xs[i];
        if (ok && i === 2) gx = xs[0];
        bo.style.transform = 'translate(' + dx + 'px,' + (-z.clientHeight * .43) + 'px) scale(.55) rotate(720deg)'; gr.style.transform = 'translateX(' + (gx - 50) / 100 * z.clientWidth + 'px) rotate(' + (gx - 50) * .8 + 'deg)';
        setTimeout(function () {
          if (ok) { bt.classList.add('boa'); z.classList.add('golo'); c.certo(bt, [['en', 'Goal!'], ['en', w.en]]); }
          else { c.erro(bt, o); setTimeout(function () { bo.style.transform = gr.style.transform = ''; pr = false; }, 900); }
        }, 560);
      }, z); b.style.left = xs[i] + '%'; b.w = o;
    });
    c.pista = function () {};
  };
  T.caminho = function (c) {
    var C = 6, L = 4, DIR = { right: [1, 0, 'para a direita'], left: [-1, 0, 'para a esquerda'], up: [0, -1, 'para cima'], down: [0, 1, 'para baixo'] }, x, y, passos, tx, ty, i, k, ocup = {}, z, bs = B.baralhar(['1f3eb', '1f3e5', '1f3e0', '1f3e6', '1f3f0', '1f3d6-fe0f', '1f3ea', '1f3df-fe0f', '1f333', '1f309']); c.semPalavra = true;
    do { x = B.aleat(0, C - 1); y = B.aleat(0, L - 1); tx = x; ty = y; passos = []; var h = Math.random() < .5; for (i = 0; i < 2; i++) { var ds = (i % 2 === 0) === h ? ['right', 'left'] : ['up', 'down'], d = B.um(ds), n = B.aleat(1, h === (i % 2 === 0) ? 3 : 2); passos.push([d, n]); tx += DIR[d][0] * n; ty += DIR[d][1] * n; } } while (tx < 0 || ty < 0 || tx >= C || ty >= L);
    ocup[tx + ',' + ty] = 1; k = 0; while (Object.keys(ocup).length < 8 && k++ < 300) { var a = B.aleat(0, C - 1), b2 = B.aleat(0, L - 1); if (a !== x || b2 !== y) ocup[a + ',' + b2] = 1; }
    var num = ['', 'one square', 'two squares', 'three squares'], tt = 'Go ' + passos[0][0] + ' ' + num[passos[0][1]] + '. Then go ' + passos[1][0] + ' ' + num[passos[1][1]] + '.';
    c.instr(tt, 'Segue as direções e toca no sítio onde o Pip aterra.'); c.fala([['en', tt], ['en', tt, .6]]);
    z = B.el('mapa-cid', '', c.palco); var pip = B.el('mc-pip', A.balao(c.balao), z), j = 0;
    function poe(e, cx, cy) { e.style.left = cx / C * 100 + '%'; e.style.top = cy / L * 100 + '%'; }
    for (var r = 0; r < L; r++) for (i = 0; i < C; i++) (function (i, r) {
      var o = ocup[i + ',' + r], q = B.botao('quad' + ((i + r) % 2 ? ' q2' : ''), o ? '<img alt="" src="img/' + bs[j++] + '.png">' : '', function (b) {
        if (c.fim || !o) return; if (i === tx && r === ty) { B.som.voo(); var p0 = passos[0]; poe(pip, x + DIR[p0[0]][0] * p0[1], y + DIR[p0[0]][1] * p0[1]); setTimeout(function () { poe(pip, tx, ty); }, 750); c.certo(b, [['en', 'We are here! ' + passos[0][0] + ', then ' + passos[1][0] + '.']]); } else c.erro(b, null, [['en', tt, .65]]);
      }, z); poe(q, i, r); if (i === x && r === y) q.classList.add('ini');
    })(i, r);
    poe(pip, x, y);
    c.pista = function () { var p = passos[0], a = x, b = y; for (var n = 0; n < p[1]; n++) { a += DIR[p[0]][0]; b += DIR[p[0]][1]; var e = B.el('rasto', '', z); poe(e, a, b); } };
  };
})();
