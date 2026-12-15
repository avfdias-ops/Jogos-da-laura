/* Desenhos de Natal e do fundo do mar para pintar (todos originais).
   Cada zona com class="r" pode ser pintada. viewBox 0 0 400 400 */
(function () {
  const F = '<rect class="r" x="0" y="0" width="400" height="400"/>';
  const cara = (x, y, s, tipo) => {
    s = s || 1; const d = 26 * s, r = 7 * s;
    let o = '';
    if (tipo === 'feliz') {
      [x - d, x + d].forEach(cx => { o += `<path class="l" d="M${cx - r} ${y + r * .3} Q${cx} ${y - r * 1.1} ${cx + r} ${y + r * .3}"/>`; });
    } else {
      [x - d, x + d].forEach(cx => { o += `<ellipse cx="${cx}" cy="${y}" rx="${r}" ry="${r * 1.2}" fill="#333"/><circle cx="${cx + r * .35}" cy="${y - r * .45}" r="${r * .4}" fill="#fff"/>`; });
    }
    o += `<path class="l" d="M${x - 9 * s} ${y + 14 * s} Q${x} ${y + 24 * s} ${x + 9 * s} ${y + 14 * s}"/>`;
    o += `<ellipse class="r" cx="${x - d - 12 * s}" cy="${y + 14 * s}" rx="${10 * s}" ry="${6 * s}"/><ellipse class="r" cx="${x + d + 12 * s}" cy="${y + 14 * s}" rx="${10 * s}" ry="${6 * s}"/>`;
    return o;
  };
  const estrela = (x, y, R) => {
    const p = [];
    for (let k = 0; k < 10; k++) { const r = k % 2 ? R * .45 : R, a = -Math.PI / 2 + k * Math.PI / 5; p.push((x + Math.cos(a) * r).toFixed(1) + ',' + (y + Math.sin(a) * r).toFixed(1)); }
    return `<polygon class="r" points="${p.join(' ')}"/>`;
  };
  const coracao = (x, y, s) => `<path class="r" d="M${x} ${y + s * .9} C${x - s * 1.3} ${y + s * .1} ${x - s * .7} ${y - s * .8} ${x} ${y - s * .25} C${x + s * .7} ${y - s * .8} ${x + s * 1.3} ${y + s * .1} ${x} ${y + s * .9} Z"/>`;
  const fofo = (cx, cy, r, n) => {
    let d = '';
    for (let i = 0; i < n; i++) {
      const a0 = i / n * 2 * Math.PI, a1 = (i + 1) / n * 2 * Math.PI, am = (a0 + a1) / 2;
      const p0 = [cx + Math.cos(a0) * r, cy + Math.sin(a0) * r], p1 = [cx + Math.cos(a1) * r, cy + Math.sin(a1) * r], c = [cx + Math.cos(am) * r * 1.2, cy + Math.sin(am) * r * 1.2];
      d += (i ? '' : `M${p0[0].toFixed(1)} ${p0[1].toFixed(1)} `) + `Q${c[0].toFixed(1)} ${c[1].toFixed(1)} ${p1[0].toFixed(1)} ${p1[1].toFixed(1)} `;
    }
    return `<path class="r" d="${d}Z"/>`;
  };
  // floco de neve (linhas) e bolinha de neve
  const floco = (x, y, r) => {
    let d = '';
    for (let k = 0; k < 6; k++) {
      const a = k * Math.PI / 3, c = Math.cos(a), s = Math.sin(a);
      const ex = x + c * r, ey = y + s * r, mx = x + c * r * .55, my = y + s * r * .55;
      d += `M${x} ${y} L${ex.toFixed(1)} ${ey.toFixed(1)} `;
      [1, -1].forEach(t => { const b = a + t * .7; d += `M${mx.toFixed(1)} ${my.toFixed(1)} L${(mx + Math.cos(b) * r * .32).toFixed(1)} ${(my + Math.sin(b) * r * .32).toFixed(1)} `; });
    }
    return `<path class="l" style="stroke-width:3" d="${d}"/>`;
  };
  const neve = () => floco(44, 46, 18) + floco(356, 50, 16) + floco(40, 350, 14) + floco(360, 346, 16);
  const presente = (x, y, w, h) => `<rect class="r" x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/><rect class="r" x="${x + w / 2 - 9}" y="${y}" width="18" height="${h}"/>
<rect class="r" x="${x - 6}" y="${y - 18}" width="${w + 12}" height="22" rx="6"/><rect class="r" x="${x + w / 2 - 9}" y="${y - 18}" width="18" height="22"/>
<path class="r" d="M${x + w / 2} ${y - 18} C${x + w / 2 - 36} ${y - 54} ${x + w / 2 - 44} ${y - 14} ${x + w / 2} ${y - 18} Z"/><path class="r" d="M${x + w / 2} ${y - 18} C${x + w / 2 + 36} ${y - 54} ${x + w / 2 + 44} ${y - 14} ${x + w / 2} ${y - 18} Z"/>`;
  const gorro = (cx, cy, w) => `<path class="r" d="M${cx - w} ${cy} Q${cx - w * .2} ${cy - w * 1.6} ${cx + w * 1.2} ${cy - w * .9} Q${cx + w * .6} ${cy - w * .7} ${cx + w} ${cy} Z"/>
<rect class="r" x="${cx - w - 10}" y="${cy - 12}" width="${2 * w + 20}" height="26" rx="13"/><circle class="r" cx="${cx + w * 1.2}" cy="${cy - w * .9}" r="${w * .22}"/>`;
  const bengala = (x, y, s) => `<path class="r" d="M${x} ${y + 150 * s} L${x} ${y + 30 * s} A${26 * s} ${26 * s} 0 0 1 ${x + 52 * s} ${y + 30 * s} L${x + 52 * s} ${y + 44 * s} L${x + 36 * s} ${y + 44 * s} L${x + 36 * s} ${y + 30 * s} A${10 * s} ${10 * s} 0 0 0 ${x + 16 * s} ${y + 30 * s} L${x + 16 * s} ${y + 150 * s} Z"/>
<path class="l" style="stroke-width:3" d="M${x} ${y + 70 * s} L${x + 16 * s} ${y + 58 * s} M${x} ${y + 100 * s} L${x + 16 * s} ${y + 88 * s} M${x} ${y + 130 * s} L${x + 16 * s} ${y + 118 * s}"/>`;
  const bolha = (x, y, r) => `<circle class="r" cx="${x}" cy="${y}" r="${r}"/>`;
  const bolhas = () => bolha(40, 60, 12) + bolha(64, 30, 7) + bolha(356, 90, 14) + bolha(336, 50, 8);
  const algas = (x) => `<path class="r" d="M${x} 400 C${x - 20} 350 ${x + 20} 320 ${x} 270 C${x + 18} 300 ${x + 26} 350 ${x + 20} 400 Z"/>`;
  const areia = `<path class="r" d="M0 360 Q100 340 200 360 T400 356 L400 400 L0 400 Z"/>`;

  const NOVOS = [
    /* ---------- Natal ---------- */
    { id: 'n_arvore', cat: 'natal', nome: 'Árvore de Natal', svg: F + neve() +
      `<rect class="r" x="180" y="310" width="40" height="40"/>
<path class="r" d="M200 180 L70 320 Q200 340 330 320 Z"/><path class="r" d="M200 120 L96 240 Q200 262 304 240 Z"/><path class="r" d="M200 70 L120 170 Q200 188 280 170 Z"/>
<path class="l" style="stroke-width:3" d="M118 270 Q200 296 282 262"/>` +
      bolha(160, 210, 11) + bolha(244, 200, 11) + bolha(200, 270, 12) + bolha(128, 290, 11) + bolha(276, 290, 11) + bolha(196, 152, 9) +
      estrela(200, 62, 30) + presente(70, 340, 60, 44) + presente(268, 344, 70, 40) },
    { id: 'n_painatal', cat: 'natal', nome: 'Pai Natal', svg: F + neve() +
      `<path class="r" d="M110 190 Q110 360 200 370 Q290 360 290 190 Z"/>` + fofo(200, 270, 92, 14) +
      `<circle class="r" cx="200" cy="200" r="78"/>` + cara(200, 196, 1.1) +
      `<path class="r" d="M160 240 Q180 226 200 240 Q220 226 240 240 Q220 256 200 246 Q180 256 160 240 Z"/><circle class="r" cx="200" cy="222" r="12"/>` +
      `<path class="r" d="M118 160 Q150 30 290 70 Q250 90 282 160 Z"/><circle class="r" cx="294" cy="72" r="20"/><rect class="r" x="104" y="146" width="192" height="34" rx="17"/>` },
    { id: 'n_boneco', cat: 'natal', nome: 'Boneco de neve', svg: F + neve() + `<path class="r" d="M0 340 Q200 310 400 340 L400 400 L0 400 Z"/>` +
      `<circle class="r" cx="200" cy="280" r="76"/><circle class="r" cx="200" cy="160" r="58"/>
<path class="l" d="M140 250 L70 200 M84 210 L70 186 M260 250 L330 200 M316 210 L336 190"/>
<rect class="r" x="146" y="206" width="108" height="24" rx="10"/><rect class="r" x="222" y="214" width="26" height="70" rx="8"/>
<rect class="r" x="150" y="80" width="100" height="22" rx="6"/><rect class="r" x="166" y="30" width="68" height="56" rx="6"/><rect class="r" x="166" y="66" width="68" height="14"/>
<path class="r" d="M200 162 L252 174 L200 178 Z"/>` + cara(200, 148, .8) + bolha(200, 262, 7) + bolha(200, 290, 7) + bolha(200, 318, 7) },
    { id: 'n_rena', cat: 'natal', nome: 'Rena', svg: F + neve() +
      `<path class="r" d="M150 120 L120 40 M132 76 L96 60 M126 56 L140 30 M250 120 L280 40 M268 76 L304 60 M274 56 L260 30" style="fill:none;stroke-width:14;stroke-linecap:round"/>
<path class="l" d="M150 120 L120 40 M132 76 L96 60 M126 56 L140 30 M250 120 L280 40 M268 76 L304 60 M274 56 L260 30" style="stroke:#fff;stroke-width:6"/>
<ellipse class="r" cx="110" cy="160" rx="34" ry="18" transform="rotate(-25 110 160)"/><ellipse class="r" cx="290" cy="160" rx="34" ry="18" transform="rotate(25 290 160)"/>
<path class="r" d="M120 190 C120 100 280 100 280 190 C280 280 250 340 200 340 C150 340 120 280 120 190 Z"/>
<ellipse class="r" cx="200" cy="290" rx="52" ry="40"/>` + cara(200, 196, 1) + `<circle class="r" cx="200" cy="268" r="22"/>` +
      `<path class="r" d="M130 330 Q200 372 270 330 L270 360 Q200 396 130 360 Z"/>` + bolha(200, 372, 10) },
    { id: 'n_presentes', cat: 'natal', nome: 'Presentes', svg: F + neve() + `<rect class="r" x="0" y="350" width="400" height="50"/>` +
      presente(70, 250, 120, 100) + presente(210, 280, 110, 70) + presente(140, 140, 100, 90) + estrela(330, 180, 22) + coracao(60, 170, 18) },
    { id: 'n_meia', cat: 'natal', nome: 'Meia de Natal', svg: F + neve() +
      `<path class="r" d="M140 120 L250 120 L250 270 Q250 340 180 340 L110 340 Q60 340 60 300 Q60 262 110 258 L140 256 Z"/>
<rect class="r" x="126" y="80" width="138" height="50" rx="12"/>` + fofo(196, 104, 14, 8) + estrela(195, 200, 26) + coracao(110, 300, 16) +
      bengala(270, 40, .9) + `<path class="r" d="M300 330 L330 300 L360 330 L330 360 Z"/>` },
    { id: 'n_gengibre', cat: 'natal', nome: 'Bonequinho de gengibre', svg: F + neve() +
      `<path class="r" d="M200 60 C246 60 260 100 248 136 L320 150 C344 154 344 192 320 196 L262 200 L290 330 C296 356 262 366 252 342 L200 270 L148 342 C138 366 104 356 110 330 L138 200 L80 196 C56 192 56 154 80 150 L152 136 C140 100 154 60 200 60 Z"/>
<path class="l" d="M98 162 q8 8 0 16 M302 162 q-8 8 0 16 M130 330 q10 -6 18 2 M270 330 q-10 -6 -18 2"/>` + cara(200, 100, .75, 'feliz') +
      bolha(200, 170, 9) + bolha(200, 200, 9) + bolha(200, 230, 9) + `<path class="r" d="M176 140 L200 152 L224 140 L224 162 L200 152 L176 162 Z"/>` },
    { id: 'n_casa', cat: 'natal', nome: 'Casinha de gengibre', svg: F + neve() + `<path class="r" d="M0 350 Q200 330 400 350 L400 400 L0 400 Z"/>` +
      `<rect class="r" x="90" y="180" width="220" height="170"/>
<path class="r" d="M70 190 L200 70 L330 190 Q318 206 304 190 Q290 206 276 190 Q262 206 248 190 Q234 206 220 190 Q206 206 192 190 Q178 206 164 190 Q150 206 136 190 Q122 206 108 190 Q94 206 80 190 Z"/>
<rect class="r" x="250" y="90" width="30" height="60"/><path class="r" d="M170 350 L170 280 Q200 248 230 280 L230 350 Z"/>
<rect class="r" x="110" y="220" width="44" height="40" rx="6"/><rect class="r" x="246" y="220" width="44" height="40" rx="6"/>
<path class="l" d="M132 220 L132 260 M110 240 L154 240 M268 220 L268 260 M246 240 L290 240"/>` +
      bolha(120, 300, 8) + bolha(150, 320, 8) + bolha(260, 300, 8) + bolha(286, 320, 8) + coracao(200, 140, 16) + bengala(60, 220, .8) },
    { id: 'n_sinos', cat: 'natal', nome: 'Sinos de Natal', svg: F + neve() +
      `<path class="r" d="M90 300 C90 200 110 140 160 130 C210 140 230 200 230 300 Z"/><path class="r" d="M170 300 C170 200 190 140 240 130 C290 140 310 200 310 300 Z"/>
<rect class="r" x="80" y="292" width="160" height="22" rx="10"/><rect class="r" x="160" y="292" width="160" height="22" rx="10"/>
<circle class="r" cx="160" cy="326" r="14"/><circle class="r" cx="240" cy="326" r="14"/>
<path class="r" d="M200 110 C150 70 120 110 160 126 Z"/><path class="r" d="M200 110 C250 70 280 110 240 126 Z"/><circle class="r" cx="200" cy="112" r="14"/>
<path class="r" d="M194 120 L170 180 L186 176 L196 190 Z"/><path class="r" d="M206 120 L230 180 L214 176 L204 190 Z"/>` + estrela(330, 120, 16) + estrela(70, 120, 16) },
    { id: 'n_pinguim', cat: 'natal', nome: 'Pinguim com gorro', svg: F + neve() + `<path class="r" d="M0 350 Q200 320 400 350 L400 400 L0 400 Z"/>` +
      `<path class="r" d="M200 110 C290 110 300 220 290 290 Q280 350 200 352 Q120 350 110 290 C100 220 110 110 200 110 Z"/>
<path class="r" d="M200 170 C256 170 262 240 256 290 Q250 336 200 338 Q150 336 144 290 C138 240 144 170 200 170 Z"/>
<path class="r" d="M112 210 Q70 260 96 300 Q110 270 120 250 Z"/><path class="r" d="M288 210 Q330 260 304 300 Q290 270 280 250 Z"/>
<ellipse class="r" cx="166" cy="354" rx="30" ry="12"/><ellipse class="r" cx="234" cy="354" rx="30" ry="12"/>` + cara(200, 160, .9) +
      `<path class="r" d="M186 182 L214 182 L200 200 Z"/>` + gorro(200, 118, 70) + `<path class="r" d="M140 220 Q200 250 260 220 L260 240 Q200 270 140 240 Z"/>` },
    { id: 'n_coroa', cat: 'natal', nome: 'Coroa de Natal', svg: F + neve() + fofo(200, 200, 140, 18) + `<circle class="r" cx="200" cy="200" r="78"/>` +
      bolha(110, 140, 13) + bolha(290, 140, 13) + bolha(96, 230, 13) + bolha(304, 230, 13) + bolha(150, 300, 13) + bolha(250, 300, 13) + bolha(200, 86, 12) +
      `<path class="r" d="M200 318 C150 282 120 330 160 350 Z"/><path class="r" d="M200 318 C250 282 280 330 240 350 Z"/><circle class="r" cx="200" cy="322" r="15"/>
<path class="r" d="M192 334 L170 390 L186 384 L196 398 Z"/><path class="r" d="M208 334 L230 390 L214 384 L204 398 Z"/>` + coracao(200, 200, 30) },
    { id: 'n_treno', cat: 'natal', nome: 'Trenó', svg: F + estrela(50, 50, 16) + estrela(130, 70, 10) + estrela(270, 40, 12) + floco(350, 60, 18) + `<circle class="r" cx="330" cy="110" r="30"/>` +
      `<path class="r" d="M0 360 Q200 330 400 360 L400 400 L0 400 Z"/>
<path class="l" style="stroke-width:8" d="M60 330 L320 330 Q350 330 350 300"/>
<path class="l" d="M100 300 L100 330 M260 300 L260 330"/>
<path class="r" d="M70 200 L300 200 Q330 200 320 240 L300 300 L90 300 Q60 300 60 260 Z"/>` +
      presente(110, 140, 70, 60) + presente(200, 120, 80, 80) + estrela(180, 250, 22) + coracao(260, 250, 16) },

    /* ---------- Fundo do mar ---------- */
    { id: 'm_polvo', cat: 'mar', nome: 'Polvinho', svg: F + bolhas() + areia +
      [70, 120, 170, 230, 280, 330].map((x, i) => `<path class="r" d="M${200 + (x - 200) * .35} 240 C${x} 280 ${x + (i % 2 ? 26 : -26)} 320 ${x} 350 C${x + 20} 352 ${x + 26} 336 ${x + 20} 320 C${x + 10} 290 ${200 + (x - 200) * .45} 280 ${200 + (x - 200) * .45 + 10} 240 Z"/>`).join('') +
      `<path class="r" d="M100 200 C100 70 300 70 300 200 C300 250 250 262 200 262 C150 262 100 250 100 200 Z"/>` + cara(200, 190, 1.1) + bolha(150, 120, 10) + bolha(250, 130, 7) },
    { id: 'm_baleia', cat: 'mar', nome: 'Baleia', svg: F + estrela(340, 60, 16) +
      `<path class="r" d="M0 300 Q50 280 100 300 T200 300 T300 300 T400 300 L400 400 L0 400 Z"/>
<path class="r" d="M60 250 C60 150 250 140 300 210 Q330 200 360 160 Q370 210 340 240 Q370 270 360 310 Q320 270 300 270 C260 330 60 330 60 250 Z"/>
<path class="r" d="M80 270 Q170 300 260 270 Q170 330 80 270 Z"/>
<path class="l" d="M110 150 Q100 110 70 100 M110 150 Q110 100 110 80 M110 150 Q120 110 150 100"/>` + cara(140, 220, .9) + coracao(220, 120, 16) },
    { id: 'm_tartaruga', cat: 'mar', nome: 'Tartaruga', svg: F + bolhas() + areia + algas(40) + algas(350) +
      `<ellipse class="r" cx="110" cy="290" rx="40" ry="20" transform="rotate(-30 110 290)"/><ellipse class="r" cx="290" cy="290" rx="40" ry="20" transform="rotate(30 290 290)"/>
<ellipse class="r" cx="110" cy="170" rx="40" ry="20" transform="rotate(30 110 170)"/><ellipse class="r" cx="290" cy="170" rx="40" ry="20" transform="rotate(-30 290 170)"/>
<circle class="r" cx="200" cy="100" r="46"/>
<ellipse class="r" cx="200" cy="230" rx="110" ry="96"/>
<polygon class="r" points="200,180 236,204 236,250 200,274 164,250 164,204"/>
<path class="l" d="M200 180 L200 134 M236 204 L290 176 M236 250 L290 280 M200 274 L200 326 M164 250 L110 280 M164 204 L110 176"/>` + cara(200, 94, .75) },
    { id: 'm_cavalo', cat: 'mar', nome: 'Cavalo-marinho', svg: F + bolhas() + areia + algas(330) +
      `<path class="r" d="M170 80 C230 60 270 100 250 150 C240 176 230 190 236 220 C250 280 240 330 190 340 C150 346 140 306 170 296 C200 290 206 260 196 236 C180 200 150 180 160 140 C120 130 100 110 104 96 C130 100 150 96 170 80 Z"/>
<path class="r" d="M236 150 Q280 170 270 210 Q250 196 238 200 Z"/>
<path class="l" d="M200 210 Q220 214 232 206 M204 240 Q224 244 240 236 M200 270 Q220 274 240 268"/>
<path class="r" d="M170 80 L176 50 L190 74 L202 46 L212 72 L230 56 L226 84 Z"/>
<circle cx="200" cy="104" r="9" fill="#333"/><circle cx="203" cy="100" r="3.5" fill="#fff"/><ellipse class="r" cx="210" cy="130" rx="10" ry="6"/>` + coracao(80, 220, 18) },
    { id: 'm_medusa', cat: 'mar', nome: 'Medusas', svg: F + bolhas() +
      [[140, 150, 1], [280, 220, .75]].map(([x, y, s]) => `<path class="l" d="M${x - 40 * s} ${y + 20 * s} q-14 40 0 80 q14 40 0 80 M${x - 14 * s} ${y + 20 * s} q14 40 0 80 q-14 40 0 70 M${x + 14 * s} ${y + 20 * s} q-14 40 0 80 q14 40 0 70 M${x + 40 * s} ${y + 20 * s} q14 40 0 80 q-14 40 0 80"/>
<path class="r" d="M${x - 70 * s} ${y + 20 * s} C${x - 70 * s} ${y - 80 * s} ${x + 70 * s} ${y - 80 * s} ${x + 70 * s} ${y + 20 * s} Q${x + 52 * s} ${y + 36 * s} ${x + 35 * s} ${y + 20 * s} Q${x + 18 * s} ${y + 36 * s} ${x} ${y + 20 * s} Q${x - 18 * s} ${y + 36 * s} ${x - 35 * s} ${y + 20 * s} Q${x - 52 * s} ${y + 36 * s} ${x - 70 * s} ${y + 20 * s} Z"/>` + cara(x, y - 10 * s, .8 * s, s < 1 ? 'feliz' : '')).join('') + estrela(330, 80, 16) },
    { id: 'm_caranguejo', cat: 'mar', nome: 'Caranguejo', svg: F + bolhas() + areia +
      `<path class="l" style="stroke-width:10" d="M130 270 L80 320 M150 290 L110 340 M270 270 L320 320 M250 290 L290 340"/>
<path class="l" d="M130 200 Q80 170 86 120 M270 200 Q320 170 314 120"/>
<path class="r" d="M86 120 C40 110 50 50 96 60 L90 90 L112 70 C130 100 120 130 86 120 Z"/><path class="r" d="M314 120 C360 110 350 50 304 60 L310 90 L288 70 C270 100 280 130 314 120 Z"/>
<path class="l" d="M170 170 L160 120 M230 170 L240 120"/><circle class="r" cx="160" cy="112" r="18"/><circle class="r" cx="240" cy="112" r="18"/>
<circle cx="160" cy="112" r="8" fill="#333"/><circle cx="240" cy="112" r="8" fill="#333"/>
<ellipse class="r" cx="200" cy="240" rx="110" ry="74"/>
<path class="l" d="M176 250 Q200 270 224 250"/><ellipse class="r" cx="150" cy="250" rx="14" ry="9"/><ellipse class="r" cx="250" cy="250" rx="14" ry="9"/>` },
    { id: 'm_peixes', cat: 'mar', nome: 'Peixinhos e coral', svg: F + bolhas() + areia +
      `<path class="r" d="M60 360 C50 300 30 280 40 250 C60 270 66 230 76 220 C86 250 96 270 90 300 C110 280 120 260 130 270 C120 300 100 330 110 360 Z"/>
<path class="r" d="M290 360 C300 310 280 290 300 260 C316 280 320 300 330 290 C340 270 346 250 360 250 C360 290 340 320 350 360 Z"/>` +
      [[190, 150, 1], [270, 240, .7], [130, 260, .6]].map(([x, y, s]) => `<path class="r" d="M${x + 60 * s} ${y} L${x + 100 * s} ${y - 30 * s} L${x + 96 * s} ${y} L${x + 100 * s} ${y + 30 * s} Z"/>
<path class="r" d="M${x - 70 * s} ${y} C${x - 70 * s} ${y - 60 * s} ${x + 70 * s} ${y - 60 * s} ${x + 70 * s} ${y} C${x + 70 * s} ${y + 60 * s} ${x - 70 * s} ${y + 60 * s} ${x - 70 * s} ${y} Z"/>
<path class="r" d="M${x - 20 * s} ${y - 44 * s} C${x - 26 * s} ${y - 10 * s} ${x - 26 * s} ${y + 10 * s} ${x - 20 * s} ${y + 44 * s} L${x} ${y + 45 * s} C${x - 6 * s} ${y + 10 * s} ${x - 6 * s} ${y - 10 * s} ${x} ${y - 45 * s} Z"/>
<path class="r" d="M${x + 22 * s} ${y - 40 * s} C${x + 16 * s} ${y - 10 * s} ${x + 16 * s} ${y + 10 * s} ${x + 22 * s} ${y + 40 * s} L${x + 38 * s} ${y + 34 * s} C${x + 32 * s} ${y + 10 * s} ${x + 32 * s} ${y - 10 * s} ${x + 38 * s} ${y - 34 * s} Z"/>
<circle cx="${x - 42 * s}" cy="${y - 8 * s}" r="${8 * s}" fill="#333"/><circle cx="${x - 39 * s}" cy="${y - 11 * s}" r="${3 * s}" fill="#fff"/>
<path class="l" d="M${x - 58 * s} ${y + 16 * s} Q${x - 50 * s} ${y + 22 * s} ${x - 44 * s} ${y + 14 * s}"/>`).join('') },
    { id: 'm_estrela', cat: 'mar', nome: 'Estrela-do-mar e concha', svg: F + bolhas() +
      `<path class="r" d="M0 250 Q200 220 400 250 L400 400 L0 400 Z"/>` +
      `<path class="r" d="M130 160 L150 230 L226 226 L166 272 L192 344 L130 300 L68 344 L94 272 L34 226 L110 230 Z" style="stroke-linejoin:round"/>` + cara(130, 256, .6, 'feliz') +
      `<path class="r" d="M280 340 L230 250 Q290 170 350 250 Z"/>
<path class="l" d="M280 340 L256 236 M280 340 L280 220 M280 340 L304 236 M280 340 L326 250 M280 340 L236 250"/>
<path class="r" d="M262 340 L298 340 L292 356 L268 356 Z"/>` + bolha(280, 384, 8) + bolha(80, 370, 6) + bolha(360, 370, 7) + estrela(330, 120, 16) + coracao(180, 110, 16) }
  ];
  NOVOS.forEach(d => window.DESENHOS.push(d));
  if (window.CATEGORIAS) {
    window.CATEGORIAS.splice(1, 0, { id: 'natal', ic: '🎄', nome: 'Natal', falar: 'Desenhos de Natal!' });
    window.CATEGORIAS.push({ id: 'mar', ic: '🐙', nome: 'Mar', falar: 'Animais do fundo do mar!' });
  }
  const L = window.Laura;
  if (L && !L.ler('natal_visto', 0)) { L.guardar('natal_visto', 1); L.guardar('categoria', 'natal'); }
})();
