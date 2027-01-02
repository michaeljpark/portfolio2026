/* ==========================================================================
   Management view (shared by the case studies)

   A third reading of each case study, beside the product and strategy views:
   how the project was run. Method, timeline, roles, analysis, service, KPI.

   This file only draws the view. js/strategy.js owns the switch, the theme,
   the header chapters and the reveal, and calls render() and mount() here.
   Content comes from window.MX_DATA (js/management/<case>.js). Where a block
   restates the strategy view (signals, comparable cases) it reads the figures
   from window.SX_DATA, so the two views cannot drift apart.
   ========================================================================== */
(function () {
  'use strict';

  var CHAPTERS = [
    { id: 'mx-method', key: 'method', n: '01', name: 'Method' },
    { id: 'mx-plan', key: 'plan', n: '02', name: 'Timeline' },
    { id: 'mx-roles', key: 'roles', n: '03', name: 'Roles' },
    { id: 'mx-analysis', key: 'analysis', n: '04', name: 'Analysis' },
    { id: 'mx-service', key: 'service', n: '05', name: 'Service' },
    { id: 'mx-kpi', key: 'kpi', n: '06', name: 'KPI' }
  ];

  /* The definitions each method is held to, as its publisher states it. */
  var REFS = [
    { pub: 'Design Council', short: 'Design Council', title: 'Framework for Innovation: the Double Diamond', url: 'https://www.designcouncil.org.uk/our-resources/framework-for-innovation/', date: 'Read January 2027' },
    { pub: 'Schwaber and Sutherland', short: 'Scrum Guide', title: 'The Scrum Guide', url: 'https://scrumguides.org/docs/scrumguide/v2020/2020-Scrum-Guide-US.pdf', date: 'November 2020' },
    { pub: 'The Lean Startup', short: 'Lean Startup', title: 'The Lean Startup methodology: principles', url: 'https://theleanstartup.com/principles', date: 'Read January 2027' },
    { pub: 'Project Management Institute', short: 'PMI', title: 'Stakeholder Management and RACI: Who Does What, and Who Answers for It', url: 'https://www.pmi.org/blog/stakeholder-management-raci', date: '29 July 2026' },
    { pub: 'Nielsen Norman Group', short: 'NN/g', title: 'Service Blueprints: Definition', url: 'https://www.nngroup.com/articles/service-blueprints-definition/', date: 'Read January 2027' }
  ];

  var PHASES = ['Discover', 'Define', 'Develop', 'Deliver'];
  var RACI = { R: 'Responsible', A: 'Accountable', C: 'Consulted', I: 'Informed' };
  var LANES = [
    { key: 'evidence', name: 'Evidence', note: 'What the person touches' },
    { key: 'user', name: 'User action', note: '' },
    { key: 'front', name: 'Frontstage', note: 'In view', line: 'Line of interaction' },
    { key: 'back', name: 'Backstage', note: 'Out of view', line: 'Line of visibility' },
    { key: 'support', name: 'Support', note: 'Systems and rules', line: 'Line of internal interaction' }
  ];

  /* small marks for the three methods, drawn in the text colour */
  var GLYPH = {
    dd: '<svg class="mg-gl" viewBox="0 0 64 24" aria-hidden="true"><path pathLength="1" d="M1 12 16 2l15 10-15 10Z"/><path pathLength="1" d="M33 12 48 2l15 10-15 10Z"/></svg>',
    sprint: '<svg class="mg-gl" viewBox="0 0 64 24" aria-hidden="true"><path pathLength="1" d="M1 8h14v8H1Z"/><path pathLength="1" d="M17 8h14v8H17Z"/><path pathLength="1" d="M33 8h14v8H33Z"/><path pathLength="1" d="M49 8h14v8H49Z"/></svg>',
    lean: '<svg class="mg-gl" viewBox="0 0 64 24" aria-hidden="true"><path pathLength="1" d="M22 12a10 10 0 1 1 3 7.1"/><path pathLength="1" d="M21 15.5l4 3.6-5 1.4"/></svg>'
  };

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }
  function refs(s) {
    return String(s == null ? '' : s).replace(/\[\[(\d+)\]\]/g, function (_, n) {
      return '<sup class="sx-r"><a href="#mx-ref-' + n + '" aria-label="Method source ' + n + '">' + n + '</a></sup>';
    });
  }

  function render(M, h) {
    var CS = h.CS, S = h.strategy || null;

    function head(c, s) {
      return '<div class="' + CS.head + ' sx-rv">' +
        '<h2 class="' + CS.h2 + '" id="' + c.id + '-t"><span class="sx-k">' + c.n + ' · ' + c.name + '</span>' + s.title + '</h2>' +
        '<p class="' + CS.lede + '">' + refs(s.lede) + '</p></div>';
    }
    function link(label, at) {
      return '<p class="mg-more"><button type="button" class="mg-link" data-sx-view="strategy" data-sx-at="' + at + '">' + label +
        '<svg viewBox="0 0 11 11" aria-hidden="true"><path d="M1.5 9.5l8-8M3 1.5h6.5V8"/></svg></button></p>';
    }

    /* ---------- first screen ---------- */
    function hero() {
      var x = M.hero;
      return '<section class="sx-hero ' + CS.hero + '" id="mx-top"><div class="' + CS.wrap + '">' +
        '<p class="' + CS.meta + '">' + x.meta.map(function (m) { return '<span>' + m + '</span>'; }).join('<i>/</i>') + '</p>' +
        '<h1 class="' + CS.h1 + ' sx-h1">' + x.title + '</h1>' +
        '<p class="' + CS.lede + ' sx-hero-lede">' + x.lede + '</p>' +
        '<ol class="sx-chain sx-rv" style="--sx-chain-n:' + CHAPTERS.length + '">' + CHAPTERS.map(function (c, i) {
          return '<li style="--i:' + i + '"><button type="button" data-sx-go="' + c.id + '"><span class="sx-cn">' + c.n + '</span><span class="sx-ct">' + c.name + '</span><span class="sx-cd">' + x.chain[i] + '</span></button></li>';
        }).join('') + '</ol>' +
        '</div></section>';
    }

    /* ---------- 01 method: the Double Diamond, with the sprint and the lean loop beside it ---------- */
    function method(c) {
      var s = M.method;
      var diamond = '<div class="mg-dd" data-on="0">' +
        '<div class="mg-dd-top" aria-hidden="true"><span>Problem</span><span>Solution</span></div>' +
        '<div class="mg-dd-fig" aria-hidden="true">' +
        '<svg viewBox="0 0 720 200" preserveAspectRatio="none">' +
        '<path class="mg-half" data-i="0" d="M4 100 180 6v188Z"/><path class="mg-half" data-i="1" d="M180 6 356 100 180 194Z"/>' +
        '<path class="mg-half" data-i="2" d="M364 100 540 6v188Z"/><path class="mg-half" data-i="3" d="M540 6 716 100 540 194Z"/>' +
        '<path class="mg-edge" pathLength="1" d="M4 100 180 6 356 100 180 194Z"/><path class="mg-edge" pathLength="1" d="M364 100 540 6 716 100 540 194Z"/>' +
        '<path class="mg-mid" d="M180 6v188M540 6v188"/>' +
        '</svg>' +
        PHASES.map(function (p, i) { return '<b class="mg-dd-n" data-i="' + i + '">' + (i + 1) + '</b>'; }).join('') +
        '</div>' +
        '<ol class="mg-dd-ph">' + s.phases.map(function (p, i) {
          return '<li data-i="' + i + '"><button type="button" data-mg-ph="' + i + '" aria-pressed="' + (i === 0) + '">' +
            '<span class="mg-ph-n">' + (i + 1) + '</span><span class="mg-ph-t">' + PHASES[i] + '</span><span class="mg-ph-m">' + (i % 2 ? 'Converge' : 'Diverge') + '</span></button>' +
            '<div class="mg-ph-d"><p class="mg-ph-w">' + p.when + '</p><p>' + p.did + '</p></div></li>';
        }).join('') + '</ol></div>';

      var models = '<div class="mg-models">' + s.models.map(function (m) {
        return '<article class="mg-model">' + GLYPH[m.key] + '<p class="mg-role">' + m.role + '</p><h4>' + m.name + '</h4>' +
          '<p class="mg-def">' + refs(m.def) + '</p><p class="mg-here"><span>In this project</span>' + m.here + '</p></article>';
      }).join('') + '</div>';

      var tools = '<ul class="sx-open mg-tools">' + s.tools.map(function (t) { return '<li><b>' + t[0] + '</b><span>' + t[1] + '</span></li>'; }).join('') + '</ul>';

      return h.section(c, head(c, s) +
        h.block('Double Diamond', 'Four phases. Select one to read it', diamond) +
        h.block('Operating model', 'Structure, pace and proof', models) +
        h.block('Working tools', 'Where the work was kept', tools));
    }

    /* ---------- 02 timeline: bars on a time axis, or dated steps where the case has no axis ---------- */
    function plan(c) {
      var s = M.plan, out = '';
      if (s.lanes) {
        var n = s.axis.length;
        out += h.block(s.chartTitle || 'Plan', s.chartNote || 'As run',
          '<div class="mg-gt" style="--n:' + n + '" role="img" aria-label="' + esc(s.lanes.map(function (l) { return l.name + ': ' + l.said; }).join('. ')) + '">' +
          '<div class="mg-gt-row mg-gt-ax"><span></span><div class="mg-gt-tr">' + s.axis.map(function (a, i) { return '<span style="--s:' + i + '">' + a + '</span>'; }).join('') + '</div></div>' +
          s.lanes.map(function (l, i) {
            return '<div class="mg-gt-row"><span class="mg-gt-l">' + l.name + '<small>' + PHASES[l.phase] + '</small></span>' +
              '<div class="mg-gt-tr"><i class="mg-p' + l.phase + '" style="--s:' + l.span[0].toFixed(3) + ';--w:' + l.span[1].toFixed(3) + ';--d:' + i + '"></i></div></div>';
          }).join('') + '</div>' +
          '<p class="sx-legend mg-gt-key">' + PHASES.map(function (p, i) { return '<span><i class="mg-sw mg-p' + i + '"></i>' + p + '</span>'; }).join('') +
          (s.note ? '<span class="sx-note">' + s.note + '</span>' : '') + '</p>');
      }
      if (s.steps) {
        out += h.block(s.stepsTitle || 'Milestones', s.stepsNote || 'In order',
          '<ul class="sx-weak mg-steps">' + s.steps.map(function (k) {
            return '<li class="mg-st-' + (k.state || 'done') + '"><span class="sx-tag' + (k.state === 'done' || !k.state ? ' sx-own' : '') + '"><i></i>' + k.when + '</span><div><h4>' + k.title + '</h4><p>' + k.body + '</p></div></li>';
          }).join('') + '</ul>');
      }
      return h.section(c, head(c, s) + out);
    }

    /* ---------- 03 roles: RACI ---------- */
    function roles(c) {
      var s = M.roles, P = s.parties;
      function cell(v, i) {
        if (!v) return '<span role="cell" data-p="' + i + '" class="mg-none"></span>';
        return '<span role="cell" data-p="' + i + '"><em class="mg-pk">' + P[i].k + '</em>' +
          v.split('').map(function (l) { return '<i class="mg-c mg-c' + l + '" role="img" aria-label="' + RACI[l] + '">' + l + '</i>'; }).join('') + '</span>';
      }
      var grid = '<div class="sx-mx mg-raci" role="table" aria-label="' + esc(s.scope || 'RACI matrix') + '" style="--cols:' + P.length + '">' +
        '<div class="sx-mx-r sx-hd" role="row"><span role="columnheader"></span>' + P.map(function (p, i) {
          return '<span role="columnheader"><button type="button" data-mg-party="' + i + '" aria-pressed="false" title="' + esc(p.name) + '">' + p.k + '</button></span>';
        }).join('') + '</div>' +
        s.rows.map(function (r) {
          return '<div class="sx-mx-r" role="row"><b role="rowheader">' + r.task + '</b>' + r.cells.map(cell).join('') + '</div>';
        }).join('') + '</div>' +
        '<p class="sx-legend mg-raci-key">' + ['R', 'A', 'C', 'I'].map(function (l) {
          return '<span><i class="mg-c mg-c' + l + '">' + l + '</i>' + RACI[l] + '</span>';
        }).join('') + '<span class="sx-note">' + s.note + '</span></p>';
      var who = '<ul class="mg-who">' + P.map(function (p, i) {
        return '<li><button type="button" data-mg-party="' + i + '" aria-pressed="false"><b>' + p.k + '</b><span>' + p.name + '<small>' + p.role + '</small></span></button></li>';
      }).join('') + '</ul>';
      return h.section(c, head(c, s) +
        h.block(s.scope || 'RACI', 'One accountable name per row', '<div class="mg-roles" data-party="">' + grid + '</div>') +
        h.block('Who is on it', 'Select a name to follow it through the matrix', '<div class="mg-roles mg-roles-who" data-party="">' + who + '</div>'));
    }

    /* ---------- 04 analysis: how the signal and market analysis were set up; the findings stay in the strategy view ---------- */
    function analysis(c) {
      var s = M.analysis, out = '';
      out += h.block('Analysis design', 'Set before the research started',
        '<ul class="sx-open">' + s.frame.map(function (q) { return '<li><b>' + q[0] + '</b><span>' + q[1] + '</span></li>'; }).join('') + '</ul>');
      if (S) {
        var nSig = S.signal.cards.length, nWeak = S.weak.items.length, own = S.weak.items.filter(function (k) { return k.own; }).length;
        out += h.block('Signal analysis', 'Measured first, early evidence second',
          '<div class="sx-stats mg-funnel">' +
          '<div>' + h.num(nSig) + '<p class="sx-lbl">signals already measured by a named publisher</p></div>' +
          '<div>' + h.num(nWeak) + '<p class="sx-lbl">weak signals' + (own ? ', ' + own + ' of them first-party' : '') + '</p></div>' +
          '<div>' + h.num(S.refs.length) + '<p class="sx-lbl">sources cited, each linked</p></div>' +
          '</div>' +
          '<div class="sx-opp mg-opp"><p class="mg-lab">What they add up to</p><p class="sx-brief">' + S.weak.opportunity.statement + '</p></div>' +
          link('Read the signals', 'sx-signal'));
        out += h.block('Market analysis', S.trend.cases.length + ' categories, ' + S.trend.criteria.length + ' criteria',
          '<ul class="sx-open mg-market">' + S.trend.cases.map(function (k) {
            return '<li><b>' + k.name + '<small>' + k.examples + '</small></b><span>' + k.gap.replace(/\[\[\d+\]\]/g, '') + '</span></li>';
          }).join('') + '</ul>' +
          link('Read the comparison', 'sx-trend'));
      }
      return h.section(c, head(c, s) + out);
    }

    /* ---------- 05 service: the design mix, then the blueprint ---------- */
    function service(c) {
      var s = M.service, B = s.blueprint, n = B.steps.length;
      var mix = '<div class="sx-cases mg-mix">' + s.mix.map(function (k) {
        return '<article class="sx-case"><h4>' + k.name + '</h4><p class="sx-ex">' + k.status + '</p><p class="mg-what">' + k.what + '</p>' +
          '<p class="mg-disc">' + k.disc.map(function (d, i) { return '<span' + (i ? '' : ' class="mg-lead"') + '><i></i>' + d + '</span>'; }).join('') + '</p></article>';
      }).join('') + '</div>' +
        '<p class="sx-legend"><span class="mg-disc"><span class="mg-lead"><i></i>Lead discipline</span></span><span class="mg-disc"><span><i></i>Supporting</span></span></p>';

      var bp = '<div class="mg-bp" data-on="0" style="--n:' + n + '">' +
        '<div class="mg-bp-row mg-bp-hd"><span></span>' + B.steps.map(function (t, i) {
          return '<button type="button" data-mg-step="' + i + '" aria-pressed="' + (i === 0) + '"><span class="mg-bp-n">' + (i + 1) + '</span><span class="mg-bp-t">' + t + '</span></button>';
        }).join('') + '</div>' +
        '<p class="mg-bp-now" aria-hidden="true">' + B.steps.map(function (t, i) { return '<span data-s="' + i + '">' + (i + 1) + ' · ' + t + '</span>'; }).join('') + '</p>' +
        LANES.map(function (l) {
          return (l.line ? '<div class="mg-bp-line"><span>' + l.line + '</span></div>' : '') +
            '<div class="mg-bp-row mg-bp-' + l.key + '"><span class="mg-bp-l">' + l.name + (l.note ? '<small>' + l.note + '</small>' : '') + '</span>' +
            B[l.key].map(function (t, i) { return '<span class="mg-bp-c" data-s="' + i + '" style="--d:' + i + '">' + t + '</span>'; }).join('') + '</div>';
        }).join('') + '</div>' +
        '<p class="sx-legend"><span class="sx-note"><span>' + refs(B.note) + '</span></span></p>';

      return h.section(c, head(c, s) +
        h.block('Design mix', 'Service components, and the discipline each one needed', mix) +
        h.block('Service blueprint', 'One pass through the service. Select a step', bp));
    }

    /* ---------- 06 KPI: what was measured, then what was decided because of it ---------- */
    function kpi(c) {
      var s = M.kpi;
      var rows = '<ul class="mg-kpi">' + s.rows.map(function (r) {
        return '<li><div class="mg-k-n"><h4>' + r.name + '</h4><p>' + r.metric + '</p></div>' +
          '<dl class="mg-k-v">' + (r.target ? '<div><dt>' + (r.targetLabel || 'Target') + '</dt><dd>' + r.target + '</dd></div>' : '') +
          (r.baseline ? '<div><dt>Baseline</dt><dd>' + r.baseline + '</dd></div>' : '') + '</dl>' +
          '<div class="mg-k-r">' + (r.value ? '<b>' + r.value + '</b>' : '') + '<p>' + r.result + '</p></div>' +
          '<span class="mg-k-s mg-s-' + r.tone + '"><i></i>' + r.status + '</span></li>';
      }).join('') + '</ul>';
      return h.section(c, head(c, s) +
        h.block('KPI measurement', s.rowsNote || 'From the case study', rows) +
        h.block('Measure, then decide', 'What was found, and what changed',
          '<ol class="sx-moves">' + s.decisions.map(function (m) {
            return '<li><div class="sx-ms"><small>' + m.from + '</small>' + m.found + '</div>' + h.ARROW + '<div class="sx-mr"><b>' + m.title + '</b><span>' + m.body + '</span></div></li>';
          }).join('') + '</ol>' +
          '<p class="sx-cta"><button type="button" class="sx-btn" data-sx-view="product">' + (s.cta || 'Read the product case study') + '<svg viewBox="0 0 11 11" aria-hidden="true"><path d="M1.5 9.5l8-8M3 1.5h6.5V8"/></svg></button></p>'));
    }

    function sources() {
      return '<section class="' + CS.sec + ' sx-sec sx-sources" id="mx-sources" aria-label="Method sources"><div class="' + CS.wrap + '">' +
        h.block('Method sources', 'Each method as its publisher defines it',
          '<ol class="sx-refs">' + REFS.map(function (r, i) {
            return '<li id="mx-ref-' + (i + 1) + '"><span class="sx-pub">' + r.pub + '</span><a href="' + r.url + '" target="_blank" rel="noopener">' + r.title + '</a><span class="sx-when">' + r.date + '</span></li>';
          }).join('') + '</ol>' +
          '<p class="sx-method">Dates, roles and figures in this view come from the case study itself, in the product view. The method definitions are from the publishers named above.</p>') +
        '</div></section>';
    }

    return hero() + method(CHAPTERS[0]) + plan(CHAPTERS[1]) + roles(CHAPTERS[2]) + analysis(CHAPTERS[3]) + service(CHAPTERS[4]) + kpi(CHAPTERS[5]) + sources();
  }

  /* ---------- the parts that answer a press ---------- */
  function mount(root) {
    root.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('[data-mg-ph],[data-mg-step],[data-mg-party]') : null;
      if (!t) return;
      var box, v;
      if (t.hasAttribute('data-mg-ph')) { box = t.closest('.mg-dd'); v = t.getAttribute('data-mg-ph'); box.setAttribute('data-on', v); press(box, '[data-mg-ph]', 'data-mg-ph', v); return; }
      if (t.hasAttribute('data-mg-step')) { box = t.closest('.mg-bp'); v = t.getAttribute('data-mg-step'); box.setAttribute('data-on', v); press(box, '[data-mg-step]', 'data-mg-step', v); return; }
      /* a name pressed twice lets go of it */
      v = t.getAttribute('data-mg-party');
      var on = t.getAttribute('aria-pressed') === 'true' ? '' : v;
      [].forEach.call(root.querySelectorAll('.mg-roles'), function (b) { b.setAttribute('data-party', on); press(b, '[data-mg-party]', 'data-mg-party', on); });
      [].forEach.call(root.querySelectorAll('.mg-raci [data-p]'), function (c) { c.classList.toggle('mg-hit', on !== '' && c.getAttribute('data-p') === on); });
      [].forEach.call(root.querySelectorAll('.mg-raci .sx-mx-r:not(.sx-hd)'), function (r) {
        r.classList.toggle('mg-off', on !== '' && !r.querySelector('[data-p="' + on + '"]:not(.mg-none)'));
      });
    });
    function press(box, sel, attr, v) {
      [].forEach.call(box.querySelectorAll(sel), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute(attr) === v)); });
    }
  }

  window.SXManagement = { chapters: CHAPTERS, render: render, mount: mount };
})();
