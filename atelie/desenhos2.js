/* Mais desenhos para pintar (todos originais, inspirados em temas que as crianças adoram).
   Cada zona com class="r" pode ser pintada. viewBox 0 0 400 400 */
(function () {
  const F = '<rect class="r" x="0" y="0" width="400" height="400"/>';
  const olhos = (x, y, d, r) => {
    r = r || 9; let s = '';
    [x - d, x + d].forEach(cx => { s += `<ellipse cx="${cx}" cy="${y}" rx="${r}" ry="${r * 1.2}" fill="#333"/><circle cx="${cx + r * .35}" cy="${y - r * .45}" r="${r * .38}" fill="#fff"/>`; });
    return s;
  };
  const boca = (x, y, w) => { w = w || 10; return `<path class="l" d="M${x - w} ${y} Q${x} ${y + w} ${x + w} ${y}"/>`; };
  const bochechas = (x, y, d, r) => { r = r || 10; return `<ellipse class="r" cx="${x - d}" cy="${y}" rx="${r}" ry="${r * .65}"/><ellipse class="r" cx="${x + d}" cy="${y}" rx="${r}" ry="${r * .65}"/>`; };
  const estrela = (x, y, R) => {
    const p = [];
    for (let k = 0; k < 10; k++) { const r = k % 2 ? R * .45 : R, a = -Math.PI / 2 + k * Math.PI / 5; p.push((x + Math.cos(a) * r).toFixed(1) + ',' + (y + Math.sin(a) * r).toFixed(1)); }
    return `<polygon class="r" points="${p.join(' ')}"/>`;
  };
  const coracao = (x, y, s) => `<path class="r" d="M${x} ${y + s * .9} C${x - s * 1.3} ${y + s * .1} ${x - s * .7} ${y - s * .8} ${x} ${y - s * .25} C${x + s * .7} ${y - s * .8} ${x + s * 1.3} ${y + s * .1} ${x} ${y + s * .9} Z"/>`;
  const nota = (x, y) => `<ellipse class="r" cx="${x}" cy="${y}" rx="12" ry="9" transform="rotate(-20 ${x} ${y})"/><path class="l" d="M${x + 11} ${y - 3} L${x + 11} ${y - 48} Q${x + 26} ${y - 40} ${x + 30} ${y - 26}"/>`;
  // forma fofinha (contorno aos caracóis), útil para peluches e nuvens
  const fofo = (cx, cy, r, n) => {
    let d = '';
    for (let i = 0; i < n; i++) {
      const a0 = i / n * 2 * Math.PI, a1 = (i + 1) / n * 2 * Math.PI, am = (a0 + a1) / 2;
      const p0 = [cx + Math.cos(a0) * r, cy + Math.sin(a0) * r], p1 = [cx + Math.cos(a1) * r, cy + Math.sin(a1) * r], c = [cx + Math.cos(am) * r * 1.2, cy + Math.sin(am) * r * 1.2];
      d += (i ? '' : `M${p0[0].toFixed(1)} ${p0[1].toFixed(1)} `) + `Q${c[0].toFixed(1)} ${c[1].toFixed(1)} ${p1[0].toFixed(1)} ${p1[1].toFixed(1)} `;
    }
    return `<path class="r" d="${d}Z"/>`;
  };
  // rapariga (cabeça e ombros) desenhada à volta de (0,0); tipo de cabelo: longo, rabos, carrapitos, curto
  const rapariga = (x, y, s, tipo, corpo) => {
    corpo = corpo || 230;
    let atras = '';
    if (tipo === 'longo') atras = '<path class="r" d="M-80 10 C-95 -95 95 -95 80 10 L98 160 L-98 160 Z"/>';
    if (tipo === 'rabos') atras = '<ellipse class="r" cx="-82" cy="50" rx="28" ry="72" transform="rotate(12 -82 50)"/><ellipse class="r" cx="82" cy="50" rx="28" ry="72" transform="rotate(-12 82 50)"/><circle class="r" cx="-66" cy="-22" r="12"/><circle class="r" cx="66" cy="-22" r="12"/>';
    if (tipo === 'carrapitos') atras = '<circle class="r" cx="-52" cy="-56" r="30"/><circle class="r" cx="52" cy="-56" r="30"/>';
    if (tipo === 'curto') atras = '<path class="r" d="M-74 40 C-92 -86 92 -86 74 40 Z"/>';
    return `<g transform="translate(${x} ${y}) scale(${s})">${atras}
<path class="r" d="M-82 ${corpo} L-74 118 C-66 86 66 86 74 118 L82 ${corpo} Z"/>
<rect class="r" x="-13" y="48" width="26" height="44"/>
<circle class="r" cx="0" cy="0" r="60"/>
<path class="r" d="M-62 -2 C-62 -72 62 -72 62 -2 C42 -30 22 -18 4 -42 C-12 -18 -40 -30 -62 -2 Z"/>
${olhos(0, 10, 22, 8)}${bochechas(0, 30, 36, 9)}${boca(0, 34, 9)}
${estrela(40, -44, 11)}</g>`;
  };

  const NOVOS = [
  /* ---------- Estrelas pop ---------- */
  { id: 'cantora', cat: 'pop', nome: 'Cantora', svg: F + estrela(56, 60, 24) + estrela(345, 66, 18) + estrela(345, 300, 20) + nota(48, 270) + nota(320, 190) +
    rapariga(190, 160, 1.1, 'longo') +
    `<path class="r" d="M246 290 C276 300 292 288 290 262 L272 258 C272 272 264 280 250 276 Z"/>
<rect class="r" x="266" y="208" width="18" height="70" rx="7" transform="rotate(18 275 243)"/>
<circle class="r" cx="266" cy="206" r="20"/><circle class="r" cx="282" cy="268" r="16"/>` },
  { id: 'banda', cat: 'pop', nome: 'Banda', svg: F + `<rect class="r" x="0" y="320" width="400" height="80"/>` + estrela(200, 40, 22) + estrela(60, 50, 14) + estrela(340, 50, 14) + coracao(120, 90, 16) + coracao(280, 90, 16) +
    rapariga(92, 200, .72, 'rabos') + rapariga(308, 200, .72, 'carrapitos') + rapariga(200, 182, .82, 'curto') },
  { id: 'palco', cat: 'pop', nome: 'Palco', svg: F +
    `<polygon class="r" points="150,40 250,40 330,320 70,320"/>
<rect class="r" x="0" y="320" width="400" height="80"/>
<path class="r" d="M0 0 L120 0 C96 120 126 240 70 400 L0 400 Z"/><path class="r" d="M400 0 L280 0 C304 120 274 240 330 400 L400 400 Z"/>
<path class="r" d="M0 0 L400 0 L400 50 Q350 84 300 50 Q250 84 200 50 Q150 84 100 50 Q50 84 0 50 Z"/>
<path class="l" d="M200 318 L200 200"/><ellipse class="r" cx="200" cy="322" rx="36" ry="9"/>
<rect class="r" x="186" y="160" width="28" height="46" rx="14"/>` + estrela(200, 118, 26) + coracao(146, 260, 18) + coracao(256, 250, 14) + nota(150, 180) },
  { id: 'microfone', cat: 'pop', nome: 'Microfone', svg: F + estrela(60, 60, 20) + estrela(340, 80, 16) + estrela(64, 320, 14) + nota(320, 300) + nota(70, 200) +
    `<path class="r" d="M155 243 L245 243 L222 378 Q200 392 178 378 Z"/>
<circle class="r" cx="200" cy="140" r="85"/>
<path class="l" d="M122 110 L278 110 M117 145 L283 145 M125 180 L275 180 M160 66 L160 214 M200 56 L200 224 M240 66 L240 214"/>
<rect class="r" x="138" y="212" width="124" height="34" rx="12"/>` + coracao(200, 228, 11) },
  { id: 'bastao', cat: 'pop', nome: 'Bastão de luz', svg: F + estrela(50, 70, 16) + estrela(350, 60, 20) + estrela(330, 330, 16) + estrela(70, 330, 18) +
    `<rect class="r" x="178" y="222" width="44" height="160" rx="18"/>
<circle class="r" cx="200" cy="262" r="8"/><circle class="r" cx="200" cy="294" r="8"/>
<rect class="r" x="166" y="204" width="68" height="26" rx="9"/>
<circle class="r" cx="200" cy="124" r="92"/>` + coracao(200, 130, 46) + estrela(146, 82, 10) + estrela(258, 176, 10) },
  { id: 'guitarra', cat: 'pop', nome: 'Guitarra', svg: F + estrela(70, 70, 18) + estrela(330, 90, 22) + nota(320, 270) + nota(60, 250) +
    `<path class="r" d="M186 20 L222 20 L228 66 L180 66 Z"/>
<circle class="r" cx="176" cy="32" r="7"/><circle class="r" cx="232" cy="32" r="7"/><circle class="r" cx="174" cy="54" r="7"/><circle class="r" cx="234" cy="54" r="7"/>
<rect class="r" x="191" y="64" width="26" height="176"/>
<path class="r" d="M204 222 C150 200 108 240 130 285 C100 322 130 386 204 380 C278 386 308 322 278 285 C300 240 258 200 204 222 Z"/>
<rect class="r" x="178" y="262" width="52" height="16" rx="5"/><rect class="r" x="178" y="296" width="52" height="16" rx="5"/><rect class="r" x="172" y="332" width="64" height="14" rx="5"/>` + estrela(150, 330, 13) +
    `<path class="l" style="stroke-width:1.5" d="M198 66 L198 340 M204 66 L204 340 M210 66 L210 340"/>` },

  /* ---------- Espaço ---------- */
  { id: 'extraterrestre', cat: 'espaco', nome: 'Extraterrestre', svg: F + estrela(50, 50, 16) + estrela(350, 40, 12) + estrela(340, 330, 18) + estrela(60, 320, 12) +
    `<path class="l" d="M170 110 L148 48 M230 110 L252 48"/><circle class="r" cx="146" cy="44" r="15"/><circle class="r" cx="254" cy="44" r="15"/>
<ellipse class="r" cx="160" cy="372" rx="30" ry="15"/><ellipse class="r" cx="240" cy="372" rx="30" ry="15"/>
<ellipse class="r" cx="200" cy="300" rx="82" ry="74"/><ellipse class="r" cx="200" cy="316" rx="46" ry="42"/>
<ellipse class="r" cx="120" cy="290" rx="18" ry="40" transform="rotate(30 120 290)"/><ellipse class="r" cx="280" cy="290" rx="18" ry="40" transform="rotate(-30 280 290)"/>
<ellipse class="r" cx="200" cy="172" rx="108" ry="86"/>
<circle class="r" cx="134" cy="122" r="11"/><circle class="r" cx="262" cy="126" r="8"/><circle class="r" cx="244" cy="104" r="6"/>` +
    olhos(200, 170, 44, 18) + bochechas(200, 210, 74, 12) + `<path class="r" d="M178 218 Q200 246 222 218 Z"/>` },
  { id: 'disco', cat: 'espaco', nome: 'Disco voador', svg: F + estrela(50, 50, 16) + estrela(340, 50, 20) + estrela(60, 200, 10) + estrela(350, 220, 12) +
    `<polygon class="r" points="160,240 240,240 310,400 90,400"/>
<ellipse class="r" cx="200" cy="232" rx="62" ry="16"/>
<path class="r" d="M120 178 C120 66 280 66 280 178 Z"/>
<path class="l" d="M186 102 L176 80 M214 102 L224 80"/><circle class="r" cx="175" cy="76" r="7"/><circle class="r" cx="225" cy="76" r="7"/>
<circle class="r" cx="200" cy="132" r="34"/>` + olhos(200, 130, 14, 7) + boca(200, 146, 7) +
    `<ellipse class="r" cx="200" cy="198" rx="156" ry="40"/>
<circle class="r" cx="100" cy="204" r="10"/><circle class="r" cx="150" cy="216" r="10"/><circle class="r" cx="200" cy="220" r="10"/><circle class="r" cx="250" cy="216" r="10"/><circle class="r" cx="300" cy="204" r="10"/>` },
  { id: 'foguetao', cat: 'espaco', nome: 'Foguetão', svg: F + estrela(60, 60, 18) + estrela(340, 110, 14) + estrela(70, 260, 12) + estrela(330, 330, 16) +
    `<circle class="r" cx="330" cy="40" r="22"/>
<path class="r" d="M162 298 Q200 412 238 298 Z"/><path class="r" d="M180 298 Q200 370 220 298 Z"/>
<path class="r" d="M156 226 L106 300 L106 334 L160 300 Z"/><path class="r" d="M244 226 L294 300 L294 334 L240 300 Z"/>
<path class="r" d="M200 36 C262 100 262 222 246 302 L154 302 C138 222 138 100 200 36 Z"/>
<path class="r" d="M200 36 C228 62 240 88 245 110 L155 110 C160 88 172 62 200 36 Z"/>
<rect class="r" x="152" y="248" width="96" height="18"/>
<circle class="r" cx="200" cy="172" r="34"/><circle class="r" cx="200" cy="172" r="22"/>
<path class="r" d="M188 302 L212 302 L212 340 L188 340 Z"/>` },
  { id: 'planeta', cat: 'espaco', nome: 'Planeta', svg: F + estrela(50, 50, 18) + estrela(350, 60, 14) + estrela(50, 350, 14) + estrela(340, 340, 20) +
    `<circle class="r" cx="80" cy="140" r="20"/><circle class="r" cx="320" cy="140" r="14"/>
<path class="r" d="M50 200 C50 140 350 140 350 200 C330 172 70 172 50 200 Z"/>
<circle class="r" cx="200" cy="200" r="100"/>
<path class="r" d="M112 156 Q200 176 288 156 L296 176 Q200 196 104 176 Z"/>
<path class="r" d="M106 236 Q200 254 294 236 L284 258 Q200 274 116 258 Z"/>` +
    olhos(200, 206, 30, 10) + bochechas(200, 228, 56, 11) + boca(200, 226, 10) +
    `<path class="r" d="M50 200 C50 292 350 292 350 200 C330 250 70 250 50 200 Z"/>` },
  { id: 'astronauta', cat: 'espaco', nome: 'Astronauta', svg: F + estrela(50, 60, 16) + estrela(350, 50, 18) + estrela(50, 330, 14) + estrela(350, 330, 14) +
    `<rect class="r" x="122" y="196" width="156" height="140" rx="22"/>
<rect class="r" x="150" y="318" width="42" height="56" rx="14"/><rect class="r" x="208" y="318" width="42" height="56" rx="14"/>
<ellipse class="r" cx="168" cy="376" rx="28" ry="14"/><ellipse class="r" cx="232" cy="376" rx="28" ry="14"/>
<ellipse class="r" cx="118" cy="272" rx="22" ry="50" transform="rotate(18 118 272)"/><ellipse class="r" cx="292" cy="214" rx="22" ry="50" transform="rotate(-40 292 214)"/>
<circle class="r" cx="102" cy="316" r="18"/><circle class="r" cx="322" cy="178" r="18"/>
<rect class="r" x="140" y="216" width="120" height="116" rx="30"/>
<rect class="r" x="172" y="248" width="56" height="38" rx="6"/><circle class="r" cx="186" cy="267" r="7"/><circle class="r" cx="214" cy="267" r="7"/>
<circle class="r" cx="200" cy="146" r="82"/><ellipse class="r" cx="200" cy="152" rx="60" ry="52"/>` +
    olhos(200, 148, 20, 8) + bochechas(200, 170, 36, 8) + boca(200, 172, 8) },

  /* ---------- Monstrinhos fofinhos (peluches) ---------- */
  { id: 'monstrinho', cat: 'fofos', nome: 'Monstrinho fofo', svg: F + coracao(60, 70, 20) + coracao(340, 80, 16) + estrela(340, 330, 16) + estrela(60, 320, 14) +
    `<polygon class="r" points="200,36 178,108 222,108"/>
<ellipse class="r" cx="152" cy="360" rx="30" ry="18"/><ellipse class="r" cx="248" cy="360" rx="30" ry="18"/>` +
    fofo(200, 228, 118, 16) +
    `<ellipse class="r" cx="200" cy="270" rx="58" ry="48"/>
<ellipse class="r" cx="84" cy="240" rx="18" ry="34" transform="rotate(25 84 240)"/><ellipse class="r" cx="316" cy="240" rx="18" ry="34" transform="rotate(-25 316 240)"/>` +
    olhos(200, 186, 38, 14) + bochechas(200, 214, 66, 12) +
    `<path class="r" d="M168 222 Q200 254 232 222 Z"/><polygon class="r" points="178,224 190,224 184,236"/><polygon class="r" points="210,224 222,224 216,236"/>` },
  { id: 'ciclope', cat: 'fofos', nome: 'Monstrinho de um olho', svg: F + estrela(60, 60, 18) + estrela(340, 60, 14) + coracao(60, 330, 16) + coracao(340, 320, 18) +
    `<path class="r" d="M150 108 L136 56 L172 96 Z"/><path class="r" d="M250 108 L264 56 L228 96 Z"/>
<ellipse class="r" cx="96" cy="250" rx="18" ry="40" transform="rotate(35 96 250)"/><ellipse class="r" cx="304" cy="250" rx="18" ry="40" transform="rotate(-35 304 250)"/>
<path class="r" d="M110 330 C80 200 130 90 200 90 C270 90 320 200 290 330 Q270 352 250 330 Q225 356 200 330 Q175 356 150 330 Q130 352 110 330 Z"/>
<circle class="r" cx="140" cy="280" r="12"/><circle class="r" cx="262" cy="290" r="9"/><circle class="r" cx="250" cy="130" r="8"/>
<circle class="r" cx="200" cy="180" r="48"/><circle cx="200" cy="186" r="22" fill="#333"/><circle cx="208" cy="176" r="8" fill="#fff"/>
<path class="r" d="M166 250 Q200 290 234 250 Z"/>` + bochechas(200, 246, 64, 11) },
  { id: 'urso', cat: 'fofos', nome: 'Ursinho de peluche', svg: F + coracao(60, 60, 18) + coracao(340, 60, 18) +
    `<circle class="r" cx="130" cy="104" r="34"/><circle class="r" cx="270" cy="104" r="34"/><circle class="r" cx="130" cy="104" r="18"/><circle class="r" cx="270" cy="104" r="18"/>
<ellipse class="r" cx="200" cy="304" rx="88" ry="80"/><ellipse class="r" cx="200" cy="316" rx="50" ry="48"/>
<ellipse class="r" cx="112" cy="290" rx="24" ry="44" transform="rotate(25 112 290)"/><ellipse class="r" cx="288" cy="290" rx="24" ry="44" transform="rotate(-25 288 290)"/>
<circle class="r" cx="142" cy="366" r="30"/><circle class="r" cx="258" cy="366" r="30"/><circle class="r" cx="142" cy="370" r="14"/><circle class="r" cx="258" cy="370" r="14"/>
<circle class="r" cx="200" cy="168" r="82"/><ellipse class="r" cx="200" cy="204" rx="36" ry="28"/><ellipse class="r" cx="200" cy="192" rx="13" ry="9"/>` +
    olhos(200, 160, 32, 8) + bochechas(200, 196, 56, 10) + boca(200, 212, 7) +
    `<path class="r" d="M200 252 L166 236 L166 270 Z"/><path class="r" d="M200 252 L234 236 L234 270 Z"/><circle class="r" cx="200" cy="252" r="9"/>
<path class="l" style="stroke-dasharray:6 6" d="M200 274 L200 360"/>` },
  { id: 'fantasma', cat: 'fofos', nome: 'Fantasminha', svg: F + estrela(60, 60, 18) + estrela(340, 70, 14) + estrela(70, 300, 12) + estrela(340, 320, 16) +
    `<circle class="r" cx="320" cy="170" r="30"/>
<path class="r" d="M110 360 L110 180 C110 76 290 76 290 180 L290 360 Q267 334 245 360 Q222 334 200 360 Q178 334 155 360 Q132 334 110 360 Z"/>
<ellipse class="r" cx="96" cy="236" rx="16" ry="36" transform="rotate(40 96 236)"/><ellipse class="r" cx="304" cy="236" rx="16" ry="36" transform="rotate(-40 304 236)"/>
<path class="r" d="M200 96 L168 78 L168 114 Z"/><path class="r" d="M200 96 L232 78 L232 114 Z"/><circle class="r" cx="200" cy="96" r="9"/>` +
    olhos(200, 186, 34, 12) + bochechas(200, 214, 60, 12) + `<ellipse class="r" cx="200" cy="226" rx="12" ry="10"/>` },

  /* ---------- Comida fofinha (squishies) ---------- */
  { id: 'torrada', cat: 'comida', nome: 'Torrada com manteiga', svg: F + estrela(50, 50, 14) + estrela(350, 60, 16) + coracao(56, 340, 16) + coracao(344, 340, 16) +
    `<path class="r" d="M90 340 L90 170 C58 160 58 70 140 70 L260 70 C342 70 342 160 310 170 L310 340 Q200 362 90 340 Z"/>
<path class="r" d="M110 324 L110 158 C88 148 90 92 145 92 L255 92 C310 92 312 148 290 158 L290 324 Q200 340 110 324 Z"/>
<path class="r" d="M166 160 Q170 196 182 190 Q188 176 196 186 Q206 206 214 186 Q222 176 230 184 L234 160 Z"/>
<rect class="r" x="164" y="114" width="72" height="54" rx="9" transform="rotate(-8 200 141)"/>` +
    olhos(200, 238, 42, 9) + bochechas(200, 258, 66, 12) + boca(200, 256, 10) },
  { id: 'donut', cat: 'comida', nome: 'Donut', svg: F + estrela(50, 50, 14) + estrela(350, 50, 14) + estrela(50, 350, 14) + estrela(350, 350, 14) +
    `<circle class="r" cx="200" cy="200" r="148"/>
<path class="r" d="M200 66 C250 60 300 90 320 130 C346 150 336 190 330 214 C340 250 316 290 286 300 C266 332 222 340 200 326 C170 342 128 330 112 300 C80 290 62 250 72 214 C60 180 66 146 92 130 C108 92 150 62 200 66 Z"/>
<circle class="r" cx="200" cy="190" r="40"/>
<rect class="r" x="120" y="120" width="26" height="9" rx="4" transform="rotate(-30 133 124)"/><rect class="r" x="250" y="110" width="26" height="9" rx="4" transform="rotate(25 263 114)"/>
<rect class="r" x="286" y="176" width="26" height="9" rx="4" transform="rotate(70 299 180)"/><rect class="r" x="96" y="194" width="26" height="9" rx="4" transform="rotate(80 109 198)"/>
<rect class="r" x="186" y="96" width="26" height="9" rx="4"/><rect class="r" x="150" y="148" width="22" height="8" rx="4" transform="rotate(50 161 152)"/><rect class="r" x="236" y="150" width="22" height="8" rx="4" transform="rotate(-50 247 154)"/>` +
    olhos(200, 268, 36, 9) + bochechas(200, 288, 60, 11) + boca(200, 288, 9) },
  { id: 'morango', cat: 'comida', nome: 'Morango', svg: F + coracao(60, 60, 18) + coracao(340, 330, 18) + estrela(340, 60, 16) + estrela(60, 330, 14) +
    `<path class="r" d="M200 368 C96 330 66 186 110 144 C150 112 250 112 290 144 C334 186 304 330 200 368 Z"/>
<path class="r" d="M200 156 L136 124 L176 116 L158 84 L196 104 L200 66 L204 104 L242 84 L224 116 L264 124 Z"/>
<rect class="r" x="194" y="40" width="12" height="34" rx="5"/>
<ellipse class="r" cx="140" cy="200" rx="5" ry="8"/><ellipse class="r" cx="262" cy="196" rx="5" ry="8"/><ellipse class="r" cx="150" cy="290" rx="5" ry="8"/><ellipse class="r" cx="250" cy="292" rx="5" ry="8"/><ellipse class="r" cx="200" cy="320" rx="5" ry="8"/><ellipse class="r" cx="120" cy="246" rx="5" ry="8"/><ellipse class="r" cx="280" cy="246" rx="5" ry="8"/>` +
    olhos(200, 214, 34, 10) + bochechas(200, 240, 58, 12) + boca(200, 240, 9) },
  { id: 'cupcake', cat: 'comida', nome: 'Queque', svg: F + estrela(50, 60, 14) + estrela(350, 60, 16) + coracao(60, 330, 16) + coracao(340, 330, 16) +
    `<path class="r" d="M108 226 L292 226 L266 374 L134 374 Z"/>
<path class="l" d="M140 232 L152 370 M172 232 L178 370 M200 232 L200 370 M228 232 L222 370 M260 232 L248 370"/>
<path class="r" d="M94 236 C66 200 106 166 130 178 C118 128 180 108 200 128 C220 108 282 128 270 178 C294 166 334 200 306 236 Z"/>
<path class="l" d="M200 86 Q206 62 226 52"/><circle class="r" cx="200" cy="104" r="22"/>
<rect class="r" x="140" y="190" width="18" height="7" rx="3" transform="rotate(-30 149 193)"/><rect class="r" x="240" y="180" width="18" height="7" rx="3" transform="rotate(30 249 183)"/><rect class="r" x="196" y="164" width="18" height="7" rx="3"/>` +
    olhos(200, 290, 36, 9) + bochechas(200, 310, 58, 10) + boca(200, 310, 8) },
  { id: 'bolhas', cat: 'comida', nome: 'Chá de bolhas', svg: F + estrela(50, 60, 14) + coracao(340, 60, 16) + estrela(60, 340, 16) + coracao(340, 340, 14) +
    `<rect class="r" x="212" y="20" width="22" height="120" rx="6" transform="rotate(14 223 80)"/>
<path class="r" d="M118 118 L282 118 L256 372 Q200 388 144 372 Z"/>
<path class="r" d="M124 176 L276 176 L256 372 Q200 388 144 372 Z"/>
<circle class="r" cx="164" cy="340" r="13"/><circle class="r" cx="196" cy="352" r="13"/><circle class="r" cx="230" cy="342" r="13"/><circle class="r" cx="180" cy="316" r="13"/><circle class="r" cx="216" cy="314" r="13"/>
<ellipse class="r" cx="200" cy="118" rx="96" ry="22"/>` +
    olhos(200, 232, 36, 9) + bochechas(200, 254, 58, 11) + boca(200, 254, 9) },
  { id: 'melancia', cat: 'comida', nome: 'Melancia', svg: F + estrela(60, 60, 16) + estrela(340, 60, 16) + coracao(80, 340, 18) + coracao(320, 340, 18) +
    `<path class="r" d="M40 120 A160 160 0 0 0 360 120 Z"/>
<path class="r" d="M54 120 A146 146 0 0 0 346 120 Z"/>
<path class="r" d="M70 120 A130 130 0 0 0 330 120 Z"/>
<ellipse cx="120" cy="160" rx="5" ry="9" fill="#333"/><ellipse cx="280" cy="160" rx="5" ry="9" fill="#333"/><ellipse cx="150" cy="210" rx="5" ry="9" fill="#333"/><ellipse cx="250" cy="210" rx="5" ry="9" fill="#333"/><ellipse cx="200" cy="226" rx="5" ry="9" fill="#333"/>` +
    olhos(200, 160, 36, 9) + bochechas(200, 182, 60, 11) + boca(200, 182, 9) },
  { id: 'abacate', cat: 'comida', nome: 'Abacate', svg: F + coracao(60, 60, 16) + estrela(340, 60, 16) + estrela(60, 340, 14) + coracao(340, 340, 16) +
    `<path class="r" d="M200 40 C256 40 262 116 284 168 C326 262 296 368 200 368 C104 368 74 262 116 168 C138 116 144 40 200 40 Z"/>
<path class="r" d="M200 62 C242 62 246 126 266 174 C302 256 280 348 200 348 C120 348 98 256 134 174 C154 126 158 62 200 62 Z"/>
<circle class="r" cx="200" cy="270" r="52"/>` +
    olhos(200, 168, 28, 8) + bochechas(200, 188, 48, 9) + boca(200, 190, 7) },

  /* ---------- Fantasia ---------- */
  { id: 'princesa', cat: 'fantasia', nome: 'Princesa', svg: F + estrela(50, 50, 16) + estrela(350, 60, 14) + coracao(56, 200, 14) + coracao(344, 210, 14) +
    rapariga(200, 150, .95, 'longo', 150) +
    `<path class="r" d="M150 280 L250 280 L340 400 L60 400 Z"/><path class="r" d="M150 280 L250 280 L240 310 L160 310 Z"/>
<path class="r" d="M150 96 L158 44 L182 74 L200 32 L218 74 L242 44 L250 96 Z"/>
<circle class="r" cx="200" cy="80" r="8"/><circle class="r" cx="168" cy="86" r="6"/><circle class="r" cx="232" cy="86" r="6"/>` },
  { id: 'sereia', cat: 'fantasia', nome: 'Sereia', svg: F +
    `<path class="r" d="M0 360 Q100 340 200 360 T400 352 L400 400 L0 400 Z"/>
<circle class="r" cx="60" cy="80" r="14"/><circle class="r" cx="80" cy="130" r="9"/><circle class="r" cx="340" cy="100" r="12"/>
<path class="r" d="M40 380 C18 330 62 318 42 262 C74 302 62 346 72 380 Z"/>` +
    rapariga(200, 120, .82, 'longo', 150) +
    `<path class="r" d="M138 240 L262 240 C262 296 236 320 236 350 L210 350 C200 320 138 300 138 240 Z"/>
<path class="r" d="M224 344 C190 352 168 384 176 396 C200 384 214 376 226 370 C238 376 252 384 276 396 C284 384 262 352 228 344 Z"/>
<circle class="r" cx="178" cy="214" r="16"/><circle class="r" cx="222" cy="214" r="16"/>` + estrela(330, 300, 18) },
  { id: 'unicornio', cat: 'fantasia', nome: 'Unicórnio', svg: F + estrela(50, 50, 16) + estrela(350, 50, 16) + coracao(60, 320, 18) + coracao(340, 320, 18) +
    `<path class="r" d="M138 250 L262 250 L284 400 L116 400 Z"/>
<circle class="r" cx="268" cy="110" r="30"/><circle class="r" cx="292" cy="158" r="28"/><circle class="r" cx="290" cy="208" r="26"/><circle class="r" cx="284" cy="256" r="24"/>
<path class="r" d="M140 120 L130 60 L176 100 Z"/><path class="r" d="M260 120 L270 60 L224 100 Z"/>
<ellipse class="r" cx="200" cy="180" rx="90" ry="80"/>
<ellipse class="r" cx="200" cy="232" rx="58" ry="36"/><ellipse class="r" cx="182" cy="232" rx="6" ry="8"/><ellipse class="r" cx="218" cy="232" rx="6" ry="8"/>
<polygon class="r" points="200,20 184,104 216,104"/><path class="l" d="M188 86 L212 78 M192 64 L208 58"/>
<circle class="r" cx="160" cy="104" r="22"/><circle class="r" cx="230" cy="96" r="20"/>` +
    olhos(200, 172, 40, 9) + bochechas(200, 200, 70, 12) },
  { id: 'castelo', cat: 'fantasia', nome: 'Castelo', svg: F +
    `<circle class="r" cx="70" cy="60" r="30"/><path class="r" d="M240 60 Q250 36 276 44 Q292 26 314 40 Q340 36 340 60 Z"/>
<path class="r" d="M0 360 Q200 320 400 360 L400 400 L0 400 Z"/>
<rect class="r" x="104" y="200" width="192" height="160"/>
<rect class="r" x="60" y="150" width="64" height="210"/><rect class="r" x="276" y="150" width="64" height="210"/>
<polygon class="r" points="50,152 92,70 134,152"/><polygon class="r" points="266,152 308,70 350,152"/>
<rect class="r" x="158" y="120" width="84" height="84"/><polygon class="r" points="148,122 200,40 252,122"/>
<path class="l" d="M92 70 L92 44 M308 70 L308 44 M200 40 L200 14"/><polygon class="r" points="92,44 116,52 92,60"/><polygon class="r" points="308,44 332,52 308,60"/><polygon class="r" points="200,14 224,22 200,30"/>
<path class="r" d="M166 360 L166 296 Q200 262 234 296 L234 360 Z"/>
<path class="r" d="M80 230 Q92 214 104 230 L104 256 L80 256 Z"/><path class="r" d="M296 230 Q308 214 320 230 L320 256 L296 256 Z"/><circle class="r" cx="200" cy="160" r="16"/>` + coracao(200, 222, 12) },
  { id: 'fada', cat: 'fantasia', nome: 'Fada', svg: F + estrela(60, 60, 14) + estrela(340, 60, 18) + estrela(70, 340, 16) + estrela(330, 340, 12) +
    `<ellipse class="r" cx="120" cy="230" rx="60" ry="90" transform="rotate(-30 120 230)"/><ellipse class="r" cx="280" cy="230" rx="60" ry="90" transform="rotate(30 280 230)"/>` +
    rapariga(200, 150, .85, 'carrapitos', 150) +
    `<path class="r" d="M150 268 L250 268 L292 380 Q246 360 200 380 Q154 360 108 380 Z"/>
<path class="l" d="M262 300 L320 230"/>` + estrela(324, 222, 18) },

  /* ---------- Animais ---------- */
  { id: 'cao', cat: 'animais', nome: 'Cãozinho', svg: F + coracao(60, 60, 16) + estrela(340, 60, 16) +
    `<ellipse class="r" cx="200" cy="330" rx="92" ry="66"/>
<ellipse class="r" cx="150" cy="378" rx="30" ry="16"/><ellipse class="r" cx="250" cy="378" rx="30" ry="16"/>
<circle class="r" cx="200" cy="180" r="86"/>
<ellipse class="r" cx="236" cy="160" rx="28" ry="32"/>
<ellipse class="r" cx="116" cy="196" rx="30" ry="64" transform="rotate(20 116 196)"/><ellipse class="r" cx="284" cy="196" rx="30" ry="64" transform="rotate(-20 284 196)"/>
<ellipse class="r" cx="200" cy="222" rx="46" ry="34"/><ellipse class="r" cx="200" cy="206" rx="17" ry="12"/>
<path class="r" d="M190 242 Q200 272 210 242 Z"/>
<rect class="r" x="138" y="258" width="124" height="18" rx="9"/><circle class="r" cx="200" cy="286" r="12"/>` +
    olhos(200, 164, 36, 9) },
  { id: 'coelho', cat: 'animais', nome: 'Coelhinho', svg: F + coracao(60, 330, 16) + estrela(340, 330, 16) +
    `<ellipse class="r" cx="164" cy="92" rx="26" ry="74"/><ellipse class="r" cx="236" cy="92" rx="26" ry="74"/><ellipse class="r" cx="164" cy="96" rx="12" ry="54"/><ellipse class="r" cx="236" cy="96" rx="12" ry="54"/>
<ellipse class="r" cx="200" cy="322" rx="84" ry="70"/><ellipse class="r" cx="200" cy="334" rx="48" ry="44"/>
<ellipse class="r" cx="148" cy="384" rx="34" ry="14"/><ellipse class="r" cx="252" cy="384" rx="34" ry="14"/>
<circle class="r" cx="200" cy="200" r="76"/>
<path class="r" d="M236 268 L292 330 L270 338 Z"/><path class="r" d="M236 268 L226 244 L240 256 L246 236 L250 262 Z"/>
<path class="r" d="M200 216 L190 206 L210 206 Z"/><rect class="r" x="192" y="226" width="16" height="16" rx="3"/>` +
    olhos(200, 194, 30, 9) + bochechas(200, 222, 50, 10) },
  { id: 'panda', cat: 'animais', nome: 'Panda', svg: F +
    `<rect class="r" x="320" y="40" width="22" height="340" rx="8"/><path class="r" d="M340 120 C370 100 384 114 380 130 C366 132 352 130 340 120 Z"/><path class="r" d="M322 240 C292 220 278 234 282 250 C296 252 310 250 322 240 Z"/>
<circle class="r" cx="118" cy="104" r="32"/><circle class="r" cx="270" cy="104" r="32"/>
<ellipse class="r" cx="194" cy="318" rx="94" ry="74"/><ellipse class="r" cx="194" cy="330" rx="56" ry="50"/>
<ellipse class="r" cx="136" cy="376" rx="34" ry="20"/><ellipse class="r" cx="252" cy="376" rx="34" ry="20"/>
<ellipse class="r" cx="194" cy="184" rx="98" ry="86"/>
<ellipse class="r" cx="158" cy="176" rx="24" ry="32" transform="rotate(25 158 176)"/><ellipse class="r" cx="230" cy="176" rx="24" ry="32" transform="rotate(-25 230 176)"/>
<ellipse class="r" cx="194" cy="216" rx="15" ry="10"/>` +
    olhos(194, 176, 36, 8) + bochechas(194, 220, 62, 11) + boca(194, 232, 7) },
  { id: 'pinguim', cat: 'animais', nome: 'Pinguim', svg: F +
    `<path class="r" d="M0 350 L400 350 L400 400 L0 400 Z"/><circle class="r" cx="340" cy="70" r="24"/>
<ellipse class="r" cx="100" cy="260" rx="22" ry="60" transform="rotate(30 100 260)"/><ellipse class="r" cx="300" cy="260" rx="22" ry="60" transform="rotate(-30 300 260)"/>
<ellipse class="r" cx="200" cy="226" rx="104" ry="140"/><ellipse class="r" cx="200" cy="254" rx="72" ry="104"/>
<ellipse class="r" cx="160" cy="364" rx="32" ry="12"/><ellipse class="r" cx="240" cy="364" rx="32" ry="12"/>
<polygon class="r" points="180,164 220,164 200,190"/>
<path class="r" d="M136 214 L264 214 L262 236 L138 236 Z"/><path class="r" d="M236 230 L262 230 L268 292 L240 292 Z"/>` +
    olhos(200, 140, 30, 9) + bochechas(200, 176, 50, 10) },
  { id: 'tartaruga', cat: 'animais', nome: 'Tartaruga', svg: F +
    `<circle class="r" cx="70" cy="70" r="28"/><path class="r" d="M0 340 L400 340 L400 400 L0 400 Z"/>
<ellipse class="r" cx="120" cy="320" rx="26" ry="30"/><ellipse class="r" cx="250" cy="320" rx="26" ry="30"/>
<path class="r" d="M70 236 L80 210 L110 236 Z"/>
<circle class="r" cx="322" cy="236" r="44"/>
<path class="r" d="M70 300 C70 160 290 160 290 300 Z"/>
<path class="r" d="M140 300 L150 230 L210 230 L220 300 Z"/>
<path class="r" d="M150 230 L180 190 L210 230 Z"/>
<path class="r" d="M70 300 C74 260 90 230 118 214 L150 230 L140 300 Z"/><path class="r" d="M290 300 C286 260 270 230 242 214 L210 230 L220 300 Z"/>
<rect class="r" x="60" y="292" width="240" height="18" rx="9"/>` +
    olhos(326, 226, 15, 7) + boca(330, 248, 8) },

  /* ---------- Escola ---------- */
  { id: 'mochila', cat: 'escola', nome: 'Mochila', svg: F + estrela(50, 60, 14) + estrela(350, 60, 14) +
    `<path class="l" d="M160 80 Q160 40 200 40 Q240 40 240 80" style="stroke-width:14"/>
<rect class="r" x="96" y="80" width="208" height="292" rx="46"/>
<path class="r" d="M96 170 C96 112 120 80 200 80 C280 80 304 112 304 170 Z"/>
<rect class="r" x="126" y="240" width="148" height="104" rx="22"/>
<path class="l" d="M140 262 L260 262"/>
<circle class="r" cx="200" cy="170" r="10"/>` + estrela(200, 300, 22) + coracao(150, 200, 12) + coracao(250, 200, 12) },
  { id: 'lapis', cat: 'escola', nome: 'Lápis de cor', svg: F + estrela(50, 50, 14) + estrela(350, 360, 14) +
    [[100, 0], [170, 30], [240, 0], [310, 30]].map(([x, dy]) =>
      `<rect class="r" x="${x - 26}" y="${110 + dy}" width="52" height="${230 - dy}" rx="6"/>
<polygon class="r" points="${x - 26},${110 + dy} ${x + 26},${110 + dy} ${x},${50 + dy}"/>
<polygon class="r" points="${x - 9},${71 + dy} ${x + 9},${71 + dy} ${x},${50 + dy}"/>
<rect class="r" x="${x - 26}" y="${150 + dy}" width="52" height="16"/><rect class="r" x="${x - 26}" y="${300}" width="52" height="16"/>`).join('') },
  { id: 'autocarro', cat: 'escola', nome: 'Autocarro', svg: F +
    `<circle class="r" cx="340" cy="60" r="30"/><path class="r" d="M40 80 Q50 56 76 64 Q92 46 114 60 Q140 56 140 80 Z"/>
<rect class="r" x="0" y="330" width="400" height="70"/>
<rect class="r" x="30" y="120" width="340" height="190" rx="30"/>
<rect class="r" x="56" y="146" width="60" height="60" rx="8"/><rect class="r" x="130" y="146" width="60" height="60" rx="8"/><rect class="r" x="204" y="146" width="60" height="60" rx="8"/>
<rect class="r" x="282" y="146" width="66" height="130" rx="8"/>
<rect class="r" x="30" y="228" width="250" height="22"/>
<circle class="r" cx="356" cy="290" r="9"/>
<circle class="r" cx="100" cy="312" r="34"/><circle class="r" cx="300" cy="312" r="34"/><circle class="r" cx="100" cy="312" r="14"/><circle class="r" cx="300" cy="312" r="14"/>` }
  ];

  const CAT_ANTIGOS = { gato: 'animais', peixe: 'animais', borboleta: 'animais', joaninha: 'animais', casa: 'escola', flor: 'escola', gelado: 'comida', arcoiris: 'fantasia' };
  window.DESENHOS.forEach(d => { d.cat = CAT_ANTIGOS[d.id] || 'escola'; });
  NOVOS.forEach(d => window.DESENHOS.push(d));

  window.CATEGORIAS = [
    { id: 'pop', ic: '🎤', nome: 'Pop', falar: 'Estrelas da música pop!' },
    { id: 'fofos', ic: '🧸', nome: 'Fofinhos', falar: 'Monstrinhos fofinhos!' },
    { id: 'comida', ic: '🍩', nome: 'Gulosos', falar: 'Comidinhas fofas!' },
    { id: 'fantasia', ic: '👑', nome: 'Fantasia', falar: 'Princesas, sereias e unicórnios!' },
    { id: 'espaco', ic: '👽', nome: 'Espaço', falar: 'Aventuras no espaço!' },
    { id: 'animais', ic: '🐾', nome: 'Animais', falar: 'Animais!' },
    { id: 'escola', ic: '🏫', nome: 'Escola', falar: 'Escola e casa!' }
  ];
})();
