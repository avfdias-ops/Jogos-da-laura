/* Desenhos para pintar (originais). Cada zona com class="r" pode ser pintada. viewBox 0 0 400 400 */
window.DESENHOS = [
{ id: 'gato', nome: 'Gato', svg: `
<rect class="r" x="0" y="0" width="400" height="400"/>
<path class="r" d="M290 300 C360 290 372 200 332 168 C318 158 302 172 314 184 C346 216 336 268 285 280 Z"/>
<ellipse class="r" cx="220" cy="292" rx="96" ry="74"/>
<ellipse class="r" cx="180" cy="362" rx="30" ry="17"/><ellipse class="r" cx="256" cy="362" rx="30" ry="17"/>
<polygon class="r" points="98,135 92,58 148,104"/><polygon class="r" points="222,135 228,58 172,104"/>
<polygon class="r" points="104,118 102,80 130,104"/><polygon class="r" points="216,118 218,80 190,104"/>
<circle class="r" cx="160" cy="172" r="76"/>
<path class="r" d="M108 228 Q160 262 212 228 L208 244 Q160 276 112 244 Z"/>
<circle class="r" cx="160" cy="268" r="13"/>
<ellipse class="r" cx="133" cy="160" rx="14" ry="19"/><ellipse class="r" cx="187" cy="160" rx="14" ry="19"/>
<circle cx="135" cy="164" r="7" fill="#333"/><circle cx="189" cy="164" r="7" fill="#333"/>
<polygon class="r" points="150,186 170,186 160,198"/>
<path class="l" d="M160 198 Q152 212 140 204 M160 198 Q168 212 180 204 M120 192 L78 184 M120 200 L80 206 M200 192 L242 184 M200 200 L240 206"/>` },
{ id: 'peixe', nome: 'Peixe', svg: `
<rect class="r" x="0" y="0" width="400" height="400"/>
<path class="r" d="M0 360 Q100 338 200 360 T400 352 L400 400 L0 400 Z"/>
<path class="r" d="M40 380 C18 330 62 318 42 262 C74 302 62 346 72 380 Z"/>
<path class="r" d="M350 380 C334 340 370 320 356 280 C384 312 376 350 380 380 Z"/>
<circle class="r" cx="330" cy="86" r="18"/><circle class="r" cx="354" cy="44" r="11"/><circle class="r" cx="306" cy="128" r="12"/>
<polygon class="r" points="296,200 382,128 366,200 382,272"/>
<path class="r" d="M136 128 Q190 46 262 134 Z"/><path class="r" d="M168 274 Q200 334 242 270 Z"/>
<ellipse class="r" cx="190" cy="200" rx="130" ry="84"/>
<path class="r" d="M178 120 Q158 200 178 282 L208 282 Q188 200 208 118 Z"/>
<path class="r" d="M240 130 Q224 200 240 272 L262 260 Q250 200 262 142 Z"/>
<circle class="r" cx="112" cy="180" r="21"/><circle cx="108" cy="182" r="9" fill="#333"/>
<path class="l" d="M64 214 Q80 226 96 216"/>` },
{ id: 'borboleta', nome: 'Borboleta', svg: `
<rect class="r" x="0" y="0" width="400" height="400"/>
<path class="r" d="M195 190 C120 56 26 60 38 142 C50 212 140 212 195 202 Z"/>
<path class="r" d="M205 190 C280 56 374 60 362 142 C350 212 260 212 205 202 Z"/>
<path class="r" d="M195 206 C130 210 56 252 88 322 C120 372 182 300 195 232 Z"/>
<path class="r" d="M205 206 C270 210 344 252 312 322 C280 372 218 300 205 232 Z"/>
<circle class="r" cx="112" cy="134" r="26"/><circle class="r" cx="288" cy="134" r="26"/>
<circle class="r" cx="72" cy="162" r="11"/><circle class="r" cx="328" cy="162" r="11"/>
<circle class="r" cx="132" cy="280" r="19"/><circle class="r" cx="268" cy="280" r="19"/>
<ellipse class="r" cx="200" cy="222" rx="15" ry="82"/>
<circle class="r" cx="200" cy="128" r="21"/>
<path class="l" d="M193 110 Q176 62 158 56 M207 110 Q224 62 242 56"/>
<circle class="r" cx="156" cy="54" r="9"/><circle class="r" cx="244" cy="54" r="9"/>
<circle cx="193" cy="125" r="3.5" fill="#333"/><circle cx="207" cy="125" r="3.5" fill="#333"/>` },
{ id: 'casa', nome: 'Casa', svg: `
<rect class="r" x="0" y="0" width="400" height="400"/>
<circle class="r" cx="334" cy="70" r="38"/>
<path class="r" d="M40 108 a24 24 0 0 1 40 -22 a30 30 0 0 1 56 6 a22 22 0 0 1 4 42 L52 134 a18 18 0 0 1 -12 -26 Z"/>
<path class="r" d="M0 300 L400 300 L400 400 L0 400 Z"/>
<rect class="r" x="252" y="78" width="34" height="74"/>
<polygon class="r" points="56,172 200,62 344,172"/>
<rect class="r" x="84" y="172" width="232" height="150"/>
<rect class="r" x="175" y="236" width="50" height="86" rx="6"/>
<circle class="r" cx="214" cy="282" r="5"/>
<rect class="r" x="104" y="196" width="52" height="46"/><rect class="r" x="244" y="196" width="52" height="46"/>
<path class="l" d="M130 196 L130 242 M104 219 L156 219 M270 196 L270 242 M244 219 L296 219"/>
<path class="r" d="M175 322 L225 322 L256 400 L144 400 Z"/>
<circle class="r" cx="46" cy="350" r="14"/><circle class="r" cx="350" cy="356" r="14"/><circle class="r" cx="96" cy="372" r="11"/>` },
{ id: 'flor', nome: 'Flor', svg: `
<rect class="r" x="0" y="0" width="400" height="400"/>
<path class="r" d="M194 288 L194 180 L206 180 L206 288 Z"/>
<path class="r" d="M204 256 C244 222 282 232 294 210 C276 262 234 268 204 262 Z"/>
<path class="r" d="M196 244 C156 210 118 220 106 198 C124 250 166 256 196 250 Z"/>
<polygon class="r" points="132,306 268,306 248,392 152,392"/>
<rect class="r" x="120" y="284" width="160" height="26" rx="8"/>
${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<ellipse class="r" cx="200" cy="72" rx="24" ry="38" transform="rotate(${a} 200 130)"/>`).join('')}
<circle class="r" cx="200" cy="130" r="34"/>
<circle cx="190" cy="124" r="4" fill="#333"/><circle cx="210" cy="124" r="4" fill="#333"/>
<path class="l" d="M188 140 Q200 150 212 140"/>` },
{ id: 'gelado', nome: 'Gelado', svg: `
<rect class="r" x="0" y="0" width="400" height="400"/>
<polygon class="r" points="136,206 264,206 200,384"/>
<path class="l" d="M150 236 L238 270 M160 266 L228 296 M246 236 L162 270 M238 266 L172 296 M176 306 L218 322"/>
<circle class="r" cx="156" cy="190" r="48"/><circle class="r" cx="244" cy="190" r="48"/>
<circle class="r" cx="200" cy="128" r="56"/>
<path class="r" d="M150 222 Q160 250 172 224 Q186 256 200 226 Q214 256 228 224 Q240 250 250 222 Z"/>
<circle class="r" cx="200" cy="64" r="18"/>
<path class="l" d="M204 48 Q212 26 230 20"/>
<rect class="r" x="176" y="108" width="16" height="6" rx="3" transform="rotate(30 184 111)"/>
<rect class="r" x="214" y="136" width="16" height="6" rx="3" transform="rotate(-25 222 139)"/>
<rect class="r" x="188" y="150" width="16" height="6" rx="3" transform="rotate(70 196 153)"/>
<rect class="r" x="132" y="182" width="16" height="6" rx="3" transform="rotate(-40 140 185)"/>
<rect class="r" x="252" y="178" width="16" height="6" rx="3" transform="rotate(20 260 181)"/>` },
{ id: 'arcoiris', nome: 'Arco-íris', svg: `
<rect class="r" x="0" y="0" width="400" height="400"/>
<path class="r" d="M0 330 Q200 300 400 330 L400 400 L0 400 Z"/>
${[0, 1, 2, 3, 4, 5].map(i => { const R = 178 - i * 22, r = R - 22; return `<path class="r" d="M${200 - R} 310 A${R} ${R} 0 0 1 ${200 + R} 310 L${200 + r} 310 A${r} ${r} 0 0 0 ${200 - r} 310 Z"/>`; }).join('')}
<path class="r" d="M4 322 a28 28 0 0 1 34 -36 a34 34 0 0 1 62 2 a28 28 0 0 1 22 34 Z"/>
<path class="r" d="M278 322 a28 28 0 0 1 34 -36 a34 34 0 0 1 62 2 a28 28 0 0 1 22 34 Z"/>
<circle class="r" cx="60" cy="60" r="30"/>
<path class="r" d="M310 70 l8 18 l20 2 l-15 13 l5 20 l-18 -10 l-18 10 l5 -20 l-15 -13 l20 -2 Z"/>` },
{ id: 'joaninha', nome: 'Joaninha', svg: `
<rect class="r" x="0" y="0" width="400" height="400"/>
<path class="r" d="M40 330 C80 240 150 230 200 260 C250 230 320 240 360 330 C300 300 250 310 200 340 C150 310 100 300 40 330 Z"/>
<circle class="r" cx="200" cy="120" r="46"/>
<ellipse class="r" cx="200" cy="215" rx="110" ry="100"/>
<path class="l" d="M200 115 L200 315"/>
<circle class="r" cx="150" cy="180" r="20"/><circle class="r" cx="250" cy="180" r="20"/>
<circle class="r" cx="140" cy="250" r="16"/><circle class="r" cx="260" cy="250" r="16"/>
<circle class="r" cx="175" cy="290" r="12"/><circle class="r" cx="225" cy="290" r="12"/>
<path class="l" d="M180 82 Q160 40 140 36 M220 82 Q240 40 260 36"/>
<circle class="r" cx="138" cy="34" r="9"/><circle class="r" cx="262" cy="34" r="9"/>
<circle class="r" cx="184" cy="104" r="11"/><circle class="r" cx="216" cy="104" r="11"/>
<circle cx="186" cy="106" r="5" fill="#333"/><circle cx="218" cy="106" r="5" fill="#333"/>` }
];

/* Traços das letras e números para traçar: caixa 100 x 140 */
window.TRACOS = {
  A: ['M50 15 L18 125', 'M50 15 L82 125', 'M31 85 L69 85'],
  B: ['M25 15 L25 125', 'M25 15 L55 15 Q80 15 80 42 Q80 68 55 68 L25 68', 'M25 68 L58 68 Q85 68 85 96 Q85 125 58 125 L25 125'],
  C: ['M82 35 C70 8 18 10 18 70 C18 130 70 132 82 105'],
  D: ['M25 15 L25 125', 'M25 15 L45 15 Q85 15 85 70 Q85 125 45 125 L25 125'],
  E: ['M75 15 L25 15 L25 125 L75 125', 'M25 70 L65 70'],
  F: ['M75 15 L25 15 L25 125', 'M25 70 L65 70'],
  G: ['M82 35 C70 8 18 10 18 70 C18 130 75 132 82 100 L82 76 L56 76'],
  H: ['M22 15 L22 125', 'M78 15 L78 125', 'M22 70 L78 70'],
  I: ['M50 15 L50 125'],
  J: ['M70 15 L70 95 Q70 125 45 125 Q22 125 20 102'],
  K: ['M25 15 L25 125', 'M78 15 L25 82', 'M44 60 L80 125'],
  L: ['M28 15 L28 125 L78 125'],
  M: ['M18 125 L18 15 L50 85 L82 15 L82 125'],
  N: ['M22 125 L22 15 L78 125 L78 15'],
  O: ['M50 15 C8 15 8 125 50 125 C92 125 92 15 50 15'],
  P: ['M25 125 L25 15 L55 15 Q82 15 82 43 Q82 72 55 72 L25 72'],
  Q: ['M50 15 C8 15 8 125 50 125 C92 125 92 15 50 15', 'M58 95 L86 130'],
  R: ['M25 125 L25 15 L55 15 Q82 15 82 43 Q82 72 55 72 L25 72', 'M50 72 L80 125'],
  S: ['M78 32 C70 8 22 10 22 40 C22 68 78 62 78 95 C78 132 25 130 20 105'],
  T: ['M15 15 L85 15', 'M50 15 L50 125'],
  U: ['M22 15 L22 90 Q22 125 50 125 Q78 125 78 90 L78 15'],
  V: ['M18 15 L50 125 L82 15'],
  W: ['M10 15 L30 125 L50 50 L70 125 L90 15'],
  X: ['M20 15 L80 125', 'M80 15 L20 125'],
  Y: ['M18 15 L50 70 L82 15', 'M50 70 L50 125'],
  Z: ['M20 15 L80 15 L20 125 L80 125'],
  '0': ['M50 15 C16 15 16 125 50 125 C84 125 84 15 50 15'],
  '1': ['M30 40 L55 15 L55 125'],
  '2': ['M22 40 C25 6 80 8 78 42 C76 72 20 100 20 125 L82 125'],
  '3': ['M22 30 C35 4 80 10 78 40 C76 62 56 68 45 68 C70 68 82 80 80 100 C78 132 30 132 20 108'],
  '4': ['M64 125 L64 15 L16 90 L86 90'],
  '5': ['M78 15 L30 15 L25 64 C46 50 82 58 80 92 C78 130 30 130 20 108'],
  '6': ['M76 26 C56 4 20 20 20 80 C20 130 80 130 80 92 C80 56 30 56 21 86'],
  '7': ['M18 15 L82 15 L40 125'],
  '8': ['M50 68 C15 60 22 15 50 15 C78 15 85 60 50 68 C10 76 15 125 50 125 C85 125 90 76 50 68'],
  '9': ['M78 45 C78 8 22 10 22 45 C22 80 74 80 78 48 L76 90 C72 130 30 128 24 110']
};
