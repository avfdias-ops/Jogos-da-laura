/* Squishies e dumplings fofinhos para pintar (todos originais, sem personagens de marca).
   Cada zona com class="r" pode ser pintada. viewBox 0 0 400 400 */
(function () {
  const F = '<rect class="r" x="0" y="0" width="400" height="400"/>';
  // corpo "squishy": redondo em cima, achatado em baixo
  const corpo = (cx, cy, w, h) => `<path class="r" d="M${cx - w} ${cy + h * .45} C${cx - w} ${cy - h * 1.05} ${cx + w} ${cy - h * 1.05} ${cx + w} ${cy + h * .45} Q${cx + w} ${cy + h} ${cx} ${cy + h} Q${cx - w} ${cy + h} ${cx - w} ${cy + h * .45} Z"/>`;
  // cara kawaii: olhos brilhantes, boca em "w" e bochechas para pintar
  const cara = (x, y, s, tipo) => {
    s = s || 1; const d = 30 * s, r = 8 * s;
    let o = '';
    if (tipo === 'feliz') {
      [x - d, x + d].forEach(cx => { o += `<path class="l" d="M${cx - r} ${y + r * .3} Q${cx} ${y - r * 1.1} ${cx + r} ${y + r * .3}"/>`; });
    } else {
      [x - d, x + d].forEach(cx => { o += `<ellipse cx="${cx}" cy="${y}" rx="${r}" ry="${r * 1.2}" fill="#333"/><circle cx="${cx + r * .35}" cy="${y - r * .45}" r="${r * .4}" fill="#fff"/><circle cx="${cx - r * .3}" cy="${y + r * .4}" r="${r * .18}" fill="#fff"/>`; });
    }
    const b = 7 * s, by = y + 14 * s;
    o += `<path class="l" d="M${x - b * 1.6} ${by} Q${x - b * .8} ${by + b * 1.2} ${x} ${by} Q${x + b * .8} ${by + b * 1.2} ${x + b * 1.6} ${by}"/>`;
    o += `<ellipse class="r" cx="${x - d - 14 * s}" cy="${y + 16 * s}" rx="${11 * s}" ry="${7 * s}"/><ellipse class="r" cx="${x + d + 14 * s}" cy="${y + 16 * s}" rx="${11 * s}" ry="${7 * s}"/>`;
    return o;
  };
  const estrela = (x, y, R) => {
    const p = [];
    for (let k = 0; k < 10; k++) { const r = k % 2 ? R * .45 : R, a = -Math.PI / 2 + k * Math.PI / 5; p.push((x + Math.cos(a) * r).toFixed(1) + ',' + (y + Math.sin(a) * r).toFixed(1)); }
    return `<polygon class="r" points="${p.join(' ')}"/>`;
  };
  const coracao = (x, y, s) => `<path class="r" d="M${x} ${y + s * .9} C${x - s * 1.3} ${y + s * .1} ${x - s * .7} ${y - s * .8} ${x} ${y - s * .25} C${x + s * .7} ${y - s * .8} ${x + s * 1.3} ${y + s * .1} ${x} ${y + s * .9} Z"/>`;
  const vapor = (x, y) => `<path class="l" d="M${x} ${y} q-12 -14 0 -28 q12 -14 0 -28"/>`;
  const brilhos = () => estrela(48, 48, 15) + estrela(352, 52, 18) + coracao(52, 350, 15) + coracao(348, 352, 15);
  // dumpling em meia-lua com crista ondulada em cima
  const dumpling = (cx, cy, s) => {
    const w = 120 * s, h = 80 * s;
    let p = `<path class="r" d="M${cx - w} ${cy + h * .55} C${cx - w} ${cy - h * 1.2} ${cx + w} ${cy - h * 1.2} ${cx + w} ${cy + h * .55} Q${cx} ${cy + h * 1.1} ${cx - w} ${cy + h * .55} Z"/>`;
    // pontos ao longo do topo (curva de Bezier do corpo)
    const pt = t => { const u = 1 - t; return [u * u * u * (cx - w) + 3 * u * u * t * (cx - w) + 3 * u * t * t * (cx + w) + t * t * t * (cx + w), u * u * u * (cy + h * .55) + 3 * u * u * t * (cy - h * 1.2) + 3 * u * t * t * (cy - h * 1.2) + t * t * t * (cy + h * .55)]; };
    const n = 7, t0 = .14, t1 = .86;
    let d = '', base = [];
    for (let i = 0; i <= n; i++) base.push(pt(t0 + (t1 - t0) * i / n));
    d = `M${base[0][0].toFixed(1)} ${base[0][1].toFixed(1)} `;
    for (let i = 0; i < n; i++) { const m = pt(t0 + (t1 - t0) * (i + .5) / n); d += `Q${m[0].toFixed(1)} ${(m[1] - 34 * s).toFixed(1)} ${base[i + 1][0].toFixed(1)} ${base[i + 1][1].toFixed(1)} `; }
    for (let i = n; i > 0; i--) { const m = pt(t0 + (t1 - t0) * (i - .5) / n); d += `Q${m[0].toFixed(1)} ${(m[1] + 6 * s).toFixed(1)} ${base[i - 1][0].toFixed(1)} ${base[i - 1][1].toFixed(1)} `; }
    p += `<path class="r" d="${d}Z"/>`;
    for (let i = 1; i < n; i++) p += `<path class="l" style="stroke-width:3" d="M${base[i][0].toFixed(1)} ${(base[i][1] + 2 * s).toFixed(1)} l0 ${-16 * s}"/>`;
    return p;
  };
  // pãozinho bao redondo com pregas no topo
  const bao = (cx, cy, r) => {
    let p = `<path class="r" d="M${cx - r} ${cy + r * .35} C${cx - r} ${cy - r * 1.05} ${cx + r} ${cy - r * 1.05} ${cx + r} ${cy + r * .35} Q${cx + r} ${cy + r * .8} ${cx} ${cy + r * .8} Q${cx - r} ${cy + r * .8} ${cx - r} ${cy + r * .35} Z"/>`;
    for (let i = 0; i < 7; i++) { const a = Math.PI * (.12 + i * .127); p += `<path class="l" style="stroke-width:3" d="M${cx} ${cy - r * .62} Q${(cx + Math.cos(a) * r * .3).toFixed(1)} ${(cy - r * .66 + Math.sin(a) * r * .1).toFixed(1)} ${(cx + Math.cos(a) * r * .5).toFixed(1)} ${(cy - r * .62 + Math.sin(a) * r * .3).toFixed(1)}"/>`; }
    return p + `<circle class="r" cx="${cx}" cy="${cy - r * .64}" r="${r * .09}"/>`;
  };
  const prato = (cx, cy, w) => `<ellipse class="r" cx="${cx}" cy="${cy}" rx="${w}" ry="${w * .22}"/><ellipse class="r" cx="${cx}" cy="${cy - 4}" rx="${w * .72}" ry="${w * .13}"/>`;
  const orelhas = (cx, cy, d, r) => `<circle class="r" cx="${cx - d}" cy="${cy}" r="${r}"/><circle class="r" cx="${cx + d}" cy="${cy}" r="${r}"/>`;

  const NOVOS = [
    { id: 'sq_dumpling', cat: 'squishies', nome: 'Dumpling fofinho', svg: F + brilhos() + prato(200, 330, 170) + vapor(150, 120) + vapor(200, 104) + vapor(250, 120) + dumpling(200, 240, 1.15) + cara(200, 250, 1.1) },
    { id: 'sq_bao', cat: 'squishies', nome: 'Pãozinho bao', svg: F + brilhos() + prato(200, 336, 160) + vapor(170, 92) + vapor(232, 92) + bao(200, 230, 130) + cara(200, 250, 1.1, 'feliz') },
    { id: 'sq_cesto', cat: 'squishies', nome: 'Cesto de dumplings', svg: F + estrela(50, 50, 16) + estrela(350, 50, 16) +
      `<path class="r" d="M40 220 L360 220 L340 350 Q200 380 60 350 Z"/><rect class="r" x="30" y="206" width="340" height="30" rx="12"/>
<path class="l" d="M60 270 Q200 290 340 270 M56 310 Q200 334 344 310"/>` + vapor(130, 80) + vapor(270, 80) +
      bao(110, 182, 62) + cara(110, 190, .55) + bao(290, 182, 62) + cara(290, 190, .55, 'feliz') + bao(200, 166, 72) + cara(200, 176, .65) },
    { id: 'sq_familia', cat: 'squishies', nome: 'Família dumpling', svg: F + brilhos() + `<rect class="r" x="0" y="320" width="400" height="80"/>` +
      dumpling(140, 250, .9) + cara(140, 258, .85) + dumpling(300, 282, .5) + cara(300, 286, .5, 'feliz') + coracao(232, 150, 18) },
    { id: 'sq_gato', cat: 'squishies', nome: 'Gatinho squishy', svg: F + brilhos() +
      `<polygon class="r" points="90,150 110,60 170,110"/><polygon class="r" points="310,150 290,60 230,110"/>
<polygon class="r" points="108,128 118,84 148,110"/><polygon class="r" points="292,128 282,84 252,110"/>` + corpo(200, 230, 140, 120) +
      `<path class="l" d="M60 240 L110 246 M60 270 L110 262 M340 240 L290 246 M340 270 L290 262"/>
<ellipse class="r" cx="150" cy="330" rx="30" ry="18"/><ellipse class="r" cx="250" cy="330" rx="30" ry="18"/>` + cara(200, 230, 1.15) + coracao(200, 300, 16) },
    { id: 'sq_urso', cat: 'squishies', nome: 'Ursinho squishy', svg: F + brilhos() + orelhas(200, 120, 100, 40) + orelhas(200, 120, 100, 20) + corpo(200, 230, 140, 125) +
      `<ellipse class="r" cx="200" cy="264" rx="56" ry="40"/><ellipse class="r" cx="150" cy="336" rx="30" ry="18"/><ellipse class="r" cx="250" cy="336" rx="30" ry="18"/>` + cara(200, 220, 1.1) },
    { id: 'sq_coelho', cat: 'squishies', nome: 'Coelhinho squishy', svg: F + brilhos() +
      `<ellipse class="r" cx="150" cy="96" rx="28" ry="76" transform="rotate(-12 150 96)"/><ellipse class="r" cx="250" cy="96" rx="28" ry="76" transform="rotate(12 250 96)"/>
<ellipse class="r" cx="150" cy="100" rx="13" ry="52" transform="rotate(-12 150 100)"/><ellipse class="r" cx="250" cy="100" rx="13" ry="52" transform="rotate(12 250 100)"/>` + corpo(200, 250, 130, 110) + cara(200, 250, 1.05, 'feliz') +
      `<path class="r" d="M300 150 Q330 136 340 162 Q312 176 300 150 Z"/>` + estrela(310, 120, 14) },
    { id: 'sq_mochi', cat: 'squishies', nome: 'Espetada de mochis', svg: F + brilhos() + `<rect class="r" x="192" y="40" width="16" height="340" rx="8"/>` +
      corpo(200, 110, 80, 55) + cara(200, 106, .6) + corpo(200, 210, 80, 55) + cara(200, 206, .6, 'feliz') + corpo(200, 310, 80, 55) + cara(200, 306, .6) },
    { id: 'sq_sapo', cat: 'squishies', nome: 'Sapinho squishy', svg: F + brilhos() + `<ellipse class="r" cx="200" cy="350" rx="170" ry="34"/>` +
      `<circle class="r" cx="130" cy="140" r="44"/><circle class="r" cx="270" cy="140" r="44"/>` + corpo(200, 240, 150, 110) +
      `<circle cx="130" cy="140" r="16" fill="#333"/><circle cx="136" cy="134" r="6" fill="#fff"/><circle cx="270" cy="140" r="16" fill="#333"/><circle cx="276" cy="134" r="6" fill="#fff"/>
<path class="l" d="M140 240 Q200 290 260 240"/><ellipse class="r" cx="110" cy="250" rx="16" ry="10"/><ellipse class="r" cx="290" cy="250" rx="16" ry="10"/>
<ellipse class="r" cx="120" cy="330" rx="34" ry="16"/><ellipse class="r" cx="280" cy="330" rx="34" ry="16"/>` },
    { id: 'sq_foca', cat: 'squishies', nome: 'Foquinha squishy', svg: F + estrela(52, 52, 16) + estrela(348, 60, 14) +
      `<rect class="r" x="0" y="300" width="400" height="100"/><path class="l" d="M20 340 q20 -12 40 0 t40 0 M260 360 q20 -12 40 0 t40 0"/>` +
      `<path class="r" d="M70 300 C60 160 340 120 340 260 Q340 310 300 310 L90 310 Q70 310 70 300 Z"/>
<path class="r" d="M300 300 Q370 300 380 250 Q350 270 320 262 Z"/><ellipse class="r" cx="150" cy="300" rx="34" ry="14" transform="rotate(-20 150 300)"/>` + cara(220, 220, 1) +
      `<circle class="r" cx="220" cy="90" r="26"/><path class="l" d="M200 80 Q220 66 240 80"/>` },
    { id: 'sq_nuvem', cat: 'squishies', nome: 'Nuvem squishy', svg: F +
      [170, 145, 120, 95].map(r => `<path class="r" d="M${200 - r} 330 A${r} ${r} 0 0 1 ${200 + r} 330 Z"/>`).join('') +
      `<path class="r" d="M90 300 Q60 300 62 270 Q60 236 100 236 Q100 186 150 186 Q170 146 220 156 Q270 146 290 196 Q340 196 338 240 Q350 300 300 300 Z"/>` + cara(200, 240, 1.05, 'feliz') + estrela(60, 60, 18) + estrela(340, 70, 14) },
    { id: 'sq_pauzinhos', cat: 'squishies', nome: 'Dumplings com pauzinhos', svg: F + brilhos() +
      `<path class="r" d="M60 220 L340 220 Q330 350 200 356 Q70 350 60 220 Z"/><ellipse class="r" cx="200" cy="220" rx="140" ry="24"/>
<path class="l" d="M100 270 Q200 300 300 270"/><rect class="r" x="250" y="40" width="14" height="210" rx="7" transform="rotate(28 257 145)"/><rect class="r" x="280" y="44" width="14" height="210" rx="7" transform="rotate(38 287 149)"/>` +
      dumpling(150, 200, .5) + cara(150, 204, .45) + dumpling(236, 196, .5) + cara(236, 200, .45, 'feliz') + vapor(190, 110) }
  ];
  NOVOS.forEach(d => window.DESENHOS.push(d));
  if (window.CATEGORIAS) window.CATEGORIAS.unshift({ id: 'squishies', ic: '🥟', nome: 'Squishies', falar: 'Squishies e dumplings fofinhos!' });
  // separadores mais compactos para caberem todos numa linha
  const st = document.createElement('style');
  st.textContent = '.cat{padding:4px 8px;margin:4px;min-width:0;font-size:max(15px,min(1.9vw,19px))}.cat .ci{font-size:max(28px,min(3.8vw,38px))}';
  document.head.appendChild(st);
  // a primeira vez que abre depois desta novidade, mostra logo os squishies
  const L = window.Laura;
  if (L && !L.ler('sq_visto', 0)) { L.guardar('sq_visto', 1); L.guardar('categoria', 'squishies'); }
})();
