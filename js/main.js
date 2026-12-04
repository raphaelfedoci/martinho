(function () {
    var s = [].slice.call(document.querySelectorAll('.slide')), d = document.getElementById('dots'), i = 0, t;
    s.forEach(function (_, k) { var b = document.createElement('button'); b.setAttribute('aria-label', 'Slide ' + (k + 1)); b.onclick = function () { go(k); play() }; d.appendChild(b) });
    function go(n) { i = n; s.forEach(function (e, k) { e.classList.toggle('on', k === n) });[].forEach.call(d.children, function (b, k) { b.setAttribute('aria-current', k === n) }) }
    function play() { clearInterval(t); if (!matchMedia('(prefers-reduced-motion:reduce)').matches) t = setInterval(function () { go((i + 1) % s.length) }, 6000) }
    go(0); play();
    var bg = document.getElementById('burger'), m = document.getElementById('menu');
    bg.onclick = function () { var o = m.classList.toggle('open'); bg.setAttribute('aria-expanded', o) };
    m.addEventListener('click', function (e) { if (e.target.tagName === 'A') m.classList.remove('open') });
    document.getElementById('f').onsubmit = function (e) { e.preventDefault(); document.getElementById('ok').style.display = 'block'; this.reset() };
})();

(function () {
    var v = document.querySelector('.hero-video');
    if (!v) return;
    v.muted = true; v.defaultMuted = true; v.loop = true;
    v.setAttribute('playsinline', ''); v.setAttribute('webkit-playsinline', '');
    function play() { var p = v.play(); if (p && p.catch) p.catch(function () { }) }
    v.addEventListener('ended', function () { v.currentTime = 0; play() });
    v.addEventListener('pause', function () { if (!document.hidden && !v.ended) play() });
    document.addEventListener('visibilitychange', function () { if (!document.hidden) play() });
    ['touchstart', 'click', 'scroll'].forEach(function (ev) { window.addEventListener(ev, play, { once: true, passive: true }) });
    play();
})();
