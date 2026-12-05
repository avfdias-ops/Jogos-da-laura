/* Música de fundo do ecrã "Escrever": melodia original, calma, de guitarra dedilhada (sintetizada, sem ficheiros) */
(function () {
  const ecra = document.getElementById('tracar');
  if (!ecra) return;
  let ligada = localStorage.getItem('laura_musica') !== '0';
  let ctx = null, mestre = null, eco = null, relogio = null, proxima = 0, passo = 0, aTocar = false;

  // Acordes (notas MIDI): Lá menor 9 – Fá maj7 – Dó – Sol 6 – Lá menor – Fá maj7 – Ré menor 7 – Mi sus4
  const ACORDES = [
    [45, 52, 59, 60, 64], [41, 48, 57, 60, 64], [48, 55, 60, 64, 67], [43, 50, 59, 62, 64],
    [45, 52, 57, 60, 64], [41, 48, 55, 57, 64], [38, 45, 53, 57, 60], [40, 47, 57, 59, 64]
  ];
  // Dedilhado em 6 tempos: baixo, 2.ª, 3.ª, 4.ª, 3.ª, 2.ª
  const PADRAO = [0, 1, 2, 3, 2, 1];
  // Pequena melodia original por cima (null = silêncio), uma nota por compasso no 1.º tempo e às vezes no 4.º
  const MELODIA = [[76, 74], [72, null], [74, 72], [71, null], [76, 79], [76, 74], [72, 69], [71, null]];
  const COLCHEIA = 0.36; // segundos

  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  function iniciarAudio() {
    if (ctx) { if (ctx.state !== 'running') ctx.resume(); return; }
    ctx = window.Laura && Laura.ctx ? Laura.ctx() : null; if (!ctx) return;
    mestre = ctx.createGain(); mestre.gain.value = 0;
    // reverberação suave (ambiente intimista)
    eco = ctx.createConvolver();
    const n = ctx.sampleRate * 2.2, b = ctx.createBuffer(2, n, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3); }
    eco.buffer = b;
    const molhado = ctx.createGain(); molhado.gain.value = 0.28;
    eco.connect(molhado); molhado.connect(ctx.destination);
    mestre.connect(ctx.destination); mestre.connect(eco);
  }
  function corda(m, t, vol, dur) {
    const f = hz(m), o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter();
    o1.type = 'triangle'; o1.frequency.value = f;
    o2.type = 'sine'; o2.frequency.value = f * 2.002; // brilho da corda
    const g2 = ctx.createGain(); g2.gain.value = 0.25;
    lp.type = 'lowpass'; lp.frequency.setValueAtTime(3200, t); lp.frequency.exponentialRampToValueAtTime(900, t + dur * 0.6);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o1.connect(lp); o2.connect(g2); g2.connect(lp); lp.connect(g); g.connect(mestre);
    o1.start(t); o2.start(t); o1.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
  }
  function agendar() {
    if (ctx.state !== 'running') { try { ctx.resume(); } catch (e) {} return; }
    // baixar a música enquanto a voz fala
    const falar = 'speechSynthesis' in window && speechSynthesis.speaking;
    mestre.gain.setTargetAtTime(aTocar ? (falar ? 0.05 : 0.13) : 0, ctx.currentTime, 0.25);
    if (proxima < ctx.currentTime - 0.1) proxima = ctx.currentTime + 0.05; // não despejar notas atrasadas
    while (proxima < ctx.currentTime + 0.4) {
      const compasso = Math.floor(passo / 6) % ACORDES.length, tempo = passo % 6, ac = ACORDES[compasso];
      const nota = ac[PADRAO[tempo] + (tempo === 0 ? 0 : 1)];
      const humano = (Math.random() - 0.5) * 0.015;
      corda(nota, proxima + humano, tempo === 0 ? 0.32 : 0.2, tempo === 0 ? 2.6 : 1.6);
      if (tempo === 0 && compasso % 2 === 1) corda(ac[4], proxima + 0.02, 0.12, 2.2);
      const mel = MELODIA[compasso][tempo === 0 ? 0 : tempo === 3 ? 1 : -1];
      if (mel) corda(mel, proxima + 0.01, 0.22, 2.4);
      proxima += COLCHEIA * (tempo === 5 ? 1.08 : 1); // pequena respiração no fim do compasso
      passo++;
    }
  }
  function comecar() {
    if (aTocar || !ligada) return;
    iniciarAudio(); if (!ctx) return;
    aTocar = true; proxima = ctx.currentTime + 0.15;
    if (!relogio) relogio = setInterval(agendar, 100);
  }
  function parar() {
    aTocar = false;
    if (ctx) mestre.gain.setTargetAtTime(0, ctx.currentTime, 0.2);
    clearInterval(relogio); relogio = null;
  }

  // botão 🎵 na barra do ecrã Escrever
  const btn = document.createElement('button');
  btn.className = 'btn-redondo'; btn.id = 'tMusica'; btn.setAttribute('aria-label', 'Música');
  const desenharBtn = () => { btn.textContent = ligada ? '🎵' : '🔕'; btn.style.opacity = ligada ? 1 : 0.6; };
  desenharBtn();
  btn.onclick = () => {
    ligada = !ligada; localStorage.setItem('laura_musica', ligada ? '1' : '0'); desenharBtn();
    if (ligada) comecar(); else parar();
  };
  const ouvir = document.getElementById('tOuvir');
  const grupo = document.createElement('div'); grupo.className = 'direita'; grupo.style.display = 'flex';
  ouvir.parentNode.insertBefore(grupo, ouvir); grupo.appendChild(btn); grupo.appendChild(ouvir);

  // tocar só enquanto o ecrã Escrever está aberto
  const ver = () => { if (ecra.classList.contains('ativo') && !document.hidden) comecar(); else parar(); };
  new MutationObserver(ver).observe(ecra, { attributes: true, attributeFilter: ['class'] });
  document.addEventListener('visibilitychange', ver);
})();
