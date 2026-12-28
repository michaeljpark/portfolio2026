/* Stakeholder map: a layered, partly interactive orbit diagram for the strategy view.
   StakeholderMap.mount(el, data, opts) -> { destroy(), replay() }
   Styles in css/stakeholder-map.css, drawn only with the page's --sx-* tokens. */
(function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg', TAU = Math.PI * 2, uid = 0;
  var LABELS = {
    all: 'All', influence: 'Influence', interest: 'Interest', needs: 'Needs', offers: 'Offers',
    layer: 'Layer', hintTap: 'Tap a stakeholder', links: 'Connected to', close: 'Clear selection',
    size: 'Dot size shows influence', value: 'Value', data: 'Data', money: 'Money', rule: 'Rules'
  };
  var KINDS = ['value', 'data', 'money', 'rule'];

  function h(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (tag === 'button') e.type = 'button';
    if (text != null) e.textContent = text;
    return e;
  }
  function s(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function words(t) {                /* breaks only between words, so e-Transfer stays whole */
    var e = h('span');
    String(t).split(' ').forEach(function (w, i) { if (i) e.appendChild(document.createTextNode(' ')); e.appendChild(h('span', 'sm-word', w)); });
    return e;
  }
  function add(p) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) p.appendChild(arguments[i]); return p; }
  function f1(n) { return Math.round(n * 10) / 10; }
  function short(a) { while (a > Math.PI) a -= TAU; while (a < -Math.PI) a += TAU; return a; }

  /* two balanced lines when a label is long and can be broken */
  function lines(label) {
    var w = String(label).split(' '), best = null;
    if (label.length <= 10 || w.length < 2) return [String(label)];
    for (var i = 1; i < w.length; i++) {
      var a = w.slice(0, i).join(' '), b = w.slice(i).join(' '), m = Math.max(a.length, b.length);
      if (!best || m < best.m) best = { m: m, l: [a, b] };
    }
    return best.l;
  }
  function orders(n) {              /* circular orders: the first item stays put */
    var out = [];
    (function go(cur, rest) {
      if (!rest.length) { out.push(cur); return; }
      rest.forEach(function (x, i) { go(cur.concat(x), rest.slice(0, i).concat(rest.slice(i + 1))); });
    })([0], Array.from({ length: n - 1 }, function (_, i) { return i + 1; }));
    return out.slice(0, 120);
  }

  /* a link follows the orbits: angle and radius move together, so it never crosses the centre */
  function spiral(a, b, t, d) {
    var r = a.r + (b.r - a.r) * t;
    if (Math.abs(a.r - b.r) < 1) r -= Math.sin(Math.PI * t) * Math.min(20, a.r * .16);
    var g = a.a + d * t;
    return [Math.cos(g) * r, Math.sin(g) * r];
  }

  /* ---------- placement: turn and reorder each ring until labels and links are clear ---------- */
  function solve(rings, nodes, links, g) {
    var pos = nodes.map(function () { return { a: 0, r: 0 }; });
    var state = rings.map(function (r, i) { return { off: i * .9, ord: r.map(function (_, k) { return k; }) }; });
    function put(i, off, ord) {
      ord.forEach(function (k, slot) {
        var p = pos[rings[i][k]];
        p.a = -Math.PI / 2 + off + slot * TAU / ord.length; p.r = g.radii[i];
      });
    }
    var n = nodes.length, B = new Float64Array((n * 2 + 1 + rings.length) * 4), fixed = 0;
    function box(i, x0, y0, x1, y1) { B[i] = x0; B[i + 1] = y0; B[i + 2] = x1; B[i + 3] = y1; }
    var c = g.rc + 5;
    box(0, -c, -c, c, c); fixed = 1;
    if (!g.compact) g.radii.forEach(function (r, i) { var w = g.names[i] / 2; box(fixed * 4, -w, -r - 9, w, -r + 9); fixed++; });

    function cost() {
      var m = fixed, i, j, q, total = 0;
      for (i = 0; i < n; i++) {
        var x = Math.cos(pos[i].a) * pos[i].r, y = Math.sin(pos[i].a) * pos[i].r;
        if (g.compact) {
          box(4 * m++, x - 22, y - 22, x + 22, y + 22);
          for (j = 0; j < i; j++) if (Math.hypot(x - Math.cos(pos[j].a) * pos[j].r, y - Math.sin(pos[j].a) * pos[j].r) < 33) total += 6000;
        }
        else {
          box(4 * m++, x - 13, y - 13, x + 13, y + 12);
          box(4 * m++, x - nodes[i].w / 2 - 8, y + 12, x + nodes[i].w / 2 + 8, y + 14 + nodes[i].h);
        }
      }
      for (i = fixed; i < m; i++) {
        q = i * 4;
        total += 60 * (Math.max(0, -g.hw - B[q]) + Math.max(0, B[q + 2] - g.hw) + Math.max(0, -g.up - B[q + 1]) + Math.max(0, B[q + 3] - g.down));
        for (j = 0; j < i; j++) {
          if (!g.compact && j >= fixed && ((i - fixed) >> 1) === ((j - fixed) >> 1)) continue;
          var p = j * 4;
          var ox = Math.min(B[q + 2], B[p + 2]) - Math.max(B[q], B[p]); if (ox <= 0) continue;
          var oy = Math.min(B[q + 3], B[p + 3]) - Math.max(B[q + 1], B[p + 1]); if (oy <= 0) continue;
          total += 80 + ox * oy * 4;
        }
      }
      for (i = 0; i < links.length; i++) {
        var a = pos[links[i].f], b = pos[links[i].t]; if (!a || !b) continue;
        var d = short(b.a - a.a);
        total += Math.abs(d) * (a.r + b.r) * .12;
        for (var t = 1; t < 8; t++) {
          var pt = spiral(a, b, t / 8, d);
          for (j = 0; j < m; j++) {
            var o = j < fixed ? -1 : g.compact ? j - fixed : (j - fixed) >> 1;
            if (o === links[i].f || o === links[i].t) continue;
            p = j * 4;
            if (pt[0] > B[p] && pt[0] < B[p + 2] && pt[1] > B[p + 1] && pt[1] < B[p + 3]) total += 14;
          }
        }
      }
      return total;
    }
    state.forEach(function (st, i) { put(i, st.off, st.ord); });
    var best = cost();
    for (var pass = 0; pass < 4; pass++) {
      var before = best;
      rings.forEach(function (ring, i) {
        var steps = Math.max(12, Math.round(72 / ring.length)), span = TAU / ring.length, win = state[i];
        orders(ring.length).forEach(function (ord) {
          for (var k = 0; k < steps; k++) {
            put(i, k / steps * span, ord);
            var v = cost();
            if (v < best - .01) { best = v; win = { off: k / steps * span, ord: ord }; }
          }
        });
        state[i] = win; put(i, win.off, win.ord);
      });
      if (before - best < 1) break;
    }
    /* small rings: slide neighbours apart along their orbits until each has its own 44px */
    for (var it = 0; g.compact && it < 120; it++) for (var u = 1; u < n; u++) for (var v2 = 0; v2 < u; v2++) {
      var P = pos[u], Q = pos[v2], far = Math.hypot(Math.cos(P.a) * P.r - Math.cos(Q.a) * Q.r, Math.sin(P.a) * P.r - Math.sin(Q.a) * Q.r);
      if (far >= 45) continue;
      var push = (45 - far) * .12 * (short(P.a - Q.a) < 0 ? -1 : 1);
      P.a += push / P.r; Q.a -= push / Q.r;
    }
    return pos;
  }

  function mount(el, data, opts) {
    opts = opts || {};
    var L = Object.assign({}, LABELS, opts.labels), id = 'sm' + (++uid);
    var layers = data.layers || [], nodes = [], byId = {}, rings = [];
    layers.forEach(function (ly, i) {
      rings.push((ly.nodes || []).map(function (n) {
        var ln = lines(n.label), k = nodes.length;
        nodes.push({ d: n, layer: i, i: k, lines: ln, links: [], h: ln.length * 16,
          w: Math.max.apply(null, ln.map(function (t) { return t.length; })) * 7 });
        byId[n.id] = k;
        return k;
      }));
    });
    var links = (data.links || []).filter(function (l) { return l.from in byId && l.to in byId; }).map(function (l, i) {
      var o = { f: byId[l.from], t: byId[l.to], label: l.label, kind: KINDS.indexOf(l.kind) < 0 ? 'value' : l.kind, i: i };
      nodes[o.f].links.push(o); nodes[o.t].links.push(o);
      return o;
    });

    /* ---------- structure ---------- */
    var root = h('div', 'sm-root sm-wait' + (opts.frame === false ? ' sm-bare' : ''));
    var bar = h('div', 'sm-bar'), chips = h('div', 'sm-chips'), hint = h('p', 'sm-hint', L.hintTap);
    chips.setAttribute('role', 'group'); chips.setAttribute('aria-label', L.layer);
    var chipEls = [{ name: L.all }].concat(layers).map(function (ly, i) {
      var b = h('button', 'sm-chip', ly.name);
      if (ly.hint) b.title = ly.hint;
      b.addEventListener('click', function () { pinned = hover = -1; layer = layer === i - 1 ? -1 : i - 1; paint(); });
      chips.appendChild(b);
      return b;
    });
    var body = h('div', 'sm-body'), stage = h('div', 'sm-stage'), card = h('div', 'sm-card'), inner = h('div', 'sm-inner');
    stage.setAttribute('role', 'group');
    stage.setAttribute('aria-label', (data.center ? data.center.label + ': ' : '') + L.hintTap);
    var svg = s('svg', { 'class': 'sm-svg', 'aria-hidden': 'true', focusable: 'false' }, stage);
    var centre = h('div', 'sm-centre');
    if (data.center) {
      add(centre, h('span', 'sm-centre-l', data.center.label));
      if (data.center.sub) add(centre, h('span', 'sm-centre-s', data.center.sub));
    }
    stage.appendChild(centre);
    var ringNames = layers.map(function (ly) { var e = add(h('span', 'sm-ring-name'), h('span', '', ly.name)); e.setAttribute('aria-hidden', 'true'); stage.appendChild(e); return e; });
    var tags = h('div', 'sm-tags'); tags.setAttribute('aria-hidden', 'true');
    nodes.forEach(function (n) {
      var b = n.el = h('button', 'sm-node sm-inf' + (n.d.influence || 2)), w = h('span', 'sm-pop');
      b.setAttribute('aria-label', n.d.label + ', ' + layers[n.layer].name);
      b.tabIndex = n.i ? -1 : 0;
      add(w, add(h('span', 'sm-dot'), h('span', 'sm-num', n.i + 1)));
      var lab = h('span', 'sm-label');
      n.lines.forEach(function (t) { lab.appendChild(h('span', 'sm-line', t)); });
      add(b, add(w, lab));
      stage.appendChild(b);
      b.addEventListener('pointerdown', function () { pointer = true; });
      b.addEventListener('pointerup', function () { setTimeout(function () { pointer = false; }, 0); });
      b.addEventListener('pointercancel', function () { pointer = false; });
      b.addEventListener('click', function () { select(pinned === n.i ? -1 : n.i); });
      b.addEventListener('focus', function () { if (!pointer && !quiet && b.matches(':focus-visible')) select(n.i); });
      b.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse' && pinned < 0) { hover = n.i; paint(); } });
      b.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse' && hover === n.i) { hover = -1; paint(); } });
    });
    stage.appendChild(tags);
    card.setAttribute('aria-live', 'polite');
    add(el, add(root, add(bar, chips, hint), add(body, stage, add(card, inner))));

    var layer = -1, pinned = -1, hover = -1, pointer = false, quiet = false, shown = null;
    var mode = '', width = 0, pos = [], G = null, ringEls = [], played = false, visible = false, timer = 0, dead = false, cardW = 0;

    function select(i) {
      pinned = i; hover = -1;
      if (i >= 0) {
        if (layer >= 0 && nodes[i].layer !== layer) layer = -1;
        nodes.forEach(function (n) { n.el.tabIndex = n.i === i ? 0 : -1; });
      }
      paint();
    }
    function go(i) { select(i); quiet = true; nodes[i].el.focus({ preventScroll: true }); quiet = false; }

    /* ---------- card ---------- */
    function sample(kind, dir) {
      var v = s('svg', { 'class': 'sm-sample', viewBox: '0 0 26 10', 'aria-hidden': 'true' });
      s('path', { 'class': 'sm-k-' + kind, d: 'M1 5H25' }, v);
      if (dir) s('path', { d: dir > 0 ? 'M21 1.5 25 5 21 8.5' : 'M5 1.5 1 5 5 8.5' }, v);
      return v;
    }
    function glyph(i) {
      var v = s('svg', { 'class': 'sm-glyph', viewBox: '0 0 32 32', 'aria-hidden': 'true' }), n = layers.length;
      for (var k = 0; k < n; k++) s('circle', { cx: 16, cy: 16, r: f1(4 + k * 11 / Math.max(1, n - 1)), 'class': k === i ? 'sm-on' : '' }, v);
      return v;
    }
    function meter(name, v) {
      var m = h('div', 'sm-meter'), b = h('span', 'sm-steps');
      b.setAttribute('role', 'img'); b.setAttribute('aria-label', v + ' / 3');
      for (var i = 1; i <= 3; i++) b.appendChild(h('i', i <= v ? 'sm-on' : ''));
      return add(m, h('span', 'sm-k', name), b);
    }
    function idle() {
      var f = h('div', 'sm-idle'), compact = mode === 'compact';
      layers.forEach(function (ly, i) {
        var g = h('div', 'sm-group' + (layer >= 0 && layer !== i ? ' sm-dim' : ''));
        add(g, add(h('div', 'sm-row'), glyph(i), add(h('div', 'sm-row-t'), h('span', 'sm-row-n', ly.name), ly.hint && h('span', 'sm-row-h', ly.hint))));
        if (compact) {
          var list = h('div', 'sm-legend');
          rings[i].forEach(function (k) {
            var b = h('button', 'sm-item');
            add(b, h('span', 'sm-badge', k + 1), words(nodes[k].d.label));
            b.addEventListener('click', function () { go(k); });
            list.appendChild(b);
          });
          g.appendChild(list);
        }
        else add(g, h('p', 'sm-names', rings[i].map(function (k) { return nodes[k].d.label; }).join(', ')));
        f.appendChild(g);
      });
      var key = h('div', 'sm-key');
      if (!compact) add(key, add(h('span', 'sm-key-i'), add(h('span', 'sm-sizes'), h('i'), h('i'), h('i')), h('span', '', L.size)));
      KINDS.filter(function (k) { return links.some(function (l) { return l.kind === k; }); }).forEach(function (k) {
        add(key, add(h('span', 'sm-key-i'), sample(k, 1), h('span', '', L[k])));
      });
      return add(f, key);
    }
    function detail(i, ghost) {
      var n = nodes[i], d = n.d, f = h('div', 'sm-detail'), top = h('div', 'sm-a'), end = h('div', 'sm-b');
      var x = h('button', 'sm-x'); x.setAttribute('aria-label', L.close);
      s('path', { d: 'M2 2 12 12M12 2 2 12' }, x.appendChild(s('svg', { viewBox: '0 0 14 14', 'aria-hidden': 'true' })));
      x.addEventListener('click', function () { var k = pinned; select(-1); if (k >= 0) { quiet = true; nodes[k].el.focus({ preventScroll: true }); quiet = false; } });
      add(f, x, top, end);
      add(top, add(h('div', 'sm-over'), mode === 'compact' && h('span', 'sm-badge sm-sel', i + 1), h('span', '', layers[n.layer].name)), h('div', 'sm-title', d.label));
      if (d.role) add(top, h('p', 'sm-role', d.role));
      if (d.influence || d.interest) add(top, add(h('div', 'sm-meters'), d.influence && meter(L.influence, d.influence), d.interest && meter(L.interest, d.interest)));
      [['needs', d.needs], ['offers', d.offers]].forEach(function (p) {
        if (p[1]) add(top, add(h('div', 'sm-pair'), h('span', 'sm-k', L[p[0]]), h('p', 'sm-v', p[1])));
      });
      if (d.stat) {
        var t = h('p', 'sm-stat-l', d.stat.l);
        if (d.stat.ref != null) {
          var a = h('a', 'sm-ref', d.stat.ref); a.href = '#sx-ref-' + d.stat.ref; a.setAttribute('aria-label', 'Reference ' + d.stat.ref);
          t.appendChild(add(h('sup', 'sm-sup'), a));
        }
        add(end, add(h('div', 'sm-stat'), h('span', 'sm-stat-v', d.stat.v), t));
      }
      if (n.links.length) {
        var c = add(h('div', 'sm-conns'), h('span', 'sm-k', L.links));
        n.links.forEach(function (l) {
          var out = l.f === i, o = nodes[out ? l.t : l.f], b = h('button', 'sm-conn');
          add(b, sample(l.kind, out ? 1 : -1), add(h('span', 'sm-conn-t'), h('span', 'sm-conn-n', o.d.label), l.label && h('span', 'sm-conn-l', l.label)));
          if (!ghost) b.addEventListener('click', function () { go(o.i); });
          c.appendChild(b);
        });
        end.appendChild(c);
      }
      return f;
    }
    /* reserve the tallest state, so choosing another node never moves the page */
    function reserve() {
      var w = inner.clientWidth; if (!w) return;
      cardW = w;
      var g = h('div', 'sm-inner sm-ghost'), max = 0; g.style.width = w + 'px'; g.setAttribute('aria-hidden', 'true');
      card.appendChild(g);
      /* on a phone the idle legend is far taller than any one stakeholder, so only the stakeholder states share a height there */
      nodes.map(function (n) { return n.i; }).concat(mode === 'compact' ? [] : [-1]).forEach(function (i) {
        g.textContent = ''; g.appendChild(i < 0 ? idle() : detail(i, true));
        max = Math.max(max, g.offsetHeight);
      });
      card.removeChild(g);
      inner.style.minHeight = Math.ceil(max) + 'px';
    }

    /* ---------- state -> classes ---------- */
    function paint() {
      var cur = pinned >= 0 ? pinned : hover, lit = {};
      root.classList.toggle('sm-has', cur >= 0);
      if (cur >= 0) { lit[cur] = 1; nodes[cur].links.forEach(function (l) { lit[l.f] = lit[l.t] = 1; }); }
      nodes.forEach(function (n) {
        var on = cur >= 0 ? lit[n.i] : layer < 0 || n.layer === layer;
        n.el.classList.toggle('sm-dim', !on);
        n.el.classList.toggle('sm-sel', n.i === cur);
        n.el.setAttribute('aria-pressed', String(n.i === pinned));
      });
      links.forEach(function (l) {
        if (!l.g) return;
        var own = cur >= 0 && (l.f === cur || l.t === cur), inL = layer >= 0 && (nodes[l.f].layer === layer || nodes[l.t].layer === layer);
        l.g.setAttribute('class', 'sm-link' + (own ? ' sm-lit' : cur >= 0 || (layer >= 0 && !inL) ? ' sm-dim' : ''));
      });
      var hot = cur >= 0 ? nodes[cur].layer : layer;
      ringEls.forEach(function (r, i) { r.setAttribute('class', 'sm-ring' + (hot === i ? ' sm-on' : layer >= 0 && cur < 0 ? ' sm-dim' : '')); });
      ringNames.forEach(function (r, i) { r.classList.toggle('sm-on', hot === i); r.classList.toggle('sm-dim', layer >= 0 && cur < 0 && hot !== i); });
      chipEls.forEach(function (c, i) { c.setAttribute('aria-pressed', String(layer === i - 1)); });
      hint.textContent = layer >= 0 ? layers[layer].hint || '' : L.hintTap;
      var key = mode + '|' + cur + '|' + (cur < 0 ? layer : '');
      if (key !== shown) { shown = key; inner.textContent = ''; inner.appendChild(cur >= 0 ? detail(cur) : idle()); }
      label(cur);
    }

    /* names of the flows, next to the lines of the current node */
    function label(cur) {
      tags.textContent = '';
      if (cur < 0 || !G || G.compact) return;
      var taken = [[-G.rc, -G.rc, G.rc, G.rc]], near = {};
      near[cur] = 1; nodes[cur].links.forEach(function (l) { near[l.f] = near[l.t] = 1; });
      nodes.forEach(function (n) {
        var x = Math.cos(pos[n.i].a) * pos[n.i].r, y = Math.sin(pos[n.i].a) * pos[n.i].r, w = n.w / 2 + 7;
        taken.push([x - 12, y - 12, x + 12, y + 12, near[n.i] ? 1 : .15], [x - w, y + 10, x + w, y + 18 + n.h, near[n.i] ? 1 : .15]);
      });
      G.radii.forEach(function (r, i) { var w = G.names[i] / 2; taken.push([-w, -r - 9, w, -r + 9, i === nodes[cur].layer ? 1 : .4]); });
      nodes[cur].links.forEach(function (l) {
        if (!l.label) return;
        var e = h('span', 'sm-tag', l.label); tags.appendChild(e);
        var w = e.offsetWidth / 2 + 3, hh = e.offsetHeight / 2 + 2, best = null, a = pos[l.f], b = pos[l.t], d = short(b.a - a.a);
        for (var t = .2; t < .81; t += .05) {
          var c = spiral(a, b, t, d);
          for (var dy = -2; dy <= 2; dy++) for (var dx = -1; dx <= 1; dx++) {
            var x = c[0] + dx * w * .8, y = c[1] + dy * 11, v = Math.abs(t - .5) * 60 + Math.abs(dy) * 45 + Math.abs(dx) * 60;
            v += 200 * (Math.max(0, x + w - G.hw) + Math.max(0, -G.hw - x + w) + Math.max(0, y + hh - G.down) + Math.max(0, -G.up - y + hh));
            taken.forEach(function (k) {
              var ox = Math.min(x + w, k[2]) - Math.max(x - w, k[0]), oy = Math.min(y + hh, k[3]) - Math.max(y - hh, k[1]);
              if (ox > 0 && oy > 0) v += (80 + ox * oy * 3) * (k[4] || 1);
            });
            if (!best || v < best.v) best = { v: v, x: x, y: y };
          }
        }
        taken.push([best.x - w, best.y - hh, best.x + w, best.y + hh, 2]);
        place(e, best.x, best.y);
      });
    }
    function place(e, x, y) { e.style.left = f1((x + G.cx) / G.w * 100) + '%'; e.style.top = f1((y + G.cy) / G.h * 100) + '%'; }

    /* ---------- drawing ---------- */
    function draw() {
      var w = stage.clientWidth; if (!w) return;
      var compact = mode === 'compact', n = layers.length, rc = compact ? 31 : 43, hh = compact ? w : w + 6;
      var r1 = rc + (compact ? 25 : 50), rn = w / 2 - (compact ? 17 : 32), radii = [];
      for (var i = 0; i < n; i++) radii.push(n < 2 ? (r1 + rn) / 2 : r1 + (rn - r1) * i / (n - 1));
      G = { w: w, h: hh, cx: w / 2, cy: compact ? w / 2 : w / 2 - 8, rc: rc, radii: radii, compact: compact, hw: w / 2 + (compact ? 6 : 0),
        names: layers.map(function (l) { return l.name.length * 6.4 + 14; }) };
      G.up = G.cy + (compact ? 6 : 0); G.down = hh - G.cy + (compact ? 6 : 0);
      pos = solve(rings, nodes, links, G);

      stage.style.aspectRatio = w + ' / ' + hh;
      svg.setAttribute('viewBox', [-G.cx, -G.cy, w, hh].map(f1).join(' '));
      svg.textContent = '';
      ringEls = radii.map(function (r, i) {
        var c = s('circle', { r: f1(r), pathLength: 1, transform: 'rotate(-90)' }, svg);
        c.style.animationDelay = i * 140 + 'ms';
        return c;
      });
      var defs = s('defs', {}, svg);
      links.forEach(function (l, i) {
        var a = pos[l.f], b = pos[l.t], d = short(b.a - a.a), pts = [], k;
        for (k = 0; k <= 60; k++) pts.push(spiral(a, b, k / 60, d));
        var A = pts[0], Z = pts[60], ga = gap(nodes[l.f]), gb = gap(nodes[l.t]) + 2;
        pts = pts.filter(function (p) { return Math.hypot(p[0] - A[0], p[1] - A[1]) > ga && Math.hypot(p[0] - Z[0], p[1] - Z[1]) > gb; });
        if (!compact) {              /* start and stop at the name, not behind it */
          var half = pts.length / 2, from = 0, to = pts.length;
          pts.forEach(function (p, j) {
            if (j < half && under(p, nodes[l.f], A)) from = j + 1;
            else if (j >= half && to === pts.length && under(p, nodes[l.t], Z)) to = j;
          });
          if (to - from > 3) pts = pts.slice(from, to);
        }
        l.g = s('g', {}, svg);
        if (pts.length < 2) return;
        var D = 'M' + pts.map(function (p) { return f1(p[0]) + ' ' + f1(p[1]); }).join('L');
        var e = pts[pts.length - 1], q = pts[Math.max(0, pts.length - 4)], an = Math.atan2(e[1] - q[1], e[0] - q[0]);
        var wing = function (z) { return f1(e[0] - 6 * Math.cos(an + z)) + ' ' + f1(e[1] - 6 * Math.sin(an + z)); };
        if (!played) {
          var m = s('mask', { id: id + 'm' + i, maskUnits: 'userSpaceOnUse', x: -G.cx, y: -G.cy, width: w, height: hh }, defs);
          s('path', { 'class': 'sm-reveal', d: D, pathLength: 1 }, m).style.animationDelay = 1250 + i * 60 + 'ms';
          l.g.setAttribute('mask', 'url(#' + id + 'm' + i + ')');
        }
        s('path', { 'class': 'sm-k-' + l.kind, d: D }, l.g);
        s('path', { d: 'M' + wing(.5) + 'L' + f1(e[0]) + ' ' + f1(e[1]) + 'L' + wing(-.5) }, l.g);
      });
      centre.style.width = centre.style.height = rc * 2 + 'px'; place(centre, 0, 0);
      ringNames.forEach(function (e, i) { place(e, 0, -radii[i]); e.style.animationDelay = 300 + i * 140 + 'ms'; });
      nodes.forEach(function (n, i) { place(n.el, Math.cos(pos[i].a) * pos[i].r, Math.sin(pos[i].a) * pos[i].r); n.el.firstChild.style.animationDelay = 620 + i * 45 + 'ms'; });
      function under(p, n, c) { return Math.abs(p[0] - c[0]) < n.w / 2 + 6 && p[1] > c[1] + 9 && p[1] < c[1] + 17 + n.h; }
      function gap(n) { return compact ? 17 : 8 + (n.d.influence || 2) * 2; }
    }
    function fit() {
      if (dead) return;
      var w = root.clientWidth; if (!w) return;
      var m = w >= 820 ? 'side' : w >= 580 ? 'stack' : 'compact', changed = m !== mode;
      if (changed) { mode = m; ['side', 'stack', 'compact'].forEach(function (k) { root.classList.toggle('sm-' + k, k === m); }); }
      var sw = stage.clientWidth;
      if (changed || Math.abs(sw - width) > 12) { width = sw; draw(); shown = null; paint(); }
      if (changed || inner.clientWidth !== cardW) reserve();
    }

    /* ---------- intro ---------- */
    var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    function finish() {
      played = true;
      links.forEach(function (l) { if (l.g) l.g.removeAttribute('mask'); });
      var d = svg.querySelector('defs'); if (d) d.textContent = '';
      root.classList.remove('sm-wait', 'sm-play');
    }
    function play() {
      visible = true; fit();
      if (still) { finish(); return; }
      root.classList.remove('sm-wait'); root.classList.add('sm-play');
      clearTimeout(timer); timer = setTimeout(finish, 2000 + links.length * 60);
    }
    function replay() {
      if (dead) return;
      clearTimeout(timer); pinned = hover = layer = -1; played = false; visible = false;
      root.classList.remove('sm-play'); root.classList.add('sm-wait');
      if (G) { draw(); paint(); }
      void root.offsetWidth;
      watch();
    }
    var io = null;
    function watch() {
      if (io) io.disconnect();
      if (!window.IntersectionObserver) { play(); return; }
      io = new IntersectionObserver(function (es) {
        if (!visible && es.some(function (e) { return e.isIntersecting && e.boundingClientRect.width > 0; })) { io.disconnect(); play(); }
      }, { threshold: .3 });
      io.observe(stage);
    }

    /* ---------- keys ---------- */
    function key(e) {
      if (e.key === 'Escape' && (pinned >= 0 || layer >= 0)) {
        var back = card.contains(document.activeElement) ? pinned : -1;
        if (pinned < 0) layer = -1;
        select(-1); e.stopPropagation();
        if (back >= 0) { quiet = true; nodes[back].el.focus({ preventScroll: true }); quiet = false; }
        return;
      }
      var at = nodes.findIndex(function (n) { return n.el === document.activeElement; });
      if (at < 0 || !/^Arrow/.test(e.key) || e.altKey || e.ctrlKey || e.metaKey) return;
      var n = nodes[at], dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1, next;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {          /* round the ring */
        var o = rings[n.layer].slice().sort(function (a, b) { return norm(pos[a].a) - norm(pos[b].a); });
        next = o[(o.indexOf(at) + dir + o.length) % o.length];
      } else {                                                          /* up: outward, down: inward */
        var ly = n.layer - dir;
        while (rings[ly] && !rings[ly].length) ly -= dir;
        if (rings[ly]) next = rings[ly].slice().sort(function (a, b) { return Math.abs(short(pos[a].a - pos[at].a)) - Math.abs(short(pos[b].a - pos[at].a)); })[0];
      }
      e.preventDefault();
      if (next != null) { select(next); quiet = true; nodes[next].el.focus(); quiet = false; }
    }
    function norm(a) { return ((a % TAU) + TAU) % TAU; }
    root.addEventListener('keydown', key);

    var ro = window.ResizeObserver ? new ResizeObserver(function () { requestAnimationFrame(fit); }) : null;
    if (ro) ro.observe(root); else window.addEventListener('resize', fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (!dead && mode) reserve(); });
    paint(); fit(); watch();

    return {
      replay: replay,
      destroy: function () {
        dead = true; clearTimeout(timer);
        if (io) io.disconnect();
        if (ro) ro.disconnect(); else window.removeEventListener('resize', fit);
        root.remove();
      }
    };
  }

  window.StakeholderMap = { mount: mount };
})();
