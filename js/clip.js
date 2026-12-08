/* Clips on case study images. An image marked data-clip="assets/video/x.mp4", the only
   child of its figure, plays that clip on a mouse hover (a tap on a touch screen), muted
   and looping. The clip replaces the image outright, with no fade, the moment its frames
   move, and the frame opens from the image's ratio to the clip's 16:9 at the same width.
   Leaving (another tap, or scrolling it away) pauses the clip and closes the frame, and
   only once the frame is back at the image's ratio does the image return, the clip
   rewound. Nothing is fetched before the first hover; reduced motion and Save-Data keep
   the image. The page styles .clip (position, overflow, height transition). */
(() => {
  const DUR = 700;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (navigator.connection && navigator.connection.saveData) return;

  const clips = [...document.querySelectorAll('img[data-clip]')].map(img => {
    const fig = img.parentElement;
    if (!fig || fig.children.length !== 1) return null;
    const v = document.createElement('video');
    v.muted = v.loop = v.playsInline = v.disablePictureInPicture = true;
    v.preload = 'none';
    v.tabIndex = -1;
    v.setAttribute('aria-hidden', 'true');
    /* the attributes too, which iOS reads to play inline and without sound */
    ['muted', 'playsinline', 'disableremoteplayback'].forEach(a => v.setAttribute(a, ''));
    fig.classList.add('clip');
    fig.append(v);
    return { fig, img, v, on: false, open: false, inView: true, t: 0, ptr: '' };
  }).filter(Boolean);
  if (!clips.length) return;

  const wants = c => c.on && c.inView && !document.hidden;
  /* height in px, from wherever the frame stands now, so the transition always has a start */
  function size(c, h) {
    const f = c.fig;
    if (!f.style.height) { f.style.height = f.offsetHeight + 'px'; f.offsetHeight; }
    f.style.height = Math.round(h) + 'px';
  }
  function sync(c) {
    const { fig, img, v } = c, want = wants(c);
    if (want) {
      clearTimeout(c.t);
      c.t = 0;
      if (!v.getAttribute('src')) { v.preload = 'auto'; v.src = img.dataset.clip; }
      /* A pause() before this resolves rejects it with AbortError, which is expected. */
      if (v.paused) v.play().catch(() => {});
    } else if (!v.paused) v.pause();
    if (!fig.classList.contains('is-playing')) return;
    if (want) { c.open = true; size(c, fig.clientWidth * 9 / 16); return; }
    if (c.t) return;
    const done = () => {
      c.t = 0;
      if (wants(c)) return;
      fig.style.height = '';
      fig.classList.remove('is-playing');
      if (v.currentTime) v.currentTime = 0;
    };
    if (!c.open) return done();
    c.open = false;
    size(c, img.offsetHeight);
    c.t = setTimeout(done, DUR);
  }
  /* the frame clips the clip to the image's own corners, which change at the phone breakpoint */
  const corners = () => clips.forEach(c => { c.fig.style.borderRadius = getComputedStyle(c.img).borderRadius; });

  clips.forEach(c => {
    const { fig, v } = c;
    fig.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { c.on = true; sync(c); } });
    fig.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { c.on = false; sync(c); } });
    fig.addEventListener('pointerdown', e => { c.ptr = e.pointerType; });
    fig.addEventListener('click', () => { if (c.ptr && c.ptr !== 'mouse') { c.on = !c.on; sync(c); } });
    /* show the clip only once frames are actually moving, so a slow first load keeps the image */
    v.addEventListener('playing', () => {
      if (!wants(c)) { v.pause(); return; }
      fig.classList.add('is-playing');
      sync(c);
    });
  });
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      const c = clips.find(x => x.fig === e.target);
      c.inView = e.isIntersecting;
      if (!c.inView) c.on = false;
      sync(c);
    }));
    clips.forEach(c => io.observe(c.fig));
  }
  document.addEventListener('visibilitychange', () => clips.forEach(sync));
  addEventListener('resize', () => { corners(); clips.forEach(c => { if (c.open) size(c, c.fig.clientWidth * 9 / 16); }); });
  corners();
})();
