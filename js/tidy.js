/* Clink, the problem, drawn: a canvas workspace as a team leaves it, and the same board in Clink. On a gray canvas sticky
   notes, loose text, big hand-set headings and comment pins (an initial in a blue ring) pile up one by one, overlapping.
   Then the canvas turns Clink's yellow and each piece finds its place: a heading becomes a section's name, a sticky note
   a text box in that section (the other notes about it folding in under it), a loose line that text box's text, and
   each pin flies into the chat, opening into its message on the way. The run plays forward and then back (a
   boomerang), so on the way back to the mess the messages are pulled out of the chat.
   The board is drawn at 1260×420 and scaled to its frame. Clink's pieces (section, text box, chat, avatars) are its own,
   as the showcase film draws them (plak/clink-ui-showcase: showcase.css, film.js, faces.js). render(t) shows second t
   of the forward run; it runs only while in view, and reduced motion shows the board tidy. */
(() => {
  const fig = document.querySelector('.tidy');
  if (!fig) return;
  const W = 1260, T = 8.6, GRAY = '#E7E6E2', YELLOW = '#F2D34C', BLUE = '#0D99FF', PIN = 44;

  /* ---------- the board: three sections of two text boxes, each box once a sticky note and a loose line ---------- */
  // stk: [colour, x, y, turn] of the sticky note · ln: [x, y, size, turn] of the loose line · at: [x, y, size, turn] of the heading
  const SECS = [
    { name: 'Research', at: [808, 118, 56, -4], boxes: [
      { h: 'User interviews', p: 'Notes from Tuesday', who: 'jane', tm: '2m', stk: ['#FFE07A', 676, 44, -5], ln: [560, 318, 22, 0] },
      { h: 'Competitor scan', p: 'Three tools to compare', who: 'leo', tm: '1h', stk: ['#FFC2B4', 72, 176, 4], ln: [148, 132, 16, -3] }] },
    { name: 'Design', at: [150, 28, 46, 3], boxes: [
      { h: 'Onboarding flow', p: 'Two screens left', who: 'mina', tm: 'Just now', stk: ['#BFE8C6', 1052, 150, -6], ln: [942, 70, 28, 2] },
      { h: 'Moodboard', p: 'Pick one direction', who: 'leo', tm: '5m', stk: ['#C8DBFF', 318, 36, 6], ln: [402, 186, 13, 0] }] },
    { name: 'Launch', at: [330, 300, 64, -2], boxes: [
      { h: 'Launch plan', p: 'Beta ships Friday.', who: 'jane', tm: 'Just now', stk: ['#E2D0FF', 508, 210, -3], ln: [40, 336, 34, -2] },
      { h: 'Press kit', p: 'Product shots, the logo and a short one-pager', who: 'mark', tm: '3m', stk: ['#FFD6A6', 868, 222, 5], ln: [930, 340, 19, 2] }] },
  ];
  // more sticky notes, each about one of the boxes, which fold into it: [box, text, colour, x, y, turn]
  const EXTRA = [[0, 'Ask about onboarding', '#C8DBFF', 24, 24, -7], [1, 'Pricing pages', '#FFE07A', 478, 22, 4], [2, 'Too many steps', '#FFC2B4', 760, 236, -4],
    [3, 'Warmer colours', '#FFD6A6', 214, 190, 7], [4, 'Friday??', '#BFE8C6', 1118, 290, 8], [5, 'Logo files', '#E2D0FF', 900, 40, -6]];
  // the comments, pinned on the canvas as a blue pin with the person's initial, which become the chat's messages: at: [x, y]
  const MSGS = [
    { who: 'mina', tm: '2:14 PM', p: 'Friday or Monday?', at: [800, 170] },
    { who: 'leo', tm: '2:16 PM', p: 'Poster v3 is on the board.', at: [296, 248] },
    { who: 'jane', tm: '2:21 PM', p: 'Interview notes are up.', at: [640, 352] },
  ];
  // the order the pieces land on the canvas: k sticky, x the stickies that fold in, l line, h heading, c comment (by index)
  const ORDER = ['k1', 'x3', 'h1', 'l4', 'k3', 'c1', 'x0', 'l1', 'k4', 'h0', 'x2', 'k0', 'l3', 'c0', 'x5', 'k5', 'l0', 'k2', 'x1', 'h2', 'l2', 'c2', 'x4', 'l5'];
  const NAME = { jane: 'Jane', mark: 'Mark', leo: 'Leo', mina: 'Mina' };

  /* ---------- the doodle heads on yellow, as faces.js draws them (its framing measured once and kept) ---------- */
  const ART = {
    mark: { head: 'M 98,96 C 62,114 46,150 50,186 C 56,236 104,264 156,262 C 214,260 254,224 252,172 C 250,130 226,100 188,88', hair: 'M 102,72 L 122,42 L 138,68 L 158,36 L 174,66 L 194,46',
      nose: 'M 214,174 C 228,180 228,194 214,196', eyes: [[172, 160], [212, 156]], mouth: [190, 222], box: [150.7, 163.4, 300] },
    jane: { head: 'M 150,74 C 214,74 254,118 254,172 C 254,228 210,264 150,264 C 92,264 48,228 48,170 C 48,116 90,74 150,74 Z', hair: 'M 98,62 C 74,58 66,28 90,18 C 116,10 130,38 112,56',
      nose: 'M 206,174 C 220,180 220,194 206,196', eyes: [[170, 160], [208, 158]], mouth: [186, 222], flip: true, box: [149, 156.1, 346.1] },
    leo: { head: 'M 96,86 C 66,112 56,150 60,192 C 66,238 106,264 158,264 C 212,264 250,232 252,184 C 254,138 236,100 200,84 C 166,70 124,70 96,86 Z', hair: 'M 70,128 C 84,70 176,44 238,104',
      nose: 'M 214,176 C 228,182 228,196 214,198', extra: ['M 192,159 C 192,147 186,141 172,141 C 158,141 152,147 152,160 C 152,173 158,180 172,180 C 186,180 192,173 192,159 Z',
        'M 234,156 C 234,144 228,138 214,138 C 200,138 194,144 194,157 C 194,170 200,177 214,177 C 228,177 234,170 234,156 Z', 'M 152,156 L 112,148'],
      eyes: [[172, 160], [214, 157]], mouth: [192, 224], xw: .55, eye: [6.5, 7.5], box: [155.7, 168, 300] },
    mina: { head: 'M 150,74 C 212,74 252,116 252,172 C 252,228 210,264 150,264 C 92,264 50,228 50,172 C 50,116 90,74 150,74 Z', hair: 'M 56,150 C 64,98 108,80 150,80 C 196,80 236,104 246,140',
      extra: ['M 56,150 C 50,184 52,214 64,236'], nose: 'M 208,174 C 222,180 222,194 208,196', dots: [[150, 196], [162, 202], [146, 208], [232, 190], [240, 198]],
      eyes: [[170, 160], [210, 158]], mouth: [188, 224], box: [151, 169, 300] },
  };
  const INK = '#151514', line = w => `fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
  const FACE = {};
  Object.keys(ART).forEach(k => {
    const A = ART[k], [cx, cy, s] = A.box, [mx, my] = A.mouth, [rx, ry] = A.eye || [11, 12];
    const ink = `<path d="${A.head}" ${line(20)}/><path d="${A.hair}" ${line(20)}/>` + (A.extra || []).map(d => `<path d="${d}" ${line(20 * (A.xw || .8))}/>`).join('')
      + `<path d="${A.nose}" ${line(17)}/>` + (A.dots || []).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6.5" fill="${INK}"/>`).join('')
      + A.eyes.map(([x, y]) => `<ellipse cx="${x + 1.2}" cy="${y + .4}" rx="${rx}" ry="${ry}" fill="${INK}"/>`).join('') + `<path d="M ${mx - 16},${my - 4} Q ${mx},${my + 8} ${mx + 16},${my - 6}" ${line(17)}/>`;
    FACE[k] = `<svg viewBox="${cx - s / 2} ${cy - s / 2} ${s} ${s}" aria-hidden="true"><g${A.flip ? ' transform="translate(300,0) scale(-1,1)"' : ''}>${ink}</g></svg>`;
  });
  const AV = k => `<span class="td-av">${FACE[k]}</span>`;
  // lucide, as Clink's icon map has them
  const PATH = { chev: '<path d="m6 9 6 6 6-6"/>', folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
    msg: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>', x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>', plus: '<path d="M5 12h14"/><path d="M12 5v14"/>', up: '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>' };
  const I = (n, s, w = 1.6) => `<svg class="td-i" width="${s}" height="${s}" viewBox="0 0 24 24" stroke-width="${w}" aria-hidden="true">${PATH[n]}</svg>`;
  // a chat message: the avatar, then who, when and what (the pin carries its own avatar, so its first cell is left empty)
  const msgRow = (M, av = AV(M.who)) => `<div class="td-msg">${av}<div class="td-mt"><div class="td-mh"><b>${NAME[M.who]}</b><time>${M.tm}</time></div><p>${M.p}</p></div></div>`;

  /* ---------- build: everything absolute on one 1260×420 stage ---------- */
  const st = document.createElement('div');
  st.className = 'td';
  fig.append(st);
  const add = (cls, html) => { const e = document.createElement('div'); e.className = cls; e.innerHTML = html; st.append(e); return e; };
  const SW = 278, SH = 372, Y0 = 24, CX = 894, CW = 342, BW = SW - 24;   // sections 278 wide, 12 apart, from 24; the chat on the right
  const secs = SECS.map((S, s) => {
    const el = add('td-sec', `<div class="td-fh"><span class="td-tg">${I('chev', 16, 2)}</span><span class="td-ic">${I('folder', 15)}</span><span class="td-fn">${S.name}</span><span class="td-fc">${S.boxes.length} items</span></div>`);
    const x = 24 + s * (SW + 12);
    el.style.cssText = `left:${x}px;top:${Y0}px;width:${SW}px;height:${SH}px`;
    return { el, x, fn: el.querySelector('.td-fn') };
  });
  const chat = add('td-chat', `<div class="td-ci"><div class="td-chh"><span class="td-seg"><span class="on">Chat</span><span>History</span></span><span class="td-cmt">${I('msg', 15)}Comments<i class="td-sw"></i></span><span class="td-x">${I('x', 17, 2)}</span></div>
    <div class="td-feed">${MSGS.map(M => msgRow(M)).join('')}</div>
    <div class="td-comp"><span class="td-ph">Message, or @ to mention people and items</span><span class="td-ab" style="left:12px">${I('plus', 16, 2)}</span><span class="td-ab" style="left:52px">${I('msg', 16)}</span><span class="td-send">${I('up', 16, 2.2)}</span></div></div>`);
  const ci = chat.firstElementChild;
  const boxes = [], extras = [], lines = [], heads = [], cms = [];
  EXTRA.forEach(([b, tx, c, x, y, r]) => extras.push({ el: add('td-bx td-xs', `<div class="td-stk">${tx}</div>`), b, D: [c, x, y, r] }));
  SECS.forEach((S, s) => S.boxes.forEach((B, j) => {
    const el = add('td-bx', `<div class="td-stk">${B.h}</div><div class="td-face"><div class="td-h">${B.h}</div><div class="td-p">${B.p}</div><div class="td-by">${AV(B.who)}<span>${NAME[B.who]}</span><time>${B.tm}</time></div></div>`);
    boxes.push({ el, s, j, D: B.stk, stk: el.firstElementChild, face: el.lastElementChild });
  }));
  boxes.forEach((b, i) => lines.push({ el: add('td-ln', SECS[b.s].boxes[b.j].p), b, D: SECS[b.s].boxes[b.j].ln }));
  SECS.forEach((S, s) => heads.push({ el: add('td-hd', S.name), s, D: S.at }));
  // a comment: the pin is the person's avatar in a blue ring, and it opens into the message, its text in the same place as the row's
  MSGS.forEach(M => {
    const el = add('td-pin', `<span class="td-pa"><b>${NAME[M.who][0]}</b>${FACE[M.who]}</span>${msgRow(M, '<i></i>')}`);
    const pa = el.firstElementChild;
    cms.push({ el, D: M.at, pa, ini: pa.firstElementChild, face: pa.lastElementChild, mt: el.querySelector('.td-mt') });
  });
  const pieces = { k: boxes, x: extras, l: lines, h: heads, c: cms };
  ORDER.forEach((id, i) => { pieces[id[0]][+id.slice(1)].tAdd = .4 + i * .14; });
  extras.forEach(x => { Object.assign(x.el.style, { width: '128px', height: '128px', backgroundColor: x.D[0] }); });

  /* ---------- where each piece ends up, read off the laid-out board (offsets ignore transforms) ---------- */
  const off = (el, anc) => { let x = 0, y = 0, e = el; while (e && e !== anc) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; } return { x, y, w: el.offsetWidth, h: el.offsetHeight }; };
  function measure() {
    Object.assign(chat.style, { left: CX + 'px', top: Y0 + 'px', width: CW + 'px', height: SH + 'px' });
    const top = secs.map(() => Y0 + 52);   // each section's boxes stack down from under its header
    boxes.forEach((b, i) => {
      const bh = b.face.offsetHeight, p = off(b.face.querySelector('.td-p'), b.el);
      Object.assign(b, { x1: secs[b.s].x + 12, y1: top[b.s], h1: bh }); top[b.s] += bh + 12;
      Object.assign(lines[i], { x1: b.x1 + p.x, y1: b.y1 + p.y });
    });
    heads.forEach(h => { const o = off(secs[h.s].fn, st); Object.assign(h, { x1: o.x, y1: o.y }); });
    const rows = [...chat.querySelectorAll('.td-feed .td-msg')];
    cms.forEach((c, m) => { const o = off(rows[m], st), a = off(rows[m].firstElementChild, st); Object.assign(c, { x1: o.x, y1: o.y, w1: o.w, h1: o.h, ax: a.x - o.x, ay: a.y - o.y }); });
  }

  /* ---------- render(t): second t of the forward run ---------- */
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, k) => a + (b - a) * k;
  const P = (t, t0, d) => clamp((t - t0) / d);
  const io = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(2 - 2 * k, 3) / 2;
  const pop = a => a >= 1 ? 1 : lerp(.6, 1, 1 + 2.7 * Math.pow(a - 1, 3) + 1.7 * Math.pow(a - 1, 2));   // grows in, past its size and back
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, k) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], k))).join(',')})`; };
  const n2 = v => v.toFixed(2), n3 = v => v.toFixed(3);
  const sty = (el, p, v) => { const c = el._td || (el._td = {}); if (c[p] !== v) { c[p] = v; el.style[p] = v; } };
  // a piece turned and scaled about its middle
  const place = (el, x, y, w, h, r, s) => sty(el, 'transform', `translate(${n2(x + w / 2)}px,${n2(y + h / 2)}px) rotate(${n2(r)}deg) scale(${n3(s)}) translate(${n2(-w / 2)}px,${n2(-h / 2)}px)`);
  const T0 = 4.6;   // the mess is all there; the board starts to tidy itself

  function render(t) {
    sty(fig, 'backgroundColor', mix(GRAY, YELLOW, io(P(t, T0, .9))));
    secs.forEach((S, s) => { const k = P(t, T0 + .05 + s * .08, .55); sty(S.el, 'opacity', n3(clamp(k * 1.8))); sty(S.el, 'transform', `scale(${n3(lerp(.94, 1, io(k)))})`); });
    // the chat opens out of the top-right corner, as it opens out of its pill, once the pieces over it are on their way
    const kc = io(P(t, T0 + .55, .6)), cw = lerp(96, CW, kc), chh = lerp(40, SH, kc);
    sty(chat, 'opacity', n3(clamp(kc * 8))); sty(chat, 'left', n2(CX + CW - cw) + 'px'); sty(chat, 'width', n2(cw) + 'px'); sty(chat, 'height', n2(chh) + 'px');
    sty(chat, 'borderRadius', n2(lerp(20, 24, kc)) + 'px'); sty(ci, 'opacity', n3(clamp(kc * 2.2 - .25)));
    boxes.forEach((b, i) => {
      const a = P(t, b.tAdd, .4), e = io(P(t, T0 + .15 + i * .06, .9)), D = b.D;
      const w = lerp(140, BW, e), h = lerp(140, b.h1, e);
      sty(b.el, 'opacity', n3(clamp(a * 4))); sty(b.el, 'width', n2(w) + 'px'); sty(b.el, 'height', n2(h) + 'px');
      place(b.el, lerp(D[1], b.x1, e), lerp(D[2], b.y1, e), w, h, lerp(D[3], 0, e), pop(a));
      sty(b.el, 'borderRadius', n2(lerp(2, 24, e)) + 'px'); sty(b.el, 'backgroundColor', mix(D[0], '#FFFFFF', e));
      sty(b.el, 'boxShadow', `0 1px 2px rgba(20,20,18,${n3(lerp(.1, .04, e))}),0 6px 14px -6px rgba(20,20,18,${n3(lerp(.22, 0, e))}),0 0 0 1px rgba(20,20,18,${n3(lerp(0, .08, e))})`);
      sty(b.stk, 'opacity', n3(1 - clamp(e * 2.5))); sty(b.face, 'opacity', n3(clamp(e * 2 - 1)));
    });
    // the other notes about a box slide in under it, shrinking, and are gone by the time it settles
    extras.forEach((x, i) => {
      const b = boxes[x.b], a = P(t, x.tAdd, .4), e = io(P(t, T0 + .2 + i * .06, .85)), D = x.D;
      sty(x.el, 'opacity', n3(clamp(a * 4) * (1 - clamp((e - .55) / .45))));
      place(x.el, lerp(D[1], b.x1 + BW / 2 - 64, e), lerp(D[2], b.y1 + b.h1 / 2 - 64, e), 128, 128, lerp(D[3], 0, e), pop(a) * lerp(1, .4, e));
    });
    // loose lines and headings: the same text, set smaller and straight, at its line in a box or its section's name
    const text = (L, i, t0, c0, c1) => {
      const a = P(t, L.tAdd, .4), e = io(P(t, t0 + i * .06, .9)), D = L.D, k = lerp(D[2] / 15, 1, e) * pop(a);
      sty(L.el, 'opacity', n3(clamp(a * 4)));
      sty(L.el, 'transform', `translate(${n2(lerp(D[0], L.x1, e))}px,${n2(lerp(D[1], L.y1, e))}px) rotate(${n2(lerp(D[3], 0, e))}deg) scale(${n3(k)})`);
      if (c0 !== c1) sty(L.el, 'color', mix(c0, c1, e));
    };
    lines.forEach((L, i) => text(L, i, T0 + .25, '#1D1D1B', '#686865'));
    heads.forEach((L, i) => text(L, i * 2, T0 + .1, '#1A1A19', '#1A1A19'));
    // comment pins fly into the chat one after another; on the way each opens into its message, the blue ring going white,
    // the initial turning into the face and the text coming out of it (and on the way back they are pulled out again)
    cms.forEach((c, m) => {
      const a = P(t, c.tAdd, .4), e = io(P(t, T0 + .95 + m * .2, .9)), w = lerp(PIN, c.w1, e), h = lerp(PIN, c.h1, e), r = lerp(PIN / 2, 14, e);
      sty(c.el, 'opacity', n3(clamp(a * 4))); sty(c.el, 'width', n2(w) + 'px'); sty(c.el, 'height', n2(h) + 'px');
      place(c.el, lerp(c.D[0], c.x1, e), lerp(c.D[1], c.y1, e) - Math.sin(Math.PI * e) * 36, w, h, 0, pop(a));
      sty(c.el, 'borderRadius', `${n2(r)}px ${n2(r)}px ${n2(r)}px ${n2(lerp(4, 14, e))}px`);
      sty(c.el, 'boxShadow', `inset 0 0 0 2.5px ${mix(BLUE, '#FFFFFF', clamp(e * 1.6))},0 6px 16px -6px rgba(20,20,18,${n3(.35 * (1 - e))})`);
      const s = lerp(PIN - 10, 36, e);
      sty(c.pa, 'transform', `translate(${n2(lerp(5, c.ax, e))}px,${n2(lerp(5, c.ay, e))}px)`); sty(c.pa, 'width', n2(s) + 'px'); sty(c.pa, 'height', n2(s) + 'px');
      const kf = clamp((e - .42) / .16);   // the initial gives way to the face, quickly, so the disc never sits halfway between blue and yellow
      sty(c.pa, 'backgroundColor', mix(BLUE, YELLOW, kf)); sty(c.ini, 'opacity', n3(1 - kf)); sty(c.face, 'opacity', n3(kf));
      sty(c.mt, 'opacity', n3(clamp(e * 2.4 - .8)));
    });
  }

  /* ---------- run: forward, then back, only while in view ---------- */
  new ResizeObserver(() => { st.style.transform = `scale(${fig.clientWidth / W})`; }).observe(fig);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let ready = false, run = false, raf = 0, el = 0, last = 0;
  const tick = now => {
    raf = 0;
    if (!run) return;
    el += Math.min(.05, (now - last) / 1000); last = now;
    const u = el % (2 * T);
    render(u < T ? u : 2 * T - u);
    raf = requestAnimationFrame(tick);
  };
  const play = () => { if (ready && run && !still && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  new IntersectionObserver(es => { run = es[0].isIntersecting; play(); }).observe(fig);
  document.fonts.ready.then(() => {
    measure();
    render(still ? T : 0);
    st.classList.add('on');
    ready = true;
    play();
  });
})();
