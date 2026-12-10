/* Arte dos jogos da Laura: personagens e cenários desenhados em SVG (originais).
   Compatível com iPad antigo (iOS 12): animações SVG com <animate>/<animateTransform>
   e CSS só com transform/opacity. */
(function () {
  const L = window.Laura || (window.Laura = {});
  let n = 0;
  const uid = p => p + (++n);

  /* ---------- A Lili, a lagartinha (com laço cor-de-rosa) ---------- */
  // op: {anda:true} mexe os segmentos; {feliz:true} olhos fechados a sorrir
  L.lili = function (op) {
    op = op || {};
    const g = uid('lg'), h = uid('lh'), c = uid('lc');
    const anda = op.anda !== false;
    const seg = (x, y, r, d) => `<g><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${g})" stroke="#2f8f2a" stroke-width="3"/>
      <circle cx="${x - r * .3}" cy="${y - r * .35}" r="${r * .28}" fill="#fff" opacity=".45"/>
      <circle cx="${x + r * .25}" cy="${y + r * .1}" r="${r * .2}" fill="#ffe14d"/>
      <ellipse cx="${x - 3}" cy="${y + r - 1}" rx="5" ry="4" fill="#2f8f2a"/><ellipse cx="${x + 7}" cy="${y + r - 1}" rx="5" ry="4" fill="#2f8f2a"/>
      ${anda ? `<animateTransform attributeName="transform" type="translate" values="0 0;0 -7;0 0" dur=".9s" begin="${d}s" repeatCount="indefinite"/>` : ''}</g>`;
    const olhos = op.feliz
      ? `<path d="M140 52 q7 -8 14 0" fill="none" stroke="#2b1d3d" stroke-width="4" stroke-linecap="round"/><path d="M163 52 q7 -8 14 0" fill="none" stroke="#2b1d3d" stroke-width="4" stroke-linecap="round"/>`
      : `<g transform="translate(158 52)"><g><animateTransform attributeName="transform" type="scale" values="1 1;1 1;1 .1;1 1" keyTimes="0;.92;.96;1" dur="4s" repeatCount="indefinite"/><g transform="translate(-158 -52)">
         <ellipse cx="147" cy="52" rx="7.5" ry="9.5" fill="#2b1d3d"/><ellipse cx="170" cy="52" rx="7.5" ry="9.5" fill="#2b1d3d"/>
         <circle cx="149.5" cy="48" r="3" fill="#fff"/><circle cx="172.5" cy="48" r="3" fill="#fff"/><circle cx="145" cy="56" r="1.4" fill="#fff"/><circle cx="168" cy="56" r="1.4" fill="#fff"/></g></g></g>`;
    return `<svg class="lili-svg" viewBox="0 0 200 130" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="${g}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#c9f78a"/><stop offset=".6" stop-color="#7fd84a"/><stop offset="1" stop-color="#4fb52f"/></radialGradient>
        <radialGradient id="${h}" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#d8ff9c"/><stop offset=".55" stop-color="#8be04e"/><stop offset="1" stop-color="#55b832"/></radialGradient>
        <radialGradient id="${c}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff7fb8"/><stop offset="1" stop-color="#ff7fb8" stop-opacity="0"/></radialGradient>
      </defs>
      <ellipse cx="100" cy="122" rx="86" ry="6" fill="#000" opacity=".12"/>
      ${seg(30, 92, 19, 0)}${seg(60, 88, 22, .15)}${seg(94, 86, 24, .3)}${seg(126, 84, 24, .45)}
      <g>
        ${anda ? '<animateTransform attributeName="transform" type="translate" values="0 0;0 -5;0 0" dur=".9s" begin=".6s" repeatCount="indefinite"/>' : ''}
        <path d="M146 26 C140 10 132 6 126 8" fill="none" stroke="#2f8f2a" stroke-width="4" stroke-linecap="round"/>
        <path d="M170 26 C176 10 184 6 190 8" fill="none" stroke="#2f8f2a" stroke-width="4" stroke-linecap="round"/>
        <circle cx="126" cy="8" r="7" fill="#ff6fb5" stroke="#d6337a" stroke-width="2.5"><animate attributeName="cy" values="8;4;8" dur="1.8s" repeatCount="indefinite"/></circle>
        <circle cx="190" cy="8" r="7" fill="#ff6fb5" stroke="#d6337a" stroke-width="2.5"><animate attributeName="cy" values="8;4;8" dur="1.8s" begin=".4s" repeatCount="indefinite"/></circle>
        <circle cx="158" cy="62" r="38" fill="url(#${h})" stroke="#2f8f2a" stroke-width="3.5"/>
        <ellipse cx="146" cy="40" rx="12" ry="7" fill="#fff" opacity=".45" transform="rotate(-25 146 40)"/>
        ${olhos}
        <circle cx="136" cy="70" r="9" fill="url(#${c})"/><circle cx="182" cy="70" r="9" fill="url(#${c})"/>
        <path d="M148 74 q10 11 20 0" fill="#ff5d8f" stroke="#2b1d3d" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
        <g transform="translate(172 28) rotate(18)">
          <path d="M0 0 L-16 -11 Q-20 0 -16 11 Z" fill="#ff5fa2" stroke="#d6337a" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M0 0 L16 -11 Q20 0 16 11 Z" fill="#ff5fa2" stroke="#d6337a" stroke-width="2.5" stroke-linejoin="round"/>
          <circle r="5.5" fill="#ff8cc6" stroke="#d6337a" stroke-width="2.5"/>
        </g>
      </g>
    </svg>`;
  };
  /* ---------- A Lili borboleta ---------- */
  L.borboleta = function () {
    const a = uid('ba'), b = uid('bb');
    const asa = `<path d="M0 -4 C-30 -60 -96 -56 -88 -12 C-84 10 -40 14 0 4 Z" fill="url(#${a})" stroke="#9b2f7a" stroke-width="3"/>
      <path d="M0 6 C-36 14 -76 34 -60 62 C-46 82 -12 52 0 14 Z" fill="url(#${b})" stroke="#9b2f7a" stroke-width="3"/>
      <circle cx="-52" cy="-20" r="12" fill="#fff" opacity=".7"/><circle cx="-52" cy="-20" r="6" fill="#ffd23f"/>
      <circle cx="-34" cy="40" r="8" fill="#fff" opacity=".7"/><circle cx="-70" cy="-38" r="5" fill="#fff" opacity=".8"/>`;
    return `<svg class="lili-svg" viewBox="-110 -90 220 190" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="${a}" x1="1" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff8cc6"/><stop offset=".5" stop-color="#c77dff"/><stop offset="1" stop-color="#7b6cff"/></linearGradient>
        <linearGradient id="${b}" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb3d9"/><stop offset="1" stop-color="#ff6fb5"/></linearGradient>
      </defs>
      <g><animateTransform attributeName="transform" type="translate" values="0 0;0 -10;0 0" dur="1.6s" repeatCount="indefinite"/>
        <g><animateTransform attributeName="transform" type="scale" values="1 1;.35 1;1 1" dur=".5s" repeatCount="indefinite"/>${asa}</g>
        <g transform="scale(-1 1)"><g><animateTransform attributeName="transform" type="scale" values="1 1;.35 1;1 1" dur=".5s" repeatCount="indefinite"/>${asa}</g></g>
        <ellipse cx="0" cy="18" rx="10" ry="36" fill="#7fd84a" stroke="#2f8f2a" stroke-width="3"/>
        <path d="M-6 -30 C-14 -52 -22 -58 -30 -60" fill="none" stroke="#2f8f2a" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M6 -30 C14 -52 22 -58 30 -60" fill="none" stroke="#2f8f2a" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="-30" cy="-60" r="6" fill="#ff6fb5"/><circle cx="30" cy="-60" r="6" fill="#ff6fb5"/>
        <circle cx="0" cy="-20" r="20" fill="#8be04e" stroke="#2f8f2a" stroke-width="3"/>
        <path d="M-11 -23 q4 -5 8 0 M3 -23 q4 -5 8 0" fill="none" stroke="#2b1d3d" stroke-width="3" stroke-linecap="round"/>
        <path d="M-6 -13 q6 6 12 0" fill="none" stroke="#2b1d3d" stroke-width="3" stroke-linecap="round"/>
        <circle cx="-13" cy="-15" r="4" fill="#ff8fbf" opacity=".8"/><circle cx="13" cy="-15" r="4" fill="#ff8fbf" opacity=".8"/>
      </g>
    </svg>`;
  };

  /* ---------- Paleta de pintor (ícone do Ateliê) ---------- */
  L.paleta = function () {
    const p = uid('pp');
    return `<svg viewBox="0 0 200 170" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs><radialGradient id="${p}" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#fff4dc"/><stop offset="1" stop-color="#f2c98f"/></radialGradient></defs>
      <ellipse cx="100" cy="160" rx="70" ry="7" fill="#000" opacity=".12"/>
      <path d="M100 18 C40 18 10 60 18 100 C26 140 70 150 92 140 C110 132 96 116 112 110 C130 104 140 128 162 118 C190 104 192 60 168 40 C150 24 126 18 100 18 Z" fill="url(#${p})" stroke="#c48a43" stroke-width="4"/>
      <circle cx="58" cy="62" r="13" fill="#ff4f5e"/><circle cx="96" cy="46" r="13" fill="#ffd23f"/><circle cx="136" cy="54" r="13" fill="#3a86ff"/>
      <circle cx="160" cy="88" r="12" fill="#2fbf71"/><circle cx="48" cy="102" r="13" fill="#9b5de5"/><circle cx="78" cy="126" r="10" fill="#ff6fb5"/>
      <circle cx="54" cy="58" r="4" fill="#fff" opacity=".6"/><circle cx="92" cy="42" r="4" fill="#fff" opacity=".6"/><circle cx="132" cy="50" r="4" fill="#fff" opacity=".6"/><circle cx="44" cy="98" r="4" fill="#fff" opacity=".6"/>
      <g><animateTransform attributeName="transform" type="rotate" values="-8 120 120;8 120 120;-8 120 120" dur="2.4s" repeatCount="indefinite"/>
        <rect x="112" y="60" width="14" height="92" rx="7" fill="#c97b3c" stroke="#8a4f1f" stroke-width="3" transform="rotate(35 119 106)"/>
        <rect x="113" y="50" width="12" height="18" fill="#cfd6de" stroke="#7d8790" stroke-width="2.5" transform="rotate(35 119 106)"/>
        <path d="M113 50 Q119 22 125 50 Z" fill="#ff6fb5" stroke="#d6337a" stroke-width="2.5" transform="rotate(35 119 106)"/>
      </g>
    </svg>`;
  };

  /* ---------- Raios de sol (fundo de festa) ---------- */
  L.raios = function (cor) {
    let r = '';
    for (let k = 0; k < 16; k++) r += `<path d="M0 0 L-11 -100 L11 -100 Z" transform="rotate(${k * 22.5})"/>`;
    return `<div class="raios"><svg viewBox="-100 -100 200 200" aria-hidden="true"><g fill="${cor || '#fff'}" opacity=".32"><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="30s" repeatCount="indefinite"/>${r}</g></svg></div>`;
  };

  /* ---------- Cenários de fundo ---------- */
  const nuvem = (cls, st) => `<div class="nuvem-a ${cls}" style="${st}"><svg viewBox="0 0 200 90" aria-hidden="true"><path d="M30 80 C8 80 4 54 24 48 C22 26 52 16 66 32 C74 8 118 6 126 34 C140 20 170 26 168 50 C190 52 194 80 170 80 Z" fill="#fff"/><path d="M30 80 C14 80 8 66 16 58 C26 70 160 72 186 64 C190 74 182 80 170 80 Z" fill="#e3f1ff"/></svg></div>`;
  const brilhos = k => { let s = ''; for (let i = 0; i < k; i++) s += `<i class="brilho" style="left:${(i * 37 + 7) % 96}%;top:${(i * 23 + 5) % 60}%;animation-delay:${-(i * .7) % 3}s"></i>`; return s; };
  function flores(y0) {
    const cores = ['#ff6fb5', '#ffd23f', '#fff', '#c77dff', '#ff8c42'];
    let s = '';
    for (let i = 0; i < 26; i++) {
      const x = (i * 41 + 13) % 1000, y = y0 + ((i * 17) % 40), c = cores[i % cores.length];
      s += `<g transform="translate(${x} ${y})"><circle r="6" cx="-6" fill="${c}"/><circle r="6" cx="6" fill="${c}"/><circle r="6" cy="-6" fill="${c}"/><circle r="6" cy="6" fill="${c}"/><circle r="4.5" fill="#ffb703"/></g>`;
    }
    return s;
  }
  L.cena = function (tema) {
    const d = document.createElement('div');
    d.className = 'cena cena-' + tema;
    if (tema === 'prado' || tema === 'jogo') {
      const baixo = tema === 'jogo';
      d.innerHTML = `
        <div class="sol"><svg viewBox="-100 -100 200 200" aria-hidden="true"><g fill="#ffe066" opacity=".55">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(k => `<path d="M0 0 L-12 -96 L12 -96 Z" transform="rotate(${k * 30})"/>`).join('')}</g><circle r="44" fill="#ffd23f"/><circle r="36" fill="#ffe680"/></svg></div>
        ${nuvem('n1', 'top:6%;width:180px')}${nuvem('n2', 'top:16%;width:130px')}${nuvem('n3', 'top:3%;width:110px')}
        ${brilhos(8)}
        <svg class="colinas${baixo ? ' baixas' : ''}" viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 120 C150 40 300 60 420 110 C560 170 700 50 820 70 C900 82 960 100 1000 90 L1000 300 L0 300 Z" fill="#a8e6a0"/>
          <path d="M0 170 C120 120 260 130 380 170 C520 215 660 120 800 140 C890 152 950 170 1000 160 L1000 300 L0 300 Z" fill="#7fd66b"/>
          <path d="M0 225 C160 190 300 205 460 225 C620 245 780 195 1000 215 L1000 300 L0 300 Z" fill="#5cc153"/>
          ${baixo ? '' : flores(235)}
        </svg>`;
    } else if (tema === 'atelie') {
      let band = '';
      const cs = ['#ff6fb5', '#ffd23f', '#4cc9f0', '#7bd389', '#c77dff', '#ff8c42'];
      for (let i = 0; i < 20; i++) { const x = i * 52 + 6; const y = 6 + Math.sin(i / 19 * Math.PI) * 16; band += `<path d="M${x} ${y} L${x + 44} ${y + (Math.cos(i / 19 * Math.PI) * 5)} L${x + 22} ${y + 36} Z" fill="${cs[i % 6]}" stroke="rgba(0,0,0,.08)" stroke-width="2"/>`; }
      d.innerHTML = `<div class="bolinhas-fundo"></div>
        <svg class="bandeirinhas" viewBox="0 0 1040 64" preserveAspectRatio="none" aria-hidden="true"><path d="M0 6 Q520 44 1040 6" fill="none" stroke="#c48a43" stroke-width="3"/>${band}</svg>
        <div class="mancha m1"></div><div class="mancha m2"></div><div class="mancha m3"></div><div class="mancha m4"></div>
        ${brilhos(6)}`;
    }
    document.body.insertBefore(d, document.body.firstChild);
    return d;
  };

  /* ---------- Título com letras coloridas que saltam ---------- */
  L.tituloArcoIris = function (el) {
    const cs = ['#ff5fa2', '#ff8c42', '#ffc61a', '#3ec46d', '#33b5f0', '#9b5de5'];
    let i = 0;
    el.innerHTML = el.textContent.split('').map(ch => ch === ' ' ? '<span class="esp"> </span>' : `<span class="salta" style="color:${cs[i % 6]};animation-delay:${(i++) * .09}s">${ch}</span>`).join('');
  };
})();
