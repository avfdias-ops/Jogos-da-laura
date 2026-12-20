/* Neve de Natal: flocos a cair devagar, só de 1 de dezembro a 6 de janeiro. Não interfere com os toques. */
(function () {
  var d = new Date(), m = d.getMonth(), dia = d.getDate();
  if (!(m === 11 || (m === 0 && dia <= 6)) && location.search.indexOf('natal') < 0) return;
  var css = '.neve{position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:1;overflow:hidden}' +
    '.floco{position:absolute;top:-40px;color:#fff;text-shadow:0 0 2px #7fb8e6,0 0 6px rgba(80,150,220,.6);-webkit-animation:cai linear infinite;animation:cai linear infinite}' +
    '@-webkit-keyframes cai{0%{-webkit-transform:translate3d(0,-40px,0) rotate(0)}50%{-webkit-transform:translate3d(30px,50vh,0) rotate(180deg)}100%{-webkit-transform:translate3d(-10px,105vh,0) rotate(360deg)}}' +
    '@keyframes cai{0%{transform:translate3d(0,-40px,0) rotate(0)}50%{transform:translate3d(30px,50vh,0) rotate(180deg)}100%{transform:translate3d(-10px,105vh,0) rotate(360deg)}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var caixa = document.createElement('div'); caixa.className = 'neve';
  var formas = ['❄', '❅', '❆', '•'];
  for (var i = 0; i < 22; i++) {
    var f = document.createElement('div'); f.className = 'floco';
    f.textContent = formas[i % formas.length];
    var t = 8 + Math.random() * 10;
    f.style.left = (Math.random() * 100) + '%';
    f.style.fontSize = (14 + Math.random() * 20) + 'px';
    f.style.opacity = (.55 + Math.random() * .45).toFixed(2);
    f.style.webkitAnimationDuration = f.style.animationDuration = t.toFixed(1) + 's';
    f.style.webkitAnimationDelay = f.style.animationDelay = (-Math.random() * t).toFixed(1) + 's';
    caixa.appendChild(f);
  }
  document.body.appendChild(caixa);
})();
