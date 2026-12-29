/* Desenhos novos para pintar (dez. 2026): dinossauros, quinta e inverno. Todos originais.
   Cada zona com class="r" pode ser pintada. viewBox 0 0 400 400 */
(function () {
  const F = '<rect class="r" x="0" y="0" width="400" height="400"/>';
  const olho = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.2}" fill="#333"/><circle cx="${x + r * .35}" cy="${y - r * .45}" r="${r * .4}" fill="#fff"/>`;
  const sorriso = (x, y, w) => `<path class="l" d="M${x - w} ${y} Q${x} ${y + w * 1.1} ${x + w} ${y}"/>`;
  const bochecha = (x, y, s) => `<ellipse class="r" cx="${x}" cy="${y}" rx="${10 * s}" ry="${6 * s}"/>`;
  const estrela = (x, y, R) => {
    const p = [];
    for (let k = 0; k < 10; k++) { const r = k % 2 ? R * .45 : R, a = -Math.PI / 2 + k * Math.PI / 5; p.push((x + Math.cos(a) * r).toFixed(1) + ',' + (y + Math.sin(a) * r).toFixed(1)); }
    return `<polygon class="r" points="${p.join(' ')}"/>`;
  };
  const coracao = (x, y, s) => `<path class="r" d="M${x} ${y + s * .9} C${x - s * 1.3} ${y + s * .1} ${x - s * .7} ${y - s * .8} ${x} ${y - s * .25} C${x + s * .7} ${y - s * .8} ${x + s * 1.3} ${y + s * .1} ${x} ${y + s * .9} Z"/>`;
  const nuvem = (x, y, s) => `<path class="r" d="M${x - 40 * s} ${y + 14 * s} Q${x - 52 * s} ${y - 8 * s} ${x - 26 * s} ${y - 10 * s} Q${x - 18 * s} ${y - 34 * s} ${x + 6 * s} ${y - 22 * s} Q${x + 30 * s} ${y - 36 * s} ${x + 36 * s} ${y - 8 * s} Q${x + 56 * s} ${y - 2 * s} ${x + 42 * s} ${y + 14 * s} Z"/>`;
  const flor = (x, y, r) => {
    let o = '';
    for (let k = 0; k < 5; k++) { const a = k * Math.PI * 2 / 5 - Math.PI / 2; o += `<circle class="r" cx="${(x + Math.cos(a) * r).toFixed(1)}" cy="${(y + Math.sin(a) * r).toFixed(1)}" r="${r * .75}"/>`; }
    return o + `<circle class="r" cx="${x}" cy="${y}" r="${r * .7}"/>`;
  };
  const floco = (x, y, r) => {
    let d = '';
    for (let k = 0; k < 6; k++) {
      const a = k * Math.PI / 3, c = Math.cos(a), s = Math.sin(a);
      d += `M${x} ${y} L${(x + c * r).toFixed(1)} ${(y + s * r).toFixed(1)} `;
      const mx = x + c * r * .55, my = y + s * r * .55;
      [1, -1].forEach(t => { const b = a + t * .7; d += `M${mx.toFixed(1)} ${my.toFixed(1)} L${(mx + Math.cos(b) * r * .32).toFixed(1)} ${(my + Math.sin(b) * r * .32).toFixed(1)} `; });
    }
    return `<path class="l" d="${d}"/>`;
  };
  const chao = (y) => `<path class="r" d="M0 ${y} Q100 ${y - 20} 200 ${y} T400 ${y} L400 400 L0 400 Z"/>`;
  const erva = (x, y) => `<path class="l" d="M${x} ${y} l-6 -16 M${x} ${y} l0 -20 M${x} ${y} l6 -16"/>`;
  const sol = (x, y, r) => {
    let d = '';
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; d += `M${(x + Math.cos(a) * r * 1.3).toFixed(1)} ${(y + Math.sin(a) * r * 1.3).toFixed(1)} L${(x + Math.cos(a) * r * 1.7).toFixed(1)} ${(y + Math.sin(a) * r * 1.7).toFixed(1)} `; }
    return `<circle class="r" cx="${x}" cy="${y}" r="${r}"/><path class="l" d="${d}"/>`;
  };

  const NOVOS = [
    /* ---------- Dinossauros ---------- */
    { id: 'd_rex', cat: 'dinos', nome: 'Dino amigo', svg: F + sol(330, 70, 28) + nuvem(110, 70, 1) + chao(330) +
      `<path class="r" d="M120 330 L120 250 Q90 240 70 270 Q60 250 80 230 Q100 210 130 215 L150 170 Q140 100 200 90 Q270 85 280 140 Q285 175 250 185 L230 190 L240 230 Q300 250 310 330 Z"/>
<path class="r" d="M250 185 Q275 200 290 190 Q300 175 280 165 Z"/>
<path class="r" d="M235 225 Q255 230 262 220 L258 210 Q245 214 238 210 Z"/>
<path class="r" d="M160 330 L160 300 L190 300 L190 330 Z"/><path class="r" d="M240 330 L240 300 L270 300 L270 330 Z"/>
<path class="r" d="M175 120 l10 -26 l12 22 Z"/><path class="r" d="M150 150 l-8 -24 l22 12 Z"/>
<path class="r" d="M175 260 Q210 240 245 262 Q230 300 190 296 Z"/>` + olho(235, 125, 9) + sorriso(255, 155, 14) + bochecha(212, 150, .9) + erva(40, 360) + erva(360, 365) + flor(350, 300, 9) },
    { id: 'd_diplo', cat: 'dinos', nome: 'Dino pescoço comprido', svg: F + nuvem(300, 60, .9) + chao(320) +
      `<path class="r" d="M60 300 Q70 220 160 220 L230 220 Q260 220 270 190 L290 100 Q295 70 320 72 Q350 76 345 100 L335 110 Q320 112 312 110 L300 200 Q295 250 260 270 L330 300 Q300 315 250 296 Q240 310 230 300 Z"/>
<path class="r" d="M90 290 L90 340 L120 340 L120 280 Z"/><path class="r" d="M140 290 L140 345 L170 345 L170 285 Z"/><path class="r" d="M200 290 L200 345 L230 345 L230 285 Z"/>
<circle class="r" cx="150" cy="250" r="14"/><circle class="r" cx="190" cy="242" r="10"/><circle class="r" cx="120" cy="256" r="9"/>
<path class="r" d="M60 300 Q30 300 10 330 Q40 320 70 315 Z"/>` + olho(325, 88, 7) + sorriso(334, 102, 7) +
      `<path class="r" d="M30 330 Q40 250 60 330 Z"/><circle class="r" cx="45" cy="250" r="26"/>` + flor(360, 350, 10) + erva(260, 370) },
    { id: 'd_tri', cat: 'dinos', nome: 'Tricer\u00e1tops', svg: F + sol(70, 70, 24) + chao(320) +
      `<path class="r" d="M90 300 Q80 200 190 190 L250 190 Q270 160 300 150 Q360 150 370 210 Q372 250 330 262 L300 270 Q300 300 280 310 Z"/>
<path class="r" d="M260 190 Q250 120 300 110 Q350 120 360 170 Q330 150 300 150 Q275 160 260 190 Z"/>
<path class="r" d="M300 150 L296 100 L310 148 Z"/><path class="r" d="M335 160 L360 118 L348 166 Z"/><path class="r" d="M362 212 L392 212 L366 224 Z"/>
<path class="r" d="M120 300 L120 345 L150 345 L150 295 Z"/><path class="r" d="M240 300 L240 345 L270 345 L270 295 Z"/>
<path class="r" d="M90 290 Q50 290 30 260 Q60 270 92 270 Z"/>
<path class="r" d="M150 220 Q170 205 190 220 Q170 235 150 220 Z"/><path class="r" d="M200 240 Q220 225 240 240 Q220 255 200 240 Z"/>` + olho(318, 196, 8) + sorriso(342, 240, 10) + bochecha(300, 228, .8) + flor(40, 350, 10) + flor(370, 360, 9) },
    { id: 'd_ovo', cat: 'dinos', nome: 'Dino beb\u00e9 a nascer', svg: F + estrela(70, 70, 22) + estrela(330, 80, 18) + coracao(200, 60, 20) + chao(320) +
      `<path class="r" d="M90 300 Q100 120 200 110 Q300 120 310 300 Q200 380 90 300 Z"/>
<path class="r" d="M120 200 Q140 120 200 120 Q260 120 280 200 L260 180 L240 205 L220 180 L200 205 L180 180 L160 205 L140 180 Z"/>
<path class="r" d="M150 200 Q150 150 200 148 Q250 150 250 200 Z"/>
<circle class="r" cx="130" cy="260" r="14"/><circle class="r" cx="270" cy="250" r="12"/><circle class="r" cx="200" cy="300" r="16"/>
<path class="r" d="M90 230 L60 210 Q50 230 70 240 Z"/><path class="r" d="M310 230 L340 210 Q350 230 330 240 Z"/>` + olho(180, 176, 7) + olho(220, 176, 7) + sorriso(200, 190, 8) + erva(40, 360) + erva(360, 360) },
    { id: 'd_ptero', cat: 'dinos', nome: 'Dino que voa', svg: F + nuvem(80, 300, 1) + nuvem(320, 320, .8) + sol(320, 80, 26) +
      `<path class="r" d="M200 170 Q120 90 30 120 Q90 150 110 200 Q150 190 200 210 Z"/>
<path class="r" d="M200 170 Q280 90 370 120 Q310 150 290 200 Q250 190 200 210 Z"/>
<ellipse class="r" cx="200" cy="200" rx="34" ry="44"/>
<path class="r" d="M180 165 Q200 120 230 140 L290 130 L235 160 Q225 175 205 172 Z"/>
<path class="r" d="M186 150 L170 110 L196 140 Z"/>
<path class="r" d="M185 240 L178 262 L194 250 Z"/><path class="r" d="M215 240 L222 262 L206 250 Z"/>` + olho(210, 150, 6) + estrela(60, 220, 14) + estrela(340, 220, 12) },
    { id: 'd_vulcao', cat: 'dinos', nome: 'Vulc\u00e3o e dinossauros', svg: F + nuvem(70, 60, .8) +
      `<path class="r" d="M100 300 L170 110 L230 110 L300 300 Z"/>
<path class="r" d="M170 110 Q160 60 190 70 Q200 30 220 60 Q250 50 230 110 Z"/>
<path class="r" d="M180 112 Q190 150 175 180 Q200 160 205 112 Z"/><path class="r" d="M215 112 Q230 170 225 200 Q245 160 228 112 Z"/>` + chao(300) +
      `<path class="r" d="M30 360 Q30 320 70 318 L80 300 Q90 280 108 290 Q115 305 100 318 Q120 330 118 360 Z"/>
<path class="r" d="M280 360 Q285 320 320 320 Q330 300 350 290 Q372 290 370 310 Q360 325 345 322 Q370 340 368 360 Z"/>` + olho(98, 298, 4) + olho(358, 302, 4) + flor(200, 360, 12) + erva(160, 380) + erva(250, 380) + estrela(340, 60, 16) },

    /* ---------- Quinta ---------- */
    { id: 'q_vaca', cat: 'quinta', nome: 'Vaca simp\u00e1tica', svg: F + sol(340, 60, 24) + chao(310) +
      `<path class="r" d="M90 300 L90 200 Q90 160 140 160 L260 160 Q300 160 300 200 L300 300 Z"/>
<path class="r" d="M120 180 Q150 170 160 200 Q150 230 120 220 Z"/><path class="r" d="M230 240 Q260 220 280 250 Q260 280 235 270 Z"/>
<path class="r" d="M110 300 L110 345 L140 345 L140 300 Z"/><path class="r" d="M250 300 L250 345 L280 345 L280 300 Z"/>
<path class="r" d="M60 120 Q60 70 110 70 Q160 70 160 120 Q160 170 110 175 Q60 170 60 120 Z"/>
<ellipse class="r" cx="110" cy="150" rx="40" ry="24"/>
<path class="r" d="M70 80 Q50 60 60 50 Q75 60 80 74 Z"/><path class="r" d="M150 80 Q170 60 160 50 Q145 60 140 74 Z"/>
<path class="r" d="M60 100 Q35 95 30 110 Q45 118 62 112 Z"/><path class="r" d="M160 100 Q185 95 190 110 Q175 118 158 112 Z"/>
<path class="r" d="M195 300 Q210 330 225 300 Z"/><path class="l" d="M300 200 Q330 210 325 250"/>` + olho(92, 112, 7) + olho(128, 112, 7) + `<ellipse cx="98" cy="150" rx="5" ry="7" fill="#333"/><ellipse cx="122" cy="150" rx="5" ry="7" fill="#333"/>` + flor(350, 350, 10) + erva(40, 360) },
    { id: 'q_porco', cat: 'quinta', nome: 'Porquinho', svg: F + nuvem(320, 70, .9) + chao(320) +
      `<ellipse class="r" cx="220" cy="250" rx="120" ry="80"/>
<circle class="r" cx="120" cy="190" r="70"/>
<path class="r" d="M70 140 L60 100 L100 125 Z"/><path class="r" d="M160 130 L180 95 L180 140 Z"/>
<ellipse class="r" cx="100" cy="210" rx="34" ry="24"/>
<path class="r" d="M150 310 L150 345 L180 345 L180 310 Z"/><path class="r" d="M270 310 L270 345 L300 345 L300 310 Z"/>
<path class="l" d="M340 240 q20 -10 10 -25 q-12 -10 -14 8 q0 14 14 10"/>
<path class="r" d="M200 360 Q240 340 290 360 Q240 390 200 360 Z"/>` + `<ellipse cx="90" cy="210" rx="5" ry="8" fill="#333"/><ellipse cx="112" cy="210" rx="5" ry="8" fill="#333"/>` + olho(100, 168, 7) + olho(140, 170, 7) + bochecha(150, 205, .9) + coracao(300, 150, 22) + flor(50, 360, 10) },
    { id: 'q_galinha', cat: 'quinta', nome: 'Galinha e pintainhos', svg: F + sol(70, 70, 24) + chao(320) +
      `<path class="r" d="M120 300 Q90 220 140 180 Q130 130 170 120 Q210 115 215 160 Q280 150 300 200 Q330 190 330 230 Q320 300 230 310 Z"/>
<path class="r" d="M165 120 Q160 95 175 98 Q180 85 192 95 Q205 90 200 115 Z"/>
<path class="r" d="M140 150 L120 158 L140 166 Z"/><path class="r" d="M150 172 Q140 190 155 192 Q160 180 156 170 Z"/>
<path class="r" d="M200 230 Q240 200 280 240 Q240 270 200 230 Z"/>
<path class="l" d="M180 310 L175 335 M175 335 l-8 6 M175 335 l8 6 M240 310 L245 335 M245 335 l-8 6 M245 335 l8 6"/>
<circle class="r" cx="320" cy="320" r="24"/><circle class="r" cx="320" cy="288" r="16"/><path class="r" d="M336 286 L348 290 L336 294 Z"/>
<circle class="r" cx="70" cy="330" r="22"/><circle class="r" cx="72" cy="300" r="15"/><path class="r" d="M56 298 L44 302 L56 306 Z"/>` + olho(165, 142, 6) + olho(322, 284, 3.5) + olho(68, 296, 3.5) + erva(370, 380) },
    { id: 'q_celeiro', cat: 'quinta', nome: 'O celeiro', svg: F + nuvem(320, 60, .9) + sol(70, 70, 24) + chao(320) +
      `<path class="r" d="M90 330 L90 180 L200 110 L310 180 L310 330 Z"/>
<path class="r" d="M70 190 L200 95 L330 190 L310 200 L200 125 L90 200 Z"/>
<path class="r" d="M160 330 L160 230 L240 230 L240 330 Z"/>
<path class="l" d="M160 230 L240 330 M240 230 L160 330"/>
<circle class="r" cx="200" cy="175" r="22"/><path class="l" d="M200 153 L200 197 M178 175 L222 175"/>
<path class="r" d="M110 240 L140 240 L140 270 L110 270 Z"/><path class="r" d="M260 240 L290 240 L290 270 L260 270 Z"/>
<path class="r" d="M330 330 L330 250 Q350 225 370 250 L370 330 Z"/>
<path class="l" d="M20 330 L20 290 M50 330 L50 290 M10 300 L60 300 M10 318 L60 318"/>` + flor(360, 370, 10) + flor(40, 370, 9) },
    { id: 'q_trator', cat: 'quinta', nome: 'Trator', svg: F + sol(330, 70, 26) + nuvem(110, 70, .9) + chao(320) +
      `<path class="r" d="M90 290 L90 220 L210 220 L210 140 L300 140 L310 220 L340 230 L340 290 Z"/>
<path class="r" d="M225 155 L285 155 L292 215 L225 215 Z"/>
<path class="r" d="M110 220 L110 190 L125 190 L125 220 Z"/><path class="r" d="M103 186 L132 186 L132 180 L103 180 Z"/>
<circle class="r" cx="270" cy="300" r="56"/><circle class="r" cx="270" cy="300" r="24"/>
<circle class="r" cx="125" cy="310" r="36"/><circle class="r" cx="125" cy="310" r="14"/>
<path class="l" d="M270 244 L270 356 M214 300 L326 300"/>` + estrela(60, 200, 14) + erva(370, 370) + erva(30, 370) },
    { id: 'q_ovelha', cat: 'quinta', nome: 'Ovelha fofinha', svg: F + nuvem(80, 70, .8) + nuvem(310, 60, .8) + chao(320) +
      `<path class="r" d="M110 270 Q80 250 100 220 Q80 190 115 175 Q120 140 160 150 Q180 120 215 140 Q250 125 265 160 Q300 160 300 195 Q325 215 300 245 Q310 280 270 285 Q250 310 215 295 Q190 315 160 295 Q120 305 110 270 Z"/>
<path class="r" d="M140 290 L140 340 L160 340 L160 295 Z"/><path class="r" d="M240 290 L240 340 L260 340 L260 295 Z"/>
<ellipse class="r" cx="300" cy="200" rx="38" ry="46"/>
<path class="r" d="M265 175 Q240 170 240 186 Q255 192 268 188 Z"/><path class="r" d="M335 175 Q360 170 360 186 Q345 192 332 188 Z"/>
<path class="r" d="M275 160 Q300 135 325 160 Q300 170 275 160 Z"/>` + olho(288, 196, 6) + olho(312, 196, 6) + sorriso(300, 220, 8) + bochecha(280, 214, .6) + bochecha(320, 214, .6) + flor(60, 360, 10) + flor(360, 360, 10) },

    /* ---------- Inverno ---------- */
    { id: 'i_boneco', cat: 'inverno', nome: 'Boneco de neve', svg: F + floco(60, 60, 22) + floco(340, 70, 18) + floco(320, 200, 14) + chao(330) +
      `<circle class="r" cx="200" cy="280" r="80"/><circle class="r" cx="200" cy="160" r="56"/>
<path class="r" d="M150 110 L250 110 L240 102 L230 50 L170 50 L160 102 Z"/><path class="r" d="M140 110 L260 110 L260 122 L140 122 Z"/>
<path class="r" d="M150 205 Q200 225 250 205 L252 222 Q200 240 148 222 Z"/><path class="r" d="M225 220 L240 270 L262 266 L244 218 Z"/>
<path class="r" d="M200 170 L240 180 L200 184 Z"/>
<circle class="r" cx="200" cy="260" r="9"/><circle class="r" cx="200" cy="295" r="9"/>
<path class="l" d="M125 250 L70 210 M85 220 L70 200 M140 250 Q170 240 140 250 M275 250 L330 210 M315 220 L330 200"/>` + olho(182, 150, 6) + olho(218, 150, 6) + `<circle cx="180" cy="190" r="3" fill="#333"/><circle cx="190" cy="196" r="3" fill="#333"/><circle cx="200" cy="198" r="3" fill="#333"/><circle cx="210" cy="196" r="3" fill="#333"/><circle cx="220" cy="190" r="3" fill="#333"/>` },
    { id: 'i_pinguim', cat: 'inverno', nome: 'Pinguim com cachecol', svg: F + floco(70, 70, 20) + floco(330, 60, 22) + chao(330) +
      `<path class="r" d="M200 80 Q290 90 290 220 Q290 330 200 330 Q110 330 110 220 Q110 90 200 80 Z"/>
<path class="r" d="M200 140 Q260 150 255 230 Q250 310 200 312 Q150 310 145 230 Q140 150 200 140 Z"/>
<path class="r" d="M112 200 Q70 240 90 280 Q110 260 120 240 Z"/><path class="r" d="M288 200 Q330 240 310 280 Q290 260 280 240 Z"/>
<path class="r" d="M140 175 Q200 200 260 175 L262 195 Q200 222 138 195 Z"/><path class="r" d="M230 195 L245 250 L265 245 L250 192 Z"/>
<path class="r" d="M188 150 L212 150 L200 166 Z"/>
<path class="r" d="M160 330 Q170 350 195 340 Z"/><path class="r" d="M240 330 Q230 350 205 340 Z"/>
<path class="r" d="M150 100 Q200 50 250 100 Q200 90 150 100 Z"/><circle class="r" cx="200" cy="58" r="12"/>` + olho(180, 130, 7) + olho(220, 130, 7) + bochecha(168, 152, .7) + bochecha(232, 152, .7) },
    { id: 'i_casa', cat: 'inverno', nome: 'Casa com neve', svg: F + floco(50, 60, 18) + floco(200, 40, 14) + `<circle class="r" cx="340" cy="70" r="30"/>` + chao(320) +
      `<path class="r" d="M80 330 L80 200 L320 200 L320 330 Z"/>
<path class="r" d="M60 210 L200 100 L340 210 Z"/>
<path class="r" d="M60 210 Q80 190 110 196 Q140 170 170 160 Q200 120 230 160 Q270 170 290 196 Q320 192 340 210 L340 220 L60 220 Z"/>
<path class="r" d="M250 140 L250 100 L280 100 L280 162 Z"/><path class="r" d="M244 96 L286 96 Q285 84 265 84 Q245 84 244 96 Z"/>
<path class="r" d="M175 330 L175 260 Q200 240 225 260 L225 330 Z"/>
<path class="r" d="M105 240 L150 240 L150 285 L105 285 Z"/><path class="r" d="M250 240 L295 240 L295 285 L250 285 Z"/>
<path class="l" d="M127 240 L127 285 M105 262 L150 262 M272 240 L272 285 M250 262 L295 262"/>
<circle cx="216" cy="295" r="4" fill="#333"/><path class="r" d="M30 330 L50 270 L70 330 Z"/><path class="r" d="M335 330 L360 260 L385 330 Z"/>` },
    { id: 'i_urso', cat: 'inverno', nome: 'Urso polar', svg: F + floco(60, 60, 20) + floco(340, 80, 20) + `<path class="r" d="M0 300 Q200 270 400 300 L400 400 L0 400 Z"/>` +
      `<ellipse class="r" cx="230" cy="260" rx="120" ry="70"/>
<circle class="r" cx="120" cy="200" r="62"/>
<circle class="r" cx="80" cy="148" r="18"/><circle class="r" cx="160" cy="148" r="18"/><circle class="r" cx="80" cy="148" r="8"/><circle class="r" cx="160" cy="148" r="8"/>
<ellipse class="r" cx="110" cy="222" rx="30" ry="20"/>
<path class="r" d="M140 310 L140 350 L180 350 L180 305 Z"/><path class="r" d="M280 310 L280 350 L320 350 L320 305 Z"/>` + `<ellipse cx="110" cy="214" rx="10" ry="7" fill="#333"/>` + olho(96, 190, 6) + olho(140, 190, 6) + sorriso(110, 232, 8) + bochecha(78, 216, .7) + estrela(320, 170, 16) },
    { id: 'i_chocolate', cat: 'inverno', nome: 'Chocolate quente', svg: F + floco(60, 70, 18) + floco(340, 60, 18) + coracao(320, 200, 22) +
      `<path class="r" d="M100 170 L300 170 L280 330 Q275 350 255 350 L145 350 Q125 350 120 330 Z"/>
<path class="r" d="M296 200 Q360 200 350 260 Q340 300 285 290 L289 268 Q325 270 328 250 Q332 222 293 224 Z"/>
<ellipse class="r" cx="200" cy="170" rx="100" ry="20"/>
<circle class="r" cx="160" cy="160" r="20"/><circle class="r" cx="200" cy="150" r="22"/><circle class="r" cx="240" cy="160" r="20"/>
<path class="l" d="M160 120 q-12 -20 0 -40 q12 -20 0 -40 M200 115 q-12 -20 0 -40 M240 120 q-12 -20 0 -40 q12 -20 0 -40"/>
<path class="r" d="M70 350 L330 350 Q330 372 300 372 L100 372 Q70 372 70 350 Z"/>` + olho(178, 250, 7) + olho(222, 250, 7) + sorriso(200, 275, 12) + bochecha(160, 272, .8) + bochecha(240, 272, .8) },
    { id: 'i_treno', cat: 'inverno', nome: 'Tren\u00f3 na neve', svg: F + floco(60, 60, 18) + floco(200, 50, 14) + floco(340, 70, 20) + `<path class="r" d="M0 260 Q200 200 400 280 L400 400 L0 400 Z"/>` +
      `<path class="r" d="M90 280 L300 260 L310 220 L100 240 Z"/>
<path class="l" d="M80 320 Q60 320 70 300 L330 280 Q350 278 345 260 M120 290 L120 318 M280 276 L280 304"/>
<circle class="r" cx="180" cy="200" r="36"/><path class="r" d="M150 240 Q180 220 210 240 L212 250 L150 254 Z"/>
<path class="r" d="M144 190 Q180 140 216 190 Q180 176 144 190 Z"/><circle class="r" cx="180" cy="150" r="10"/>
<path class="r" d="M150 210 Q180 222 210 210 L210 222 Q180 234 150 222 Z"/>` + olho(168, 196, 5) + olho(192, 196, 5) + estrela(320, 170, 16) + coracao(80, 180, 18) }
  ];
  NOVOS.forEach(d => window.DESENHOS.push(d));
  if (window.CATEGORIAS) {
    window.CATEGORIAS.splice(1, 0, { id: 'inverno', ic: '\u2603\ufe0f', nome: 'Inverno', falar: 'Desenhos de inverno, com neve!', novo: 1 });
    window.CATEGORIAS.splice(2, 0, { id: 'dinos', ic: '\ud83e\udd95', nome: 'Dinossauros', falar: 'Dinossauros amigos!', novo: 1 });
    window.CATEGORIAS.push({ id: 'quinta', ic: '\ud83d\udc2e', nome: 'Quinta', falar: 'Os animais da quinta!', novo: 1 });
  }
  const L = window.Laura;
  if (L && !L.ler('dinos_visto', 0)) { L.guardar('dinos_visto', 1); L.guardar('categoria', 'inverno'); }
})();
