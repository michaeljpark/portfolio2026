/* ==========================================================================
   Strategy view (shared by the case studies)

   Each case study can be read three ways. The product view is the page as
   it was written. The strategy view re-reads the same project as a pitch:
   signal, weak signal, design trend, stakeholders, solution. The management
   view (js/management.js) re-reads it as a delivery record.

   - The pill at the foot of the page switches between them.
   - The strategy and management views always show in the opposite theme to
     the product view. Entering them flips the page's own theme switch, so
     the header and every token follow, and the remembered product theme is
     put back.
   - Content comes from window.SX_DATA (js/strategy/<case>.js) and
     window.MX_DATA (js/management/<case>.js).
   - page.html#strategy and page.html#management open a view directly.
   ========================================================================== */
(function () {
  'use strict';
  var root = document.documentElement;
  var CASE = root.getAttribute('data-case');
  var D = window.SX_DATA;
  if (!CASE || !D) return;

  var REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var KEYS = { clink: 'clink-theme', ongen: 'ongen-theme', microbank: 'microbank-theme', tokentrust: 'tokentrust-theme' };
  var KEY = KEYS[CASE];

  /* The view borrows each page's own layout classes, so it sits on the same grid and type scale. */
  var CS = CASE === 'ongen'
    ? { photo: 'cs-photo', wrap: 'cs-wrap', sec: 'cs-sec', head: 'cs-head', h1: 'cs-h1', h2: 'cs-h2', lede: 'cs-lede', block: 'cs-block', sub: 'cs-sub', meta: 'cs-meta', hero: '', now: 'cs-now' }
    : { photo: 'glance-shot', wrap: 'wrap', sec: 'sec', head: 'sec-head', h1: 'h1', h2: 'h2', lede: 'lede', block: 'block', sub: 'subhead', meta: 'meta', hero: 'hero', now: 'chapter-now' };

  var CHAPTERS = [
    { id: 'sx-signal', key: 'signal', n: '01', name: 'Signal' },
    { id: 'sx-weak', key: 'weak', n: '02', name: 'Weak signal' },
    { id: 'sx-trend', key: 'trend', n: '03', name: 'Design trend' },
    { id: 'sx-stake', key: 'stake', n: '04', name: 'Stakeholders' },
    { id: 'sx-solution', key: 'solution', n: '05', name: 'Solution' }
  ];

  /* ---------- small helpers ---------- */
  function refs(s) {            /* "text[[2]]" becomes a superscript link to source 2 */
    return String(s == null ? '' : s).replace(/\[\[(\d+)\]\]/g, function (_, n) {
      return '<sup class="sx-r"><a href="#sx-ref-' + n + '" aria-label="Source ' + n + '">' + n + '</a></sup>';
    });
  }
  function srcLine(list) {
    if (!list || !list.length) return '';
    return '<p class="sx-src">' + list.map(function (n) {
      var r = D.refs[n - 1];
      return '<a href="#sx-ref-' + n + '">' + (r ? r.short : 'Source') + '<sup>' + n + '</sup></a>';
    }).join(' · ') + '</p>';
  }
  function num(v, unit) {
    return '<div class="sx-num">' + v + (unit ? '<small>' + unit + '</small>' : '') + '</div>';
  }
  function viz(v) {
    if (!v || !v.rows) return '';
    var max = v.max || Math.max.apply(null, v.rows.map(function (r) { return r.v; }));
    return '<div class="sx-viz" role="img" aria-label="' + v.rows.map(function (r) { return r.l + ' ' + r.v + (v.unit || ''); }).join(', ') + '">' +
      v.rows.map(function (r) {
        return '<div class="sx-bar' + (r.hot ? ' sx-hot' : '') + '" style="--p:' + Math.max(.02, r.v / max).toFixed(3) + '"><span>' + r.l + '</span><i></i><b>' + r.v + (v.unit || '') + '</b></div>';
      }).join('') + '</div>';
  }
  function head(c, s) {
    return '<div class="' + CS.head + ' sx-rv">' +
      '<h2 class="' + CS.h2 + '" id="' + c.id + '-t"><span class="sx-k">' + c.n + ' · ' + c.name + '</span>' + s.title + '</h2>' +
      lede(s) + photo(s.photo) + '</div>';
  }
  /* A chapter's insight is one quoted line above its lede: what the information that follows means. */
  function lede(s) {
    if (!s.insight) return '<p class="' + CS.lede + '">' + refs(s.lede) + '</p>';
    return '<div class="' + CS.lede + ' sx-lede"><p class="sx-ins">\u201C' + s.insight + '\u201D</p><p>' + refs(s.lede) + '</p></div>';
  }
  /* a chapter can open on one of the project's own photographs, set the way the page sets them */
  function photo(p) {
    if (!p) return '';
    return '<figure class="' + CS.photo + ' sx-photo" style="--sx-ar:' + p.w + '/' + p.h + (p.pos ? ';--sx-pos:' + p.pos : '') + '">' +
      '<img src="' + p.src + '" width="' + p.w + '" height="' + p.h + '" loading="lazy" decoding="async" alt="' + p.alt + '">' +
      (p.caption ? '<figcaption>' + p.caption + '</figcaption>' : '') + '</figure>';
  }
  function block(title, note, inner) {
    return '<div class="' + CS.block + ' sx-rv"><div class="' + CS.sub + '"><h3>' + title + '</h3><p>' + note + '</p></div>' + inner + '</div>';
  }
  function section(c, inner) {
    return '<section class="' + CS.sec + ' sx-sec" id="' + c.id + '" data-sx="' + c.name + '" aria-labelledby="' + c.id + '-t"><div class="' + CS.wrap + '">' + inner + '</div></section>';
  }
  var ARROW = '<svg class="sx-arrow" viewBox="0 0 40 12" aria-hidden="true"><path d="M1 6h36"/><path d="M32 1.5 37.5 6 32 10.5"/></svg>';

  /* ---------- the five chapters ---------- */
  /* The first screen states the pitch as a correction: the reading it sets aside (x), then the one it stands on (o). */
  function slogan(h) {
    if (!h.o) return '<h1 class="' + CS.h1 + ' sx-h1">' + h.title + '</h1>';
    return '<div class="sx-xo">' +
      '<p class="sx-x"><span class="sx-mk" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M1.5 1.5l9 9M10.5 1.5l-9 9"/></svg></span><span><span class="sx-vh">Not this: </span>' + h.x + '</span></p>' +
      '<h1 class="' + CS.h1 + ' sx-h1 sx-o"><span class="sx-mk" aria-hidden="true"><i></i></span><span><span class="sx-vh">This: </span>' + h.o + '</span></h1>' +
      '</div>';
  }

  function hero() {
    var h = D.hero;
    return '<section class="sx-hero ' + CS.hero + '" id="sx-top"><div class="' + CS.wrap + '">' +
      '<p class="' + CS.meta + '">' + h.meta.map(function (m) { return '<span>' + m + '</span>'; }).join('<i>/</i>') + '</p>' +
      slogan(h) +
      '<p class="' + CS.lede + ' sx-hero-lede">' + h.lede + '</p>' +
      '<ol class="sx-chain sx-rv" style="--sx-chain-n:' + CHAPTERS.length + '">' + CHAPTERS.map(function (c, i) {
        return '<li style="--i:' + i + '"><button type="button" data-sx-go="' + c.id + '"><span class="sx-cn">' + c.n + '</span><span class="sx-ct">' + c.name + '</span><span class="sx-cd">' + h.chain[i] + '</span></button></li>';
      }).join('') + '</ol>' +
      '</div></section>';
  }

  function signal(c) {
    var s = D.signal;
    return section(c, head(c, s) + block('Signals', s.note || 'What is already measured',
      '<div class="sx-cards">' + s.cards.map(function (k) {
        return '<article class="sx-card">' + num(k.v, k.unit) +
          '<p class="sx-lbl">' + refs(k.label) + '</p>' + viz(k.viz) +
          '<p class="sx-so">' + refs(k.so) + '</p>' + srcLine(k.src) + '</article>';
      }).join('') + '</div>'));
  }

  function weak(c) {
    var s = D.weak, o = s.opportunity;
    return section(c, head(c, s) +
      block('Weak signals', s.note || 'Early evidence',
        '<ul class="sx-weak">' + s.items.map(function (k) {
          return '<li><span class="sx-tag' + (k.own ? ' sx-own' : '') + '"><i></i>' + k.tag + '</span><div><h4>' + k.title + '</h4><p>' + refs(k.body) + '</p>' + viz(k.viz) +
            (k.own ? '<p class="sx-src">' + k.own + '</p>' : srcLine(k.src)) + '</div></li>';
        }).join('') + '</ul>') +
      block('Opportunity', 'What the signals add up to',
        '<div class="sx-opp"><p class="sx-brief">' + o.statement + '</p>' +
        '<div class="sx-must">' + o.must.map(function (m) { return '<div><b>' + m[0] + '</b><span>' + m[1] + '</span></div>'; }).join('') + '</div></div>'));
  }

  function trend(c) {
    var s = D.trend;
    function mark(m) { return '<i class="sx-m sx-m' + m + '" role="img" aria-label="' + ['No', 'Partly', 'Yes'][m] + '"></i>'; }
    return section(c, head(c, s) +
      block('Comparable cases', 'What each proves, and where it stops',
        '<div class="sx-cases">' + s.cases.map(function (k) {
          return '<article class="sx-case"><h4>' + k.name + '</h4><p class="sx-ex">' + k.examples + '</p>' +
            '<dl><div><dt>Proves</dt><dd>' + refs(k.proves) + '</dd></div><div><dt>Leaves open</dt><dd>' + refs(k.gap) + '</dd></div></dl></article>';
        }).join('') + '</div>') +
      block('The gap', s.matrixNote || 'My reading of each category',
        '<div class="sx-mx" role="table" aria-label="What each category covers" style="--cols:' + s.criteria.length + '">' +
        '<div class="sx-mx-r sx-hd" role="row"><span role="columnheader"></span>' + s.criteria.map(function (x) { return '<span role="columnheader">' + x + '</span>'; }).join('') + '</div>' +
        s.cases.map(function (k) {
          return '<div class="sx-mx-r" role="row"><b role="rowheader">' + k.name + '</b>' + k.marks.map(function (m) { return '<span role="cell">' + mark(m) + '</span>'; }).join('') + '</div>';
        }).join('') +
        '<div class="sx-mx-r sx-ours" role="row"><b role="rowheader">' + s.ours.name + '</b>' + s.ours.marks.map(function (m) { return '<span role="cell">' + mark(m) + '</span>'; }).join('') + '</div>' +
        '</div><p class="sx-legend"><span><i class="sx-m sx-m2"></i>Yes</span><span><i class="sx-m sx-m1"></i>Partly</span><span><i class="sx-m sx-m0"></i>No</span><span class="sx-note">A reading of each category as a whole, not a feature audit of any one product.</span></p>'));
  }

  function stake(c) {
    var s = D.stake;
    return section(c, head(c, s) +
      block('Who it is for', s.groupNote || 'Target group, in numbers',
        '<div class="sx-stats">' + s.group.map(function (k) {
          return '<div>' + num(k.v, k.unit) + '<p class="sx-lbl">' + refs(k.label) + '</p>' + (k.own ? '<p class="sx-src">' + k.own + '</p>' : srcLine(k.src)) + '</div>';
        }).join('') + '</div>') +
      block('Stakeholder map', 'Four layers. Tap one to isolate it',
        '<div class="sx-map" id="sxMap"></div>'));
  }

  function solution(c) {
    var s = D.solution;
    return section(c, head(c, s) +
      block('Signal to response', 'One decision per signal',
        '<ol class="sx-moves">' + s.moves.map(function (m) {
          return '<li><div class="sx-ms"><small>' + m.from + '</small>' + m.signal + '</div>' + ARROW + '<div class="sx-mr"><b>' + m.title + '</b><span>' + m.body + '</span></div></li>';
        }).join('') + '</ol>') +
      block('Evidence so far', s.proofNote || 'First-party, from the case study',
        '<div class="sx-stats four">' + s.proof.map(function (k) {
          return '<div>' + num(k.v, k.unit) + '<p class="sx-lbl">' + k.label + '</p></div>';
        }).join('') + '</div>') +
      block('Horizons', 'Now, next, later',
        '<ol class="sx-hz">' + s.horizons.map(function (h, i) {
          return '<li class="sx-hz' + i + '"><span class="sx-when"><i></i>' + h[0] + '</span><b>' + h[1] + '</b><p>' + h[2] + '</p></li>';
        }).join('') + '</ol>') +
      block('Open questions', 'What would change the plan',
        '<ul class="sx-open">' + s.open.map(function (q) { return '<li><b>' + q[0] + '</b><span>' + q[1] + '</span></li>'; }).join('') + '</ul>' +
        '<p class="sx-cta"><button type="button" class="sx-btn" data-sx-view="product">' + (s.cta || 'Read the product case study') + '<svg viewBox="0 0 11 11" aria-hidden="true"><path d="M1.5 9.5l8-8M3 1.5h6.5V8"/></svg></button></p>'));
  }

  function sources() {
    return '<section class="' + CS.sec + ' sx-sec sx-sources" id="sx-sources" aria-label="Sources"><div class="' + CS.wrap + '">' +
      block('Sources', 'Figures as published. Read December 2026',
        '<ol class="sx-refs">' + D.refs.map(function (r, i) {
          return '<li id="sx-ref-' + (i + 1) + '"><span class="sx-pub">' + r.pub + '</span><a href="' + r.url + '" target="_blank" rel="noopener">' + r.title + '</a><span class="sx-when">' + r.date + '</span></li>';
        }).join('') + '</ol>' +
        '<p class="sx-method">External figures are desk research from the publishers named above. Anything marked first-party comes from this project’s own research, in the product view.</p>') +
      '</div></section>';
  }

  /* ---------- build ---------- */
  var main = document.querySelector('main');
  var sx = document.createElement('div');
  sx.className = 'sx'; sx.id = 'sx'; sx.setAttribute('aria-label', 'Strategy view');
  sx.innerHTML = hero() + signal(CHAPTERS[0]) + weak(CHAPTERS[1]) + trend(CHAPTERS[2]) + stake(CHAPTERS[3]) + solution(CHAPTERS[4]) + sources();
  main.insertAdjacentElement('afterend', sx);

  /* every reading other than the product view is a pane: its element, its chapters, its name in the header */
  var PANES = { strategy: { el: sx, chapters: CHAPTERS, label: 'Strategy', go: [], seen: false } };
  var M = window.MX_DATA, MG = window.SXManagement;
  if (M && MG) {
    var mx = document.createElement('div');
    mx.className = 'sx'; mx.id = 'mx'; mx.setAttribute('aria-label', 'Management view');
    mx.innerHTML = MG.render(M, { CS: CS, strategy: D, block: block, section: section, num: num, ARROW: ARROW });
    sx.insertAdjacentElement('afterend', mx);
    MG.mount(mx);
    PANES.management = { el: mx, chapters: MG.chapters, label: 'Management', go: [], seen: false };
  }
  var NAMES = Object.keys(PANES);

  var pill = document.createElement('div');
  pill.className = 'sx-switch'; pill.setAttribute('role', 'group'); pill.setAttribute('aria-label', 'How to read this case study');
  pill.setAttribute('data-n', NAMES.length + 1);
  pill.innerHTML = '<i class="sx-th" aria-hidden="true"></i>' +
    '<button type="button" data-sx-view="product"><span class="sx-lg">Product design</span><span class="sx-sm">Product</span></button>' +
    '<button type="button" data-sx-view="strategy"><span class="sx-lg">Strategic foresight</span><span class="sx-sm">Strategy</span></button>' +
    (PANES.management ? '<button type="button" data-sx-view="management"><span class="sx-lg">Project management</span><span class="sx-sm">Management</span></button>' : '');
  document.body.appendChild(pill);
  /* the thumb sits under whichever label is pressed, at that label's own width */
  function thumb() {
    var b = pill.querySelector('[aria-pressed="true"]');
    if (!b || !b.offsetWidth) return;
    pill.style.setProperty('--sx-x', b.offsetLeft + 'px');
    pill.style.setProperty('--sx-w', b.offsetWidth + 'px');
    requestAnimationFrame(function () { pill.classList.add('sx-set'); });
  }

  /* chapter links in the header, beside the page's own (only one set shows at a time) */
  var nav = document.getElementById('chapterNav'), nowOld = document.getElementById('chapterNow'), nowEl = null;
  if (nav) {
    var anchor = nav.querySelector('.ind, .cs-ind');
    NAMES.forEach(function (name) {
      PANES[name].chapters.forEach(function (c) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'sx-go'; b.textContent = c.name; b.setAttribute('data-sx-go', c.id); b.setAttribute('data-sx-pane', name);
        nav.insertBefore(b, anchor); PANES[name].go.push(b);
      });
    });
  }
  if (nowOld) {
    nowEl = document.createElement('span');
    nowEl.className = CS.now + ' sx-now'; nowEl.setAttribute('aria-hidden', 'true');
    nowOld.insertAdjacentElement('afterend', nowEl);
  }

  /* the stakeholder map (js/stakeholder-map.js) */
  var mapEl = document.getElementById('sxMap');
  if (mapEl && window.StakeholderMap && D.stake.map) {
    try { window.StakeholderMap.mount(mapEl, D.stake.map); } catch (e) { mapEl.hidden = true; }
  }

  /* ---------- theme: every pane is the product view's opposite ---------- */
  var themeBtn = document.getElementById('themeBtn'), programmatic = false;
  function flipTheme() {
    if (!themeBtn) { root.setAttribute('data-theme', root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'); return; }
    var had = null;
    try { had = localStorage.getItem(KEY); } catch (e) {}
    programmatic = true; themeBtn.click(); programmatic = false;
    try { if (had === null) localStorage.removeItem(KEY); else localStorage.setItem(KEY, had); } catch (e) {}
  }
  if (themeBtn) themeBtn.addEventListener('click', function () {
    /* a theme chosen while reading a pane is remembered as its opposite, the product theme */
    if (programmatic || view() === 'product') return;
    try { localStorage.setItem(KEY, root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'); } catch (e) {}
  });

  /* ---------- switching ---------- */
  var scrollAt = { product: 0 };
  function view() { var v = root.getAttribute('data-view'); return PANES[v] ? v : 'product'; }
  function sync() {
    var v = view();
    [].forEach.call(pill.querySelectorAll('[data-sx-view]'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-sx-view') === v)); });
    thumb();
    main.setAttribute('aria-hidden', String(v !== 'product'));
    if (v !== 'product') main.setAttribute('inert', ''); else main.removeAttribute('inert');
    NAMES.forEach(function (name) {
      var el = PANES[name].el;
      el.setAttribute('aria-hidden', String(name !== v));
      if (name === v) el.removeAttribute('inert'); else el.setAttribute('inert', '');
    });
    track();
  }
  function jump(y) {
    var prev = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    scrollTo(0, y);
    root.style.scrollBehavior = prev;
  }
  /* `at` is the id of a chapter to land on, for links that cross from one pane into another */
  function apply(to, keepScroll, at) {
    var from = view();
    scrollAt[from] = scrollY;
    if (to === 'product') root.removeAttribute('data-view'); else root.setAttribute('data-view', to);
    if ((from === 'product') !== (to === 'product')) flipTheme();
    try { history.replaceState(null, '', location.pathname + location.search + (to === 'product' ? '' : '#' + to)); } catch (e) {}
    var target = at && document.getElementById(at);
    jump(target ? Math.max(0, target.getBoundingClientRect().top + scrollY - 72) : keepScroll ? (scrollAt[to] || 0) : 0);
    media(to);
    sync();
    if (to !== 'product') seen(to);
  }
  /* clips in the product view stop while it is out of sight, and pick up again on the way back */
  function media(to) {
    [].forEach.call(main.querySelectorAll('video,audio'), function (m) {
      if (to !== 'product') { if (!m.paused) { m.pause(); m.setAttribute('data-sx-held', ''); } }
      else if (m.hasAttribute('data-sx-held')) { m.removeAttribute('data-sx-held'); var pr = m.play(); if (pr && pr.catch) pr.catch(function () {}); }
    });
  }
  function go(to, keepScroll, at) {
    if (to === view() || (to !== 'product' && !PANES[to])) return;
    if (!REDUCED && document.startViewTransition) {
      root.classList.add('sx-vt');
      var t = document.startViewTransition(function () { apply(to, keepScroll, at); });
      t.finished.then(function () { root.classList.remove('sx-vt'); }, function () { root.classList.remove('sx-vt'); });
    } else apply(to, keepScroll, at);
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-sx-view],[data-sx-go],a[href^="#sx-ref-"],a[href^="#mx-ref-"]') : null;
    if (t) {
      if (t.hasAttribute('data-sx-view')) { go(t.getAttribute('data-sx-view'), !!t.closest('.sx-switch'), t.getAttribute('data-sx-at')); return; }
      var id = t.getAttribute('data-sx-go') || t.getAttribute('href').slice(1), el = document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: t.hasAttribute('data-sx-go') ? 'start' : 'center' });
      if (!t.hasAttribute('data-sx-go')) { el.classList.remove('sx-hit'); void el.offsetWidth; el.classList.add('sx-hit'); }
      return;
    }
    /* the page's own "back to top" links point inside the product view */
    if (view() !== 'product') {
      var a = e.target.closest ? e.target.closest('header a[href^="#"]') : null;
      if (a && a.getAttribute('href').length > 1) { e.preventDefault(); scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' }); }
    }
  });

  /* A header button that opens something inside the product view cannot reach it from a pane,
     so the page turns back to the product view first and the button is then pressed again. */
  document.addEventListener('click', function (e) {
    if (view() === 'product' || !e.target.closest) return;
    var b = e.target.closest('header [aria-controls]'), target = b && document.getElementById(b.getAttribute('aria-controls'));
    if (!target || !main.contains(target)) return;
    e.preventDefault(); e.stopImmediatePropagation();
    apply('product');
    requestAnimationFrame(function () { b.click(); });
  }, true);

  /* ---------- which chapter is on screen ---------- */
  NAMES.forEach(function (name) { PANES[name].secs = PANES[name].chapters.map(function (c) { return document.getElementById(c.id); }); });
  function track() {
    var p = PANES[view()];
    if (!p) return;
    var cur = -1, y = innerHeight * .35;
    p.secs.forEach(function (s, i) { if (s && s.getBoundingClientRect().top < y) cur = i; });
    p.go.forEach(function (b, i) { b.setAttribute('aria-current', String(i === cur)); });
    var label = cur > -1 ? p.chapters[cur].name : p.label;
    if (nowEl && nowEl.textContent !== label) nowEl.textContent = label;
  }
  addEventListener('scroll', track, { passive: true });
  addEventListener('resize', function () { track(); thumb(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(thumb);

  /* ---------- reveal on scroll ---------- */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('sx-in');
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' }) : null;
  function seen(name) {
    var p = PANES[name];
    if (!p || p.seen) return; p.seen = true;
    [].forEach.call(p.el.querySelectorAll('.sx-rv'), function (el) { if (io) io.observe(el); else el.classList.add('sx-in'); });
  }

  addEventListener('hashchange', function () { var to = location.hash.slice(1); if (PANES[to]) go(to); });

  /* ---------- start ---------- */
  /* a link to a pane this page does not have falls back to the product view, in the product theme */
  if (root.hasAttribute('data-view') && view() === 'product') { root.removeAttribute('data-view'); flipTheme(); }
  if (view() !== 'product') { media(view()); sync(); seen(view()); } else sync();
})();
