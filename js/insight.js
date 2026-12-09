/* Clink, what the data said: the two insights, drawn in Clink's own pieces on the drawings' yellow.
   drag: the bottom panel adds five text boxes, three dragged out onto the board as the card in the hand and two added
   with a press, and the tally fills to the logs' split: drag and drop about 60%, the button about 40%.
   link: the App Connector's apps send their work into a section, one each, and then the card turns into a page and the
   section's cards go out into it, each becoming a heading with its text. It plays forward and back, so on the way back
   the work goes home again ("Bring work in from where it lives, and send it back", as the card itself says).
   The panel, the App Connector, the section and the cards are the product's own (plak: 21-addmenu.js and board.css's
   .ddock and .am-ghost, 29-figma.js's picker and its marks). Each is drawn at 1200×400 (3:1) and scaled to its panel;
   in a panel under 720 wide (a phone) it is laid out again at 640×400, so Clink's type stays readable. It runs only
   while in view and on show in the series, and reduced motion shows its end. */
(() => {
  const figs = [...document.querySelectorAll('.ia[data-ia]')];
  if (!figs.length) return;
  const NARROW = 720;   // a panel narrower than this gets the 640×400 layout

  /* ---------- shared ---------- */
  const PATH = { box: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M8 9V7.5h8V9"/><path d="M12 7.5v9"/><path d="M10.25 16.5h3.5"/>',
    doc: '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    goal: '<path d="M12 13V2l8 4-8 4"/><path d="M20.561 10.222a9 9 0 1 1-12.55-5.29"/><path d="M8.002 9.997a5 5 0 1 0 8.9 2.02"/>',
    folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
    msg: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>', plus: '<path d="M5 12h14"/><path d="M12 5v14"/>', chev: '<path d="m6 9 6 6 6-6"/>',
    plug: '<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',
    go: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>' };
  const I = (n, s, w = 1.6) => `<svg class="ia-i" width="${s}" height="${s}" viewBox="0 0 24 24" stroke-width="${w}" aria-hidden="true">${PATH[n]}</svg>`;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, k) => a + (b - a) * k;
  const P = (t, t0, d) => clamp((t - t0) / d);
  const io = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(2 - 2 * k, 3) / 2;
  const pop = a => a >= 1 ? 1 : lerp(.6, 1, 1 + 2.7 * Math.pow(a - 1, 3) + 1.7 * Math.pow(a - 1, 2));
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, k) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], k))).join(',')})`; };
  const n2 = v => v.toFixed(2), n3 = v => v.toFixed(3);
  const sty = (el, p, v) => { const c = el._ia || (el._ia = {}); if (c[p] !== v) { c[p] = v; el.style[p] = v; } };
  const place = (el, x, y, w, h, r, s) => sty(el, 'transform', `translate(${n2(x + w / 2)}px,${n2(y + h / 2)}px) rotate(${n2(r)}deg) scale(${n3(s)}) translate(${n2(-w / 2)}px,${n2(-h / 2)}px)`);
  const off = (el, anc) => { let x = 0, y = 0, e = el; while (e && e !== anc) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; } return { x, y, w: el.offsetWidth, h: el.offsetHeight }; };
  const stage = (fig, wide) => {
    const st = document.createElement('div'); st.className = 'ia-st' + (wide ? ' wide' : ''); fig.append(st);
    const add = (cls, html) => { const e = document.createElement('div'); e.className = cls; e.innerHTML = html; st.append(e); return e; };
    return { st, add };
  };
  // a card on the board, and the same card lifted (the panel's own shadow, --sh-3)
  const CARD = a => `0 1px 2px rgba(20,20,18,.04),0 0 0 1px rgba(20,20,18,.08),0 2px 6px rgba(20,20,18,${n3(.06 * a)}),0 28px 56px -18px rgba(20,20,18,${n3(.28 * a)})`;

  /* ---------- drag: five text boxes, three dragged out of the panel and two added with a press ---------- */
  function drag(fig, wide) {
    const { st, add } = stage(fig, wide);
    // wide: one row of five boxes 200 wide across the board; narrow: three and two. Each add is a fifth of the track.
    const W = wide ? 1200 : 640, BW = wide ? 200 : 164, STEP = 1.45, T = 10.6, TL = wide ? 72 : 52;
    const AT = wide ? [[40, 176], [270, 176], [500, 176], [730, 176], [960, 176]] : [[36, 110], [238, 110], [440, 110], [137, 202], [339, 202]];
    const ADDS = [['d', 'Brief', 'Due Friday'], ['b', 'References', 'Three links'], ['d', 'Interviews', 'Notes from Tuesday'], ['b', 'Sketches', 'Round two'], ['d', 'Feedback', 'From the tutor']]
      .map((a, i) => [...a, ...AT[i]]);
    const tally = add('ia-tally', [['Drag and drop', '60%'], ['Button', '40%']].map(([n, v]) => `<div class="ia-row"><span>${n}</span><span class="ia-tr"><i></i></span><span class="ia-pc">${v}</span></div>`).join(''));
    const fills = [...tally.querySelectorAll('.ia-tr i')], pcs = [...tally.querySelectorAll('.ia-pc')];
    const dock = add('ia-dk', [['box', 'Text box'], ['doc', 'Doc Editor'], ['goal', 'Dock'], ['folder', 'Section']].map(([ic, n]) => `<span class="ia-qa">${I(ic, 17)}<span>${n}</span></span>`).join('')
      + `<span class="ia-qa ic">${I('msg', 17)}</span><span class="ia-qa ic more">${I('plus', 17, 2)}</span>`);
    const btn = dock.firstElementChild;
    const boxes = ADDS.map(([k, h, p, x, y]) => {
      const el = add('ia-bx', `<div class="ia-gf">${I('box', 17)}<b>Text box</b></div><div class="ia-bf"><div class="ia-bh">${h}</div><div class="ia-bp">${p}</div></div>`);
      return { el, k, x, y, gf: el.firstElementChild, bf: el.lastElementChild };
    });
    let B, G;
    function measure() {
      dock.style.left = n2((W - dock.offsetWidth) / 2) + 'px'; dock.style.top = (400 - 16 - dock.offsetHeight) + 'px';
      B = off(btn, st); G = { w: boxes[0].gf.offsetWidth, h: boxes[0].gf.offsetHeight };
      boxes.forEach(b => { b.h = b.bf.offsetHeight; });
    }
    function render(t) {
      const out = 1 - io(P(t, 9.6, .6));   // the end: the board clears for the next run
      let nd = 0, nb = 0, hov = 0;
      boxes.forEach((b, i) => {
        const t0 = .5 + i * STEP;
        if (b.k === 'd') {
          // the card in the hand: lifted off the panel, tilted as Add's is, carried over and set down as the text box
          const e = P(t, t0, .95), m = io(e), km = io(clamp((e - .62) / .38)), lift = io(clamp(e / .18));
          const w = lerp(G.w, BW, km), h = lerp(G.h, b.h, km);
          const cx = lerp(B.x + B.w / 2, b.x + BW / 2, m), cy = lerp(B.y + B.h / 2, b.y + b.h / 2, m) - Math.sin(Math.PI * m) * 46;
          sty(b.el, 'opacity', n3((t >= t0 ? clamp((t - t0) / .08) : 0) * out));
          sty(b.el, 'width', n2(w) + 'px'); sty(b.el, 'height', n2(h) + 'px');
          place(b.el, cx - w / 2, cy - h / 2, w, h, -2 * lift * (1 - km), 1 + .04 * lift * (1 - km));
          sty(b.el, 'borderRadius', '16px'); sty(b.el, 'boxShadow', CARD(lift * (1 - km)));
          sty(b.gf, 'opacity', n3(1 - clamp(km * 2))); sty(b.bf, 'opacity', n3(clamp(km * 2 - 1)));
          hov = Math.max(hov, P(t, t0 - .12, .1) * (1 - P(t, t0 + .2, .2)) * .5);
          nd += io(P(t, t0 + .95, .3));
        } else {
          // a press: the button darkens for a beat, as it does pressed, and the text box comes up on the board
          const a = P(t, t0 + .12, .45);
          sty(b.el, 'opacity', n3(clamp(a * 4) * out));
          sty(b.el, 'width', BW + 'px'); sty(b.el, 'height', b.h + 'px');
          place(b.el, b.x, b.y, BW, b.h, 0, pop(a));
          sty(b.el, 'borderRadius', '16px'); sty(b.el, 'boxShadow', CARD(0)); sty(b.gf, 'opacity', '0'); sty(b.bf, 'opacity', '1');
          hov = Math.max(hov, P(t, t0 - .04, .08) * (1 - P(t, t0 + .28, .25)));
          nb += io(P(t, t0 + .3, .3));
        }
      });
      sty(btn, 'backgroundColor', mix('#FFFFFF', '#E8E8E5', hov));
      sty(fills[0], 'width', n2(nd * TL * out) + 'px'); sty(fills[1], 'width', n2(nb * TL * out) + 'px');
      pcs.forEach(p => sty(p, 'opacity', n3(P(t, 7.35, .35) * out)));
    }
    return { st, W, measure, render, T, still: 8.6, loop: u => u % T };
  }

  /* ---------- link: four apps send their work into a section, then the section goes out as one page ---------- */
  // the apps as the App Connector lists them, in its order, with their marks in the card's ink (29-figma.js)
  const LOGO = {
    notion: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z"/></svg>',
    discord: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52.07.07 0 0 0-.08.04c-.21.38-.44.87-.61 1.25a18.27 18.27 0 0 0-5.49 0 12.64 12.64 0 0 0-.62-1.25.08.08 0 0 0-.08-.04 19.74 19.74 0 0 0-4.88 1.52.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06a.08.08 0 0 0 .03.06 19.9 19.9 0 0 0 5.99 3.03.08.08 0 0 0 .08-.03c.46-.63.87-1.3 1.23-1.99a.08.08 0 0 0-.04-.11 13.1 13.1 0 0 1-1.87-.89.08.08 0 0 1-.01-.13l.37-.29a.07.07 0 0 1 .08-.01c3.93 1.79 8.18 1.79 12.06 0a.07.07 0 0 1 .08.01l.37.29a.08.08 0 0 1-.01.13c-.6.35-1.22.65-1.87.89a.08.08 0 0 0-.04.11c.36.7.77 1.36 1.23 1.99a.08.08 0 0 0 .08.03 19.84 19.84 0 0 0 6-3.03.08.08 0 0 0 .03-.06c.5-5.18-.84-9.67-3.55-13.66a.06.06 0 0 0-.03-.03zM8.02 15.33c-1.18 0-2.16-1.09-2.16-2.42s.96-2.42 2.16-2.42c1.21 0 2.18 1.1 2.16 2.42 0 1.33-.96 2.42-2.16 2.42zm7.97 0c-1.18 0-2.15-1.09-2.15-2.42s.95-2.42 2.15-2.42c1.21 0 2.18 1.1 2.16 2.42 0 1.33-.95 2.42-2.16 2.42z"/></svg>',
    figma: '<svg viewBox="0 0 38 57" fill="currentColor" aria-hidden="true"><path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z"/><path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" opacity=".72"/><path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" opacity=".86"/><path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" opacity=".58"/><path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" opacity=".44"/></svg>',
    asana: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="6.6" r="4.6"/><circle cx="5.4" cy="16.2" r="4.6"/><circle cx="18.6" cy="16.2" r="4.6"/></svg>' };
  const APPS = [['notion', 'Notion', 'Project brief', 'A page in Notion'], ['discord', 'Discord', 'Shared files', 'Files in Discord'],
    ['figma', 'Figma', 'Poster v3', 'A frame in Figma'], ['asana', 'Asana', 'Launch tasks', 'A project in Asana']];

  function link(fig, wide) {
    const { st, add } = stage(fig, wide);
    // wide: the App Connector, the section and the page side by side, the work moving left to right and back;
    // narrow: the App Connector itself turns into the page once its work is in
    const W = wide ? 1200 : 640, T = wide ? 7.8 : 8.2, AY = 26, AW = 272, AH = 348, SW = 292;
    const AX = wide ? 60 : 28, SX = wide ? 454 : 320, PX = wide ? 868 : 40, PW = wide ? 272 : 248;
    const CW = SW - 24, CH = 58, PR = 62;                                        // a card in the section; a row on the page
    const TX = wide ? 4.75 : 5.25;                                               // the work starts going out
    const PAGE = `<div class="ia-pg"><div class="ia-pgh">${I('file', 18)}<span>Project</span></div></div>`;
    const ac = add('ia-ac', `<div class="ia-acc"><div class="ia-aph"><span class="ia-lg">${I('plug', 18)}</span><div class="ia-at"><b>App Connector</b><span>Pick an app</span></div></div>
      <div class="ia-ph"><b>Connect an app</b><span>Bring work in from where it lives, and send it back.</span></div>
      <div class="ia-grid">${APPS.map(([k, n]) => `<div class="ia-app"><span class="ia-atop"><span class="ia-al">${LOGO[k]}</span><span class="ia-go">${I('go', 13, 2.4)}</span></span><span class="ia-an">${n}</span></div>`).join('')}</div></div>${wide ? '' : PAGE}`);
    const acc = ac.firstElementChild, pg = wide ? null : ac.lastElementChild;
    const pc = wide ? add('ia-ac', PAGE) : null;
    if (pc) Object.assign(pc.style, { width: PW + 'px', borderRadius: '14px' }), (pc.firstElementChild.style.opacity = '1');
    const tiles = [...ac.querySelectorAll('.ia-app')].map(el => ({ el, al: el.querySelector('.ia-al'), go: el.querySelector('.ia-go') }));
    const sec = add('ia-sec', `<div class="ia-fh"><span class="ia-tg">${I('chev', 16, 2)}</span><span class="ia-ic">${I('folder', 15)}</span><span class="ia-fn">Project</span><span class="ia-fc"></span></div>`);
    const fc = sec.querySelector('.ia-fc');
    const card = ([k, , h, p]) => `<span class="ia-cl">${LOGO[k]}</span><span class="ia-ct"><b>${h}</b><span>${p}</span></span>`;
    const cards = APPS.map(a => { const el = add('ia-card', card(a)); return { el, cl: el.firstElementChild, ct: el.lastElementChild }; });
    const outs = APPS.map(a => { const el = add('ia-card', card(a)); return { el, cl: el.firstElementChild, ct: el.lastElementChild, sp: el.querySelector('.ia-ct span') }; });
    const bars = APPS.map((a, j) => [add('ia-bar', ''), add('ia-bar', ''), j]);
    const BARW = [[196, 150], [180, 128], [200, 112], [168, 140]];
    Object.assign(sec.style, { left: SX + 'px', top: AY + 'px', width: SW + 'px', height: AH + 'px' });
    let A = [];
    function measure() { A = tiles.map(tl => off(tl.al, st)); }
    const slot = j => ({ x: SX + 12, y: AY + 52 + j * (CH + 8) });
    const row = j => ({ x: PX + 20, y: AY + 76 + j * PR });
    function render(t) {
      // into the section: each app, as its card is hovered, sends its work over; the work opens into a card on the way
      let n = 0;
      tiles.forEach((tl, i) => {
        const ti = .6 + i * .85, hv = P(t, ti, .2) * (1 - P(t, ti + .75, .25));
        sty(tl.el, 'backgroundColor', mix('#FFFFFF', '#F2F2F0', hv)); sty(tl.el, 'transform', `translateY(${n2(-2 * hv)}px)`);
        sty(tl.al, 'backgroundColor', mix('#F2F2F0', '#FFFFFF', hv)); sty(tl.al, 'boxShadow', `0 1px 3px rgba(0,0,0,${n3(.08 * hv)})`);
        sty(tl.go, 'opacity', n3(hv)); sty(tl.go, 'transform', `scale(${n3(lerp(.8, 1, hv))})`);
        const c = cards[i], e = io(P(t, ti + .12, .8)), s = slot(i), a = A[i];
        const w = lerp(a.w, CW, e), h = lerp(a.h, CH, e);
        sty(c.el, 'opacity', n3(clamp((t - ti - .12) / .08)));
        sty(c.el, 'width', n2(w) + 'px'); sty(c.el, 'height', n2(h) + 'px');
        place(c.el, lerp(a.x, s.x, e), lerp(a.y, s.y, e) - Math.sin(Math.PI * e) * 30, w, h, 0, 1);
        sty(c.el, 'borderRadius', n2(lerp(13, 16, e)) + 'px'); sty(c.el, 'backgroundColor', mix('#F2F2F0', '#FFFFFF', e));
        sty(c.el, 'boxShadow', `0 1px 2px rgba(20,20,18,${n3(.04 * e)}),0 0 0 1px rgba(20,20,18,${n3(.08 * e)}),0 10px 22px -10px rgba(20,20,18,${n3(.3 * Math.sin(Math.PI * e))})`);
        sty(c.cl, 'transform', `translate(${n2(lerp(6, 14, e))}px,${n2(lerp(6, 14, e))}px)`); sty(c.ct, 'opacity', n3(clamp(e * 2.2 - 1.1)));
        if (e > .97) n++;
      });
      sty(fc, 'opacity', n ? '1' : '0'); if (n) fc.textContent = n + (n > 1 ? ' items' : ' item');
      sty(ac, 'height', AH + 'px');
      if (wide) {
        // the page comes up on the right, empty, ready for the work
        const kp = io(P(t, 4.2, .5));
        sty(pc, 'height', AH + 'px'); sty(pc, 'opacity', n3(kp));
        sty(pc, 'transform', `translate(${PX}px,${n2(AY + 14 * (1 - kp))}px)`);
        sty(pc, 'boxShadow', `0 1px 2px rgba(20,20,18,.04),0 0 0 1px rgba(20,20,18,.08),0 24px 48px -24px rgba(20,20,18,${n3(.3 * kp)})`);
        sty(ac, 'transform', `translate(${AX}px,${AY}px)`); sty(ac, 'boxShadow', '0 1px 2px rgba(20,20,18,.04),0 0 0 1px rgba(20,20,18,.08)');
      } else {
        // the App Connector turns into the page
        const kf = P(t, 4.4, .3), kg = io(P(t, 4.5, .6)), kp = P(t, 4.95, .3);
        sty(acc, 'opacity', n3(1 - kf)); sty(pg, 'opacity', n3(kp));
        sty(ac, 'width', n2(lerp(AW, PW, kg)) + 'px'); sty(ac, 'borderRadius', n2(lerp(24, 14, kg)) + 'px');
        sty(ac, 'transform', `translate(${n2(lerp(AX, PX, kg))}px,${AY}px)`);
        sty(ac, 'boxShadow', `0 1px 2px rgba(20,20,18,.04),0 0 0 1px rgba(20,20,18,.08),0 24px 48px -24px rgba(20,20,18,${n3(.3 * kg)})`);
      }
      // out of the section: each card goes over as itself and becomes a heading on the page, its text written under it
      outs.forEach((o, j) => {
        const tj = TX + j * .3, e = io(P(t, tj, .75)), s = slot(j), r = row(j);
        const w = lerp(CW, PW - 26, e);
        sty(o.el, 'opacity', t >= tj ? '1' : '0');
        sty(o.el, 'width', n2(w) + 'px'); sty(o.el, 'height', CH + 'px');
        place(o.el, lerp(s.x, r.x - 14, e), lerp(s.y, r.y - 12, e) - Math.sin(Math.PI * e) * 26, w, CH, 0, 1);
        sty(o.el, 'borderRadius', '16px'); sty(o.el, 'backgroundColor', '#FFFFFF');
        sty(o.el, 'boxShadow', `0 1px 2px rgba(20,20,18,${n3(.04 * (1 - e))}),0 0 0 1px rgba(20,20,18,${n3(.08 * (1 - e))}),0 10px 22px -10px rgba(20,20,18,${n3(.3 * Math.sin(Math.PI * e))})`);
        sty(o.cl, 'transform', 'translate(14px,14px)'); sty(o.cl, 'opacity', n3(1 - clamp(e * 1.6))); sty(o.ct, 'transform', `translateX(${n2(lerp(0, -42, e))}px)`); sty(o.sp, 'opacity', n3(1 - clamp(e * 2)));
      });
      bars.forEach(([b1, b2, j]) => {
        const k = P(t, TX + j * .3 + .6, .3), r = row(j);
        [[b1, 24, BARW[j][0]], [b2, 36, BARW[j][1]]].forEach(([b, dy, bw], q) => {
          const kq = io(clamp(k * 1.4 - q * .4));
          sty(b, 'opacity', n3(kq)); sty(b, 'width', n2(bw * lerp(.4, 1, kq)) + 'px'); sty(b, 'transform', `translate(${r.x}px,${r.y + dy}px)`);
        });
      });
    }
    return { st, W, measure, render, T, still: T, loop: u => { const v = u % (2 * T); return v < T ? v : 2 * T - v; } };
  }

  /* ---------- run each, only while in view and on show in the series; laid out again when its panel crosses 720 ---------- */
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SCENES = { drag, link };
  let ready = false, raf = 0, last = 0;
  const build = r => {
    const wide = r.fig.clientWidth >= NARROW;
    if (r.sc && r.wide === wide) return;
    if (r.sc) r.sc.st.remove();
    r.wide = wide; r.sc = SCENES[r.kind](r.fig, wide);
    r.sc.measure(); r.sc.render(still ? r.sc.still : r.sc.loop(r.el)); r.sc.st.classList.add('on');
  };
  const fit = r => { if (!ready) return; build(r); r.sc.st.style.transform = `scale(${r.fig.clientWidth / r.sc.W})`; };
  const runs = figs.filter(fig => SCENES[fig.dataset.ia]).map(fig => {
    const r = { fig, kind: fig.dataset.ia, sc: null, wide: null, vis: false, el: 0 };
    new ResizeObserver(() => fit(r)).observe(fig);
    new IntersectionObserver(es => { r.vis = es[0].isIntersecting; go(); }, { rootMargin: '60px' }).observe(fig);
    return r;
  });
  const tick = now => {
    raf = 0;
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    runs.forEach(r => {
      if (!r.sc) return;
      if (!r.fig.classList.contains('on')) { if (r.el) { r.el = 0; r.sc.render(0); } return; }   // off in the series: back to its start, to begin there when it comes back
      if (!r.vis) return;
      r.el += dt; r.sc.render(r.sc.loop(r.el));
    });
    if (runs.some(r => r.vis)) raf = requestAnimationFrame(tick);
  };
  const go = () => { if (ready && !still && !raf && runs.some(r => r.vis)) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  document.fonts.ready.then(() => {
    ready = true;
    runs.forEach(fit);
    go();
  });
})();
