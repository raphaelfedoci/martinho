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
    /* desktop (>900px): video1.mp4 | mobile (<=900px): mantém o hero.mp4 original */
    var src = v.querySelector('source');
    if (src && src.dataset.desktop && matchMedia('(min-width:901px)').matches) {
        src.src = src.dataset.desktop;
        v.load();
    }
    v.muted = true; v.defaultMuted = true; v.loop = true;
    v.setAttribute('playsinline', ''); v.setAttribute('webkit-playsinline', '');
    function play() { var p = v.play(); if (p && p.catch) p.catch(function () { }) }
    v.addEventListener('ended', function () { v.currentTime = 0; play() });
    v.addEventListener('pause', function () { if (!document.hidden && !v.ended) play() });
    document.addEventListener('visibilitychange', function () { if (!document.hidden) play() });
    ['touchstart', 'click', 'scroll'].forEach(function (ev) { window.addEventListener(ev, play, { once: true, passive: true }) });
    play();
})();

/* carrossel 3D em cubo */
(function () {
    var c = document.getElementById('cube'); if (!c) return;
    var stage = document.getElementById('stage'), box = document.getElementById('cdots');
    var f = [].slice.call(c.children), n = f.length, i = 0, t, x0 = null;
    var reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
    function cur() { return ((i % n) + n) % n }
    f.forEach(function (_, k) { var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Ir para a foto ' + (k + 1)); b.onclick = function () { go(i + ((k - cur() + n + 1) % n) - 1); play() }; box.appendChild(b) });
    function go(k) {
        i = k;
        c.style.transform = 'translateZ(calc(var(--w) / -2)) rotateY(' + (-90 * i) + 'deg)';
        f.forEach(function (e, j) { e.setAttribute('aria-hidden', j !== cur()); var a = e.querySelector('a'); if (a) a.tabIndex = j === cur() ? 0 : -1 });
        [].forEach.call(box.children, function (b, j) { b.setAttribute('aria-current', j === cur()) });
    }
    function play() { clearInterval(t); if (!reduce) t = setInterval(function () { go(i + 1) }, 5000) }
    document.getElementById('prev').onclick = function () { go(i - 1); play() };
    document.getElementById('next').onclick = function () { go(i + 1); play() };
    stage.addEventListener('mouseenter', function () { clearInterval(t) });
    stage.addEventListener('mouseleave', play);
    stage.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX }, { passive: true });
    stage.addEventListener('touchend', function (e) { if (x0 === null) return; var d = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(d) > 40) { go(i + (d < 0 ? 1 : -1)); play() } });
    document.getElementById('equipe').addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') { go(i - 1); play() } else if (e.key === 'ArrowRight') { go(i + 1); play() } });
    go(0); play();
})();
