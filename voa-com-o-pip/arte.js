/* Voa com o Pip: desenhos originais em SVG (o Pip, o balão, as ilhas, o céu, o estádio, os desenhos de pintar) */
(function () {
  var A = (window.Arte = {});
  var uid = 0;

  /* ---------- O Pip: raposa aviadora ---------- */
  // humor: feliz | fala | pensa | uau. partes com data-parte servem para a ilha do corpo
  A.pip = function (humor, op) {
    op = op || {}; var k = 'p' + (++uid);
    var boca = {
      feliz: '<path d="M132 176q18 17 36 0" fill="none" stroke="#5b2a1c" stroke-width="5" stroke-linecap="round"/>',
      fala: '<path d="M130 173q20 6 40 0q-2 28-20 28t-20-28z" fill="#7a1f2b"/><path d="M139 192q11-8 22 0q-4 9-11 9t-11-9z" fill="#ff8a9a"/>',
      pensa: '<path d="M138 181q12-6 24 1" fill="none" stroke="#5b2a1c" stroke-width="5" stroke-linecap="round"/>',
      uau: '<ellipse cx="150" cy="185" rx="10" ry="13" fill="#7a1f2b"/>'
    }[humor || 'feliz'];
    var bracoD = humor === 'uau' || humor === 'ola'
      ? '<g data-parte="arm"><path d="M208 238q44-16 50-66" fill="none" stroke="url(#' + k + 'l)" stroke-width="25" stroke-linecap="round"/></g><g data-parte="hand"><circle cx="259" cy="164" r="17" fill="#5b3326"/><circle cx="254" cy="160" r="5" fill="#8a5848"/></g>'
      : '<g data-parte="arm"><path d="M206 238q38 14 36 56" fill="none" stroke="url(#' + k + 'l)" stroke-width="25" stroke-linecap="round"/></g><g data-parte="hand"><circle cx="242" cy="304" r="17" fill="#5b3326"/><circle cx="238" cy="299" r="5" fill="#8a5848"/></g>';
    if (humor === 'ola') boca = '<path d="M130 173q20 6 40 0q-2 28-20 28t-20-28z" fill="#7a1f2b"/><path d="M139 192q11-8 22 0q-4 9-11 9t-11-9z" fill="#ff8a9a"/>';
    var pisca = '<animate attributeName="ry" values="17;17;1.5;17;17" keyTimes="0;.93;.955;.98;1" dur="4.2s" repeatCount="indefinite"/>';
    return '<svg class="pip" viewBox="' + (op.busto ? '20 0 260 262' : '0 0 300 400') + '" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><linearGradient id="' + k + 'l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9d3f"/><stop offset="1" stop-color="#ee6a1c"/></linearGradient>' +
      '<linearGradient id="' + k + 'v" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9f7ff"/><stop offset=".5" stop-color="#7fd6f5"/><stop offset="1" stop-color="#4aa9de"/></linearGradient>' +
      '<radialGradient id="' + k + 'b" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#ffe2bd"/></radialGradient></defs>' +
      (op.busto ? '' : '<ellipse cx="150" cy="388" rx="92" ry="10" fill="#0a2a4a" opacity=".16"/>') +
      // cauda
      '<g data-parte="tail"><g><path d="M96 330q-86 8-82-70q4-44 38-58q-8 40 14 66q18 22 42 24z" fill="url(#' + k + 'l)"/><path d="M52 202q-34 14-37 52q14-14 30-10q2-22 7-42z" fill="#fff6e6"/>' +
      '<animateTransform attributeName="transform" type="rotate" values="0 96 320;-7 96 320;0 96 320" dur="2.4s" repeatCount="indefinite"/></g></g>' +
      // pernas e pés
      '<g data-parte="leg"><path d="M122 316v48M178 316v48" stroke="url(#' + k + 'l)" stroke-width="29" stroke-linecap="round"/><path d="M122 316v48M178 316v48" stroke="#ee6a1c" stroke-width="27" stroke-linecap="round"/></g>' +
      '<g data-parte="foot"><path d="M92 385q-2-24 26-24q19 0 20 24z" fill="#5b3326"/><path d="M162 385q1-24 20-24q28 0 26 24z" fill="#5b3326"/><path d="M103 385v-8M114 385v-9M186 385v-9M197 385v-8" stroke="#8a5848" stroke-width="3" stroke-linecap="round"/></g>' +
      // corpo
      '<path d="M150 208c52 0 68 44 68 80s-24 56-68 56s-68-20-68-56s16-80 68-80z" fill="url(#' + k + 'l)"/>' +
      '<g data-parte="tummy"><path d="M150 232c34 0 45 30 45 56s-16 42-45 42s-45-16-45-42s11-56 45-56z" fill="url(#' + k + 'b)"/></g>' +
      '<g data-parte="arm"><path d="M94 238q-38 14-36 56" fill="none" stroke="url(#' + k + 'l)" stroke-width="25" stroke-linecap="round"/></g><g data-parte="hand"><circle cx="58" cy="304" r="17" fill="#5b3326"/><circle cx="62" cy="299" r="5" fill="#8a5848"/></g>' +
      bracoD +
      // orelhas
      '<g data-parte="ear"><path d="M66 104q-20-62-4-92q36 8 62 48z" fill="url(#' + k + 'l)"/><path d="M75 82q-12-34-5-52q20 9 36 32z" fill="#ffd9b8"/><path d="M62 12q-7 12-7 30q12-6 24-20q-8-7-17-10z" fill="#5b3326"/>' +
      '<path d="M234 104q20-62 4-92q-36 8-62 48z" fill="url(#' + k + 'l)"/><path d="M225 82q12-34 5-52q-20 9-36 32z" fill="#ffd9b8"/><path d="M238 12q7 12 7 30q-12-6-24-20q8-7 17-10z" fill="#5b3326"/></g>' +
      // cabeça
      '<path d="M150 42c58 0 98 34 98 84c0 24-14 40-34 56c-20 17-38 34-64 34s-44-17-64-34c-20-16-34-32-34-56c0-50 40-84 98-84z" fill="url(#' + k + 'l)"/>' +
      '<path d="M54 136c30-14 62-4 80 22q8 8 16 8t16-8c18-26 50-36 80-22c-3 18-17 32-32 45c-20 17-38 35-64 35s-44-18-64-35c-15-13-29-27-32-45z" fill="url(#' + k + 'b)"/>' +
      '<ellipse cx="82" cy="166" rx="14" ry="9" fill="#ff9d8a" opacity=".6"/><ellipse cx="218" cy="166" rx="14" ry="9" fill="#ff9d8a" opacity=".6"/>' +
      // olhos
      '<g data-parte="eye"><circle cx="105" cy="131" r="24" fill="#fff" opacity="0"/><circle cx="195" cy="131" r="24" fill="#fff" opacity="0"/><ellipse cx="105" cy="131" rx="14" ry="17" fill="#33201a">' + pisca + '</ellipse><ellipse cx="195" cy="131" rx="14" ry="17" fill="#33201a">' + pisca + '</ellipse><circle cx="110" cy="124" r="5" fill="#fff"/><circle cx="200" cy="124" r="5" fill="#fff"/><circle cx="101" cy="138" r="2.5" fill="#fff"/><circle cx="191" cy="138" r="2.5" fill="#fff"/></g>' +
      (humor === 'pensa' ? '<path d="M88 104q14-10 30-3M182 98q16-6 30 5" stroke="#5b2a1c" stroke-width="6" stroke-linecap="round" fill="none"/>' : '') +
      '<g data-parte="mouth"><rect x="122" y="168" width="56" height="36" rx="16" fill="#fff" opacity="0"/>' + boca + '</g>' +
      '<g data-parte="nose"><circle cx="150" cy="156" r="17" fill="#fff" opacity="0"/><path d="M135 150q15-10 30 0q0 14-15 18q-15-4-15-18z" fill="#33201a"/><ellipse cx="145" cy="152" rx="5" ry="3" fill="#fff" opacity=".7"/></g>' +
      // óculos de aviador na testa
      '<path d="M57 92q90-46 186 0" fill="none" stroke="#7a4a2c" stroke-width="13"/><g stroke="#ffcf4a" stroke-width="7" fill="url(#' + k + 'v)"><circle cx="118" cy="74" r="23"/><circle cx="182" cy="74" r="23"/></g><path d="M141 72q9-6 18 0" stroke="#ffcf4a" stroke-width="7" fill="none"/><path d="M106 70q4-9 12-11M170 70q4-9 12-11" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>' +
      // cachecol
      '<path d="M92 214q58 30 116 0q10 14 2 26q-60 28-120 0q-8-12 2-26z" fill="#e23b4e"/><path d="M116 224l-4 24M150 230v24M184 224l4 24" stroke="#fff" stroke-width="7" opacity=".85"/>' +
      (op.busto ? '' : '<path d="M196 236q28 22 18 62l-26-6q6-30-14-46z" fill="#c92d40"/><path d="M190 280l25 6" stroke="#fff" stroke-width="7" opacity=".85"/>') +
      '</svg>';
  };

  /* ---------- Balões do Pip (12 tecidos para ganhar com milhas) ---------- */
  A.BALOES = [
    { n: 'Clássico', c: ['#ff5a5f', '#fff3d6', '#ff5a5f', '#fff3d6', '#ff5a5f'] },
    { n: 'Mar', c: ['#1f7ae0', '#5fc3f5', '#c9f1ff', '#5fc3f5', '#1f7ae0'] },
    { n: 'Pradaria', c: ['#2f9e44', '#8ce063', '#ffe066', '#8ce063', '#2f9e44'] },
    { n: 'Arco-íris', c: ['#ff4d6d', '#ffa62b', '#ffe14d', '#4fc46a', '#4d8dff'] },
    { n: 'Estrelas', c: ['#3b2f8f', '#4c3fb3', '#6455d1', '#4c3fb3', '#3b2f8f'], x: 'estrelas' },
    { n: 'Futebol', c: ['#f7f7fb', '#ffffff', '#f7f7fb', '#ffffff', '#e8eaf2'], x: 'bola' },
    { n: 'Corações', c: ['#ff8fc0', '#ffb3d5', '#ff8fc0', '#ffb3d5', '#ff8fc0'], x: 'coracoes' },
    { n: 'Melancia', c: ['#2f9e44', '#ff5a6e', '#ff7384', '#ff5a6e', '#2f9e44'], x: 'pevides' },
    { n: 'Tigre', c: ['#ff9f2e', '#ffb554', '#ff9f2e', '#ffb554', '#ff9f2e'], x: 'riscas' },
    { n: 'Doce', c: ['#c77dff', '#ffd6ff', '#a0e7e5', '#ffd6ff', '#c77dff'] },
    { n: 'Ouro', c: ['#d99a00', '#ffcf33', '#fff0a3', '#ffcf33', '#d99a00'] },
    { n: 'Galáxia', c: ['#120b3d', '#45108a', '#c2307e', '#45108a', '#120b3d'], x: 'estrelas' }
  ];
  function estrela(x, y, r, c) { var s = '', i, a, q; for (i = 0; i < 10; i++) { a = -Math.PI / 2 + i * Math.PI / 5; q = i % 2 ? r * .45 : r; s += (i ? 'L' : 'M') + (x + q * Math.cos(a)).toFixed(1) + ' ' + (y + q * Math.sin(a)).toFixed(1); } return '<path d="' + s + 'z" fill="' + c + '"/>'; }
  A.estrela = estrela;
  A.balao = function (i, semPip) {
    var b = A.BALOES[i] || A.BALOES[0], c = b.c, k = 'b' + (++uid), x = '';
    if (b.x === 'estrelas') x = estrela(62, 70, 9, '#ffe066') + estrela(104, 44, 12, '#ffe066') + estrela(140, 82, 9, '#fff') + estrela(92, 104, 10, '#fff') + estrela(122, 124, 7, '#ffe066') + estrela(56, 108, 6, '#fff');
    if (b.x === 'coracoes') x = [[60, 72, 1], [104, 48, 1.4], [142, 88, 1], [96, 108, 1.2]].map(function (h) { return '<path transform="translate(' + h[0] + ' ' + h[1] + ') scale(' + h[2] + ')" d="M0 9c-16-10-10-20-4-20q4 0 4 5q0-5 4-5c6 0 12 10-4 20z" fill="#e6306f"/>'; }).join('');
    if (b.x === 'pevides') x = [[80, 62], [100, 84], [120, 58], [92, 112], [112, 116], [100, 40]].map(function (h) { return '<ellipse cx="' + h[0] + '" cy="' + h[1] + '" rx="3.4" ry="6" fill="#3a1d1d"/>'; }).join('');
    if (b.x === 'riscas') x = '<path d="M20 74q26 4 40 18q-20 0-38-4zM180 74q-26 4-40 18q20 0 38-4zM34 122q22-2 34 8q-14 4-26 4zM166 122q-22-2-34 8q14 4 26 4zM100 12l-10 34h20zM60 32q12 8 16 24q-14-4-24-16zM140 32q-12 8-16 24q14-4 24-16z" fill="#4a2410"/>';
    if (b.x === 'bola') x = '<path d="M100 58l26 19l-10 30h-32l-10-30zM100 12l22 8l-22 16l-22-16zM22 66l14 22l-10 24q-8-22-4-46zM178 66l-14 22l10 24q8-22 4-46zM52 142l22-6l10 22q-18-2-32-16zM148 142l-22-6l-10 22q18-2 32-16z" fill="#2b2b3a"/><path d="M100 36v22M126 77l38 11M116 107l10 29M84 107l-10 29M74 77L36 88" stroke="#2b2b3a" stroke-width="3"/>';
    var R = 'M100 8c52 0 84 36 84 78c0 40-38 72-60 100H76C54 158 16 126 16 86C16 44 48 8 100 8z';
    return '<svg class="balao" viewBox="0 0 200 292" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="' + k + 'c"><path d="' + R + '"/></clipPath><radialGradient id="' + k + 'g" cx=".35" cy=".28" r=".85"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#1a0f3a" stop-opacity=".3"/></radialGradient></defs>' +
      '<g clip-path="url(#' + k + 'c)"><rect width="200" height="200" fill="' + c[0] + '"/><rect x="100" width="100" height="200" fill="' + c[4] + '"/>' +
      '<path d="M100 0C40 20 34 120 78 190h44C166 120 160 20 100 0z" fill="' + c[1] + '"/><path d="M100 0c60 20 66 120 22 190h-22z" fill="' + c[3] + '"/><path d="M100 0C74 30 74 130 90 190h20C126 130 126 30 100 0z" fill="' + c[2] + '"/>' + x +
      '<rect width="200" height="200" fill="url(#' + k + 'g)"/></g>' +
      '<path d="M77 186h46l-3 9H80z" fill="#7a4a2c"/><path d="M82 194l-8 48M118 194l8 48" stroke="#7a4a2c" stroke-width="2.6"/>' +
      (semPip ? '' : '<g transform="translate(74 193) scale(.2)">' + A.pip('feliz', { busto: 1 }).replace('<svg class="pip" viewBox="20 0 260 262"', '<svg x="-10" y="0" width="280" height="282" viewBox="20 0 260 262"') + '</g>') +
      '<path d="M68 238h64l-6 40q-1 6-7 6H81q-6 0-7-6z" fill="#c98645"/><path d="M71 252h58M73 266h54M84 240l3 42M100 240v43M116 240l-3 42" stroke="#9a5d28" stroke-width="2.6" opacity=".7"/><rect x="64" y="233" width="72" height="10" rx="5" fill="#8a5223"/></svg>';
  };

  /* ---------- Ilha flutuante ---------- */
  function escuro(hex, f) { var n = parseInt(hex.slice(1), 16), r = n >> 16, g = n >> 8 & 255, b = n & 255; function m(v) { return Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f))); } return '#' + ((1 << 24) + (m(r) << 16) + (m(g) << 8) + m(b)).toString(16).slice(1); }
  A.tom = escuro;
  A.ilha = function (cor, imgs, sel) {
    var k = 'i' + (++uid);
    function im(h, x, y, s) { return '<g transform="translate(' + x + ' ' + y + ')">' + A.figura(h, s) + '</g>'; }
    return '<svg class="ilha" viewBox="0 0 240 210" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="' + k + 't" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + escuro(cor, .42) + '"/><stop offset="1" stop-color="' + cor + '"/></linearGradient>' +
      '<linearGradient id="' + k + 'r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b98058"/><stop offset="1" stop-color="#6d4330"/></linearGradient></defs>' +
      '<path d="M22 118q8 34 36 40q12 34 40 34q14 24 32 4q26-2 30-32q38-6 58-46z" fill="url(#' + k + 'r)"/><path d="M58 158l12-24M98 192l6-46M130 196l-4-40M160 164l-8-28" stroke="#5a3626" stroke-width="5" stroke-linecap="round" opacity=".35"/>' +
      '<path d="M14 112c0-24 48-38 106-38s106 14 106 38q0 14-14 18q-10 18-24 4q-14 20-30 3q-14 18-30 1q-16 18-31-1q-16 14-28-4q-14 12-26-3q-29 0-29-18z" fill="' + escuro(cor, -.18) + '"/><ellipse cx="120" cy="104" rx="106" ry="32" fill="url(#' + k + 't)"/>' +
      '<ellipse cx="64" cy="105" rx="28" ry="6" fill="#0a2a4a" opacity=".18"/><ellipse cx="176" cy="105" rx="28" ry="6" fill="#0a2a4a" opacity=".18"/><ellipse cx="120" cy="118" rx="36" ry="7" fill="#0a2a4a" opacity=".18"/>' +
      im(imgs[1], 34, 42, 62) + im(imgs[2], 146, 42, 62) + im(imgs[0], 80, 34, 82) +
      (sel ? '<g transform="translate(206 60)"><circle r="19" fill="#fff"/><circle r="15" fill="none" stroke="#e23b4e" stroke-width="2.5" stroke-dasharray="4 2.6"/>' + estrela(0, 0, 10, '#e23b4e') + '</g>' : '') + '</svg>';
  };

  /* ---------- Figuras das palavras ---------- */
  // devolve conteúdo SVG de s×s (para usar dentro de outro svg)
  A.figura = function (h, s) {
    s = s || 100; var d = h.split(':'), g = '<svg width="' + s + '" height="' + s + '" viewBox="0 0 100 100">', f = '</svg>', i, r = '';
    if (d.length === 1) return '<image width="' + s + '" height="' + s + '" xlink:href="img/' + h + '.png" href="img/' + h + '.png"/>';
    if (d[0] === 'cor') return g + '<path d="M50 8c12 0 12 12 22 12s20 4 16 16s8 12 6 24s-14 8-18 18s-14 14-24 8s-16 8-26 2s-6-16-14-22S2 50 10 42s2-18 12-22S38 8 50 8z" fill="' + d[1] + '"/><path d="M34 26q8-8 18-7" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".6"/><circle cx="28" cy="38" r="4" fill="#fff" opacity=".6"/><circle cx="90" cy="86" r="5" fill="' + d[1] + '"/><circle cx="9" cy="80" r="4" fill="' + d[1] + '"/>' + f;
    if (d[0] === 'num') {
      var cs = ['#ff5a5f', '#2f7df0', '#35b24a', '#ff8a1f', '#8a45d6', '#e6306f', '#159d9d', '#d99a00', '#5b6ee8', '#c0392b'];
      return g + '<rect x="5" y="5" width="90" height="90" rx="24" fill="' + cs[(d[1] - 1) % 10] + '"/><path d="M14 30q2-16 18-17h36" stroke="#fff" stroke-width="5" opacity=".45" fill="none" stroke-linecap="round"/><text x="50" y="74" text-anchor="middle" font-family="\'Baloo 2\',\'Arial Rounded MT Bold\',sans-serif" font-weight="800" font-size="' + (d[1] > 9 ? 56 : 68) + '" fill="#fff">' + d[1] + '</text>' + f;
    }
    if (d[0] === 'dia') return g + '<rect x="8" y="14" width="84" height="78" rx="13" fill="#fff" stroke="#d5dbea" stroke-width="3"/><path d="M8 38V27q0-13 13-13h58q13 0 13 13v11z" fill="#e8445a"/><path d="M29 7v16M71 7v16" stroke="#5a6378" stroke-width="6" stroke-linecap="round"/><text x="50" y="75" text-anchor="middle" font-family="\'Baloo 2\',sans-serif" font-weight="800" font-size="32" fill="#2c3550">' + d[1] + '</text>' + f;
    if (d[0] === 'hora') {
      for (i = 0; i < 12; i++) r += '<path d="M50 14v' + (i % 3 ? 5 : 9) + '" transform="rotate(' + i * 30 + ' 50 50)" stroke="#2c3550" stroke-width="3.4" stroke-linecap="round"/>';
      return g + '<circle cx="50" cy="50" r="46" fill="#ff9d3f"/><circle cx="50" cy="50" r="38" fill="#fff"/>' + r + '<path d="M50 50V31" transform="rotate(' + (d[1] % 12 * 30 + d[2] / 2) + ' 50 50)" stroke="#e23b4e" stroke-width="7" stroke-linecap="round"/><path d="M50 50V21" transform="rotate(' + d[2] * 6 + ' 50 50)" stroke="#2c3550" stroke-width="4.6" stroke-linecap="round"/><circle cx="50" cy="50" r="5" fill="#2c3550"/>' + f;
    }
    return '';
  };
  // figura como HTML
  A.img = function (h) { return h.indexOf(':') < 0 ? '<img class="fig" alt="" draggable="false" src="img/' + h + '.png">' : A.figura(h, 100).replace('<svg width="100" height="100"', '<svg class="fig"'); };

  /* ---------- Céu animado ---------- */
  A.ceu = function () {
    function nuvem(x, y, s, d, o) { return '<g opacity="' + o + '"><g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M20 60q-20 0-20-18t20-18q4-24 30-24q20 0 28 16q26-6 32 14q20 0 20 16t-20 14z" fill="#fff"/><path d="M20 60q-20 0-20-18q14 12 40 8t44 2t46-6q-2 14-20 14z" fill="#cfe6fb" opacity=".8"/></g><animateTransform attributeName="transform" type="translate" values="-30 0;50 0;-30 0" dur="' + d + 's" repeatCount="indefinite"/></g>'; }
    return '<svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="ceuG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f9bf0"/><stop offset=".55" stop-color="#9fdcff"/><stop offset="1" stop-color="#fff0d2"/></linearGradient><radialGradient id="solG"><stop offset="0" stop-color="#fff9d0"/><stop offset=".3" stop-color="#ffe680" stop-opacity=".9"/><stop offset="1" stop-color="#ffe680" stop-opacity="0"/></radialGradient></defs>' +
      '<rect width="1200" height="800" fill="url(#ceuG)"/><circle cx="1010" cy="130" r="210" fill="url(#solG)"/><circle cx="1010" cy="130" r="58" fill="#ffdf4d"/>' +
      '<path d="M0 640q150-90 320-30t330-20t300 0t250-30v240H0z" fill="#a9d8f5" opacity=".7"/><path d="M0 720q200-80 420-24t380-20t400-6v130H0z" fill="#8bd49a" opacity=".75"/><path d="M0 760q240-50 520-14t680-16v70H0z" fill="#63c07c" opacity=".85"/>' +
      nuvem(80, 90, 1.5, 60, .95) + nuvem(520, 50, 1, 46, .8) + nuvem(840, 260, 1.3, 70, .75) + nuvem(220, 330, 1, 52, .6) + nuvem(600, 440, 1.6, 80, .55) + nuvem(30, 520, 1.2, 66, .7) + '</svg>';
  };

  /* ---------- Desenhos para pintar: fill="#fff" class="tinta" muda de cor ---------- */
  var T = 'class="tinta" fill="#ffffff" stroke="#3a3550" stroke-width="5" stroke-linejoin="round"', L = 'fill="none" stroke="#3a3550" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"';
  A.PINTAR = [
    { en: 'house', pt: 'a casa', s: '<path ' + T + ' d="M30 90L100 30l70 60v80H30z"/><path fill="#8a5a3c" stroke="#3a3550" stroke-width="5" d="M84 170v-44q0-14 16-14t16 14v44z"/><path fill="#bfeaff" stroke="#3a3550" stroke-width="5" d="M44 104h26v24H44zM130 104h26v24h-26z"/><path ' + L + ' d="M18 100L100 28l82 72"/>' },
    { en: 'car', pt: 'o carro', s: '<path ' + T + ' d="M14 140v-30q0-12 16-14l24-4q18-34 34-34h32q18 0 36 34q28 4 30 18v30z"/><path fill="#bfeaff" stroke="#3a3550" stroke-width="5" d="M68 92q12-22 22-22h8v22zM110 70h10q12 0 24 22h-34z"/><g fill="#3a3550"><circle cx="54" cy="142" r="21"/><circle cx="148" cy="142" r="21"/></g><circle cx="54" cy="142" r="9" fill="#dfe5f2"/><circle cx="148" cy="142" r="9" fill="#dfe5f2"/>' },
    { en: 'cat', pt: 'o gato', s: '<path ' + T + ' d="M146 168q34-6 32-44q-2-16-14-14q4 30-20 32z"/><path ' + T + ' d="M56 172q-6-60 44-60t44 60z"/><path ' + T + ' d="M50 30l26 20q24-8 48 0l26-20q10 34 4 56q-8 38-54 38t-54-38q-6-22 4-56z"/><g fill="#3a3550"><ellipse cx="80" cy="80" rx="6" ry="9"/><ellipse cx="120" cy="80" rx="6" ry="9"/></g><path d="M94 94h12l-6 7z" fill="#ff7f9e"/><path ' + L + ' d="M100 101q-8 10-16 3M100 101q8 10 16 3M62 92l-28-4M62 100l-26 6M138 92l28-4M138 100l26 6"/>' },
    { en: 'fish', pt: 'o peixe', s: '<path ' + T + ' d="M136 100l44-38q8 38 0 76z"/><path ' + T + ' d="M16 100q28-52 74-52t62 52q-16 52-62 52t-74-52z"/><circle cx="52" cy="90" r="8" fill="#3a3550"/><path ' + L + ' d="M34 116q10 8 20 2M84 66q18 34 0 68M108 80q10 20 0 40"/>' },
    { en: 'flower', pt: 'a flor', s: '<path d="M100 104v78" stroke="#35a04a" stroke-width="10" stroke-linecap="round"/><path d="M100 154q32-30 46-10q-14 22-46 14z" fill="#5fce6f" stroke="#3a3550" stroke-width="5"/><g ' + T + '><circle cx="100" cy="42" r="24"/><circle cx="136" cy="68" r="24"/><circle cx="122" cy="108" r="24"/><circle cx="78" cy="108" r="24"/><circle cx="64" cy="68" r="24"/></g><circle cx="100" cy="78" r="21" fill="#ffd21f" stroke="#3a3550" stroke-width="5"/>' },
    { en: 'hat', pt: 'o chapéu', s: '<path ' + T + ' d="M12 142q0-16 40-20q4-74 48-74t48 74q40 4 40 20q0 20-88 20t-88-20z"/><path d="M52 122q48 18 96 0l-2-20q-46 16-92 0z" fill="#ffcf4a" stroke="#3a3550" stroke-width="5"/>' },
    { en: 'butterfly', pt: 'a borboleta', s: '<path ' + T + ' d="M96 96Q60 20 24 40t10 62q24 10 62-6zM104 96q36-76 72-56t-10 62q-24 10-62-6zM96 100q-54 6-54 36t28 28t26-64zM104 100q54 6 54 36t-28 28t-26-64z"/><path d="M100 72v74" stroke="#3a3550" stroke-width="13" stroke-linecap="round"/><path ' + L + ' d="M98 68q-4-22-18-26M102 68q4-22 18-26"/>' },
    { en: 'boat', pt: 'o barco', s: '<path ' + T + ' d="M20 122h160q-10 44-40 44H60q-30 0-40-44z"/><path ' + L + ' d="M96 122V22"/><path fill="#fff6dd" stroke="#3a3550" stroke-width="5" stroke-linejoin="round" d="M106 28q50 36 58 82h-58zM86 44q-32 28-44 66h44z"/><path d="M6 176q16-12 32 0t32 0t32 0t32 0t32 0t28 0" fill="none" stroke="#2f7df0" stroke-width="7" stroke-linecap="round"/>' }
  ];

  /* ---------- Estádio (penáltis) ---------- */
  A.estadio = function () {
    var gente = '', i, cs = ['#ff5a5f', '#ffd21f', '#fff', '#4d8dff', '#35b24a', '#ff9d3f', '#c77dff'];
    for (i = 0; i < 230; i++) { var ln = i % 5; gente += '<circle cx="' + ((i * 37.7 + ln * 9) % 1000).toFixed(0) + '" cy="' + (36 + ln * 23 + (i * 7 % 6)) + '" r="9" fill="' + cs[(i * 5 + ln) % 7] + '"/>'; }
    var rede = ''; for (i = 0; i <= 28; i++) rede += 'M' + (220 + i * 20) + ' 190V420'; for (i = 0; i <= 11; i++) rede += 'M220 ' + (196 + i * 20) + 'H780';
    var relva = ''; for (i = 0; i < 6; i++) relva += '<path d="M0 ' + (420 + i * 34) + 'h1000v17H0z" fill="#fff" opacity=".07"/>';
    return '<svg class="estadio" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="relvaG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3fae55"/><stop offset="1" stop-color="#1f8a3f"/></linearGradient><linearGradient id="noiteG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2a66"/><stop offset="1" stop-color="#3b5bb5"/></linearGradient></defs>' +
      '<rect width="1000" height="600" fill="url(#noiteG)"/><path d="M0 24h1000v150H0z" fill="#26346e"/>' + gente + '<rect y="150" width="1000" height="33" fill="#12204f"/><text x="500" y="174" text-anchor="middle" font-family="\'Baloo 2\',sans-serif" font-weight="800" font-size="24" letter-spacing="6" fill="#ffe066">PIP CUP  ★  KEEP TRYING  ★  PLAY TOGETHER  ★  PIP CUP</text>' +
      '<rect y="183" width="1000" height="417" fill="url(#relvaG)"/>' + relva + '<path d="M120 600L190 420H810L880 600" fill="none" stroke="#fff" stroke-width="7" opacity=".85"/><rect x="220" y="190" width="560" height="230" fill="#0c1c4a" opacity=".45"/><path d="' + rede + '" stroke="#fff" stroke-width="1.6" opacity=".4"/>' +
      '<path d="M216 424V188H784V424" fill="none" stroke="#fff" stroke-width="13" stroke-linejoin="round"/><ellipse cx="500" cy="548" rx="26" ry="7" fill="#fff" opacity=".8"/></svg>';
  };
  A.redes = function () { // guarda-redes: um urso
    return '<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><ellipse cx="100" cy="212" rx="56" ry="7" opacity=".25"/><path d="M80 168v36M120 168v36" stroke="#8a5a3c" stroke-width="22" stroke-linecap="round"/><path d="M58 206h34M108 206h34" stroke="#2b2b3a" stroke-width="14" stroke-linecap="round"/><path d="M62 116Q34 96 24 62M138 116q28-20 38-54" stroke="#ffcf33" stroke-width="22" stroke-linecap="round" fill="none"/><circle cx="22" cy="54" r="18" fill="#4fd1c5" stroke="#1d8f86" stroke-width="4"/><circle cx="178" cy="54" r="18" fill="#4fd1c5" stroke="#1d8f86" stroke-width="4"/><rect x="58" y="98" width="84" height="84" rx="30" fill="#ffcf33"/><path d="M62 154h76v14q-6 14-26 14H88q-20 0-26-14z" fill="#2c3f8f"/><text x="100" y="146" text-anchor="middle" font-family="\'Baloo 2\',sans-serif" font-weight="800" font-size="34" fill="#2c3f8f">1</text><circle cx="66" cy="28" r="15" fill="#8a5a3c"/><circle cx="134" cy="28" r="15" fill="#8a5a3c"/><circle cx="66" cy="28" r="7" fill="#c99470"/><circle cx="134" cy="28" r="7" fill="#c99470"/><circle cx="100" cy="60" r="45" fill="#9c6845"/><ellipse cx="100" cy="76" rx="22" ry="17" fill="#e3bd98"/><ellipse cx="100" cy="68" rx="8" ry="6" fill="#2b1b14"/><path d="M90 82q10 8 20 0" stroke="#2b1b14" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="82" cy="52" r="6" fill="#2b1b14"/><circle cx="118" cy="52" r="6" fill="#2b1b14"/><circle cx="84" cy="50" r="2" fill="#fff"/><circle cx="120" cy="50" r="2" fill="#fff"/></svg>';
  };
})();
