/* microbank, read as a delivery record. Every date, role and figure here is from the case study (finboard.html). */
window.MX_DATA = {
  hero: {
    meta: ['Project management', 'Solo, end to end', 'July to December 2026'],
    title: 'One interview changed the plan. <span class="soft">The audit kept the standard.</span>',
    lede: 'microbank, read as a delivery record: a concept built in July, measured against an accessibility standard, put to someone from inside a bank in November, and rebuilt in December around the answer.',
    chain: [
      'Two passes, one pivot.',
      'Concept, interview, rebuild.',
      'Solo, with one outside review.',
      'Three fronts, and the Act as input.',
      'Track, settle, glance.',
      'A standard, measured layer by layer.'
    ]
  },

  method: {
    title: 'Settle the structure, then the style, <span class="soft">then test the premise.</span>',
    lede: 'I prototyped in two passes, so the structure could be argued about before any visual style existed. Then the concept went to someone who had worked on that side of a bank, and the answer shaped the rebuild.[[3]]',
    phases: [
      { when: 'Research', did: 'Three fronts mapped at once: the market, in-app behaviour, and what crosses banks. Canada’s Consumer-Driven Banking Act was read as design input.' },
      { when: 'Framing', did: 'The problem was framed around access rather than features: the number exists, and the login in front of it is the barrier.' },
      { when: 'July 2026', did: 'finboard: widgets for the Home Screen, Lock Screen and Dynamic Island, in a low and then a high fidelity pass, then audited against WCAG 2.2 AA.' },
      { when: 'December 2026', did: 'Rebuilt as microbank, a co-accounting app: shared boards as the core, with the widgets as the place to read them.' }
    ],
    models: [
      { key: 'dd', role: 'Structure', name: 'Double Diamond', def: 'Open up on the problem and narrow to a definition, then open up on answers and narrow to what is delivered.[[1]]', here: 'The first pass ended on finboard. The interview reopened the problem, and the second ended on microbank.' },
      { key: 'sprint', role: 'Pace', name: 'Sprint', def: 'A fixed length of work, a month or less, towards one goal and closed by a review.[[2]]', here: 'Two prototype passes, low then high fidelity, and an audit pass that turned into a design pass.' },
      { key: 'lean', role: 'Proof', name: 'Lean', def: 'Build the smallest thing that can be tested, measure what happens, and learn from it before building more.[[3]]', here: 'The concept was tested on its premise. Three weaknesses led to one question: what if the accounting was shared?' }
    ],
    tools: [
      ['Figma', 'Components, screens and the contrast audit'],
      ['GitHub', 'Code and versions'],
      ['Microsoft Excel', 'Plans and audit tables'],
      ['Microsoft PowerPoint', 'Reviews and presentations']
    ]
  },

  plan: {
    title: 'Concept in July, <span class="soft">rebuilt in December.</span>',
    lede: 'Three dates carry the project. The interview sits between the other two and explains the second.',
    stepsTitle: 'Milestones', stepsNote: 'Done, open, planned',
    steps: [
      { when: 'July 2026', title: 'finboard', body: 'A widget-first banking dashboard: spending read on three surfaces with no login.' },
      { when: 'First pass', title: 'Accessibility audit', body: 'Eight screens and stages measured layer by layer against WCAG 2.2 AA. Fixing contrast became a design pass.' },
      { when: '17 November 2026', title: 'The interview', body: 'A former bank engineer: concepts like this are on banks’ radar, and security keeps them out of development.' },
      { when: 'December 2026', title: 'microbank', body: 'Rebuilt as a co-accounting app, with a new name and a new mark. The same measure runs on the new widgets.' },
      { when: 'Open', title: 'App screens, audited', body: 'The app screens have not been through the contrast measure yet.', state: 'now' },
      { when: 'Roadmap', title: 'Connect with many bank apps', body: 'Consent-based connections across banks, so one widget shows spending across all of them.', state: 'next' }
    ]
  },

  roles: {
    title: 'Solo, end to end, <span class="soft">with one outside review.</span>',
    lede: 'A solo project has one name under responsible and accountable. The row that matters is the one where someone else was consulted, because it changed the product.[[4]]',
    scope: 'Project RACI',
    parties: [
      { k: 'MP', name: 'Michael J. Park', role: 'Solo: research, product and interaction design, iOS components, prototype, audit' },
      { k: 'EX', name: 'Former TD engineer', role: 'Security department; interviewed 17 November 2026' }
    ],
    rows: [
      { task: 'Research and framing', cells: ['AR', ''] },
      { task: 'Widgets and iOS components', cells: ['AR', ''] },
      { task: 'Prototype, two passes', cells: ['AR', ''] },
      { task: 'Accessibility audit', cells: ['AR', ''] },
      { task: 'Review of the premise', cells: ['AR', 'C'] },
      { task: 'Rebuild as microbank', cells: ['AR', ''] }
    ],
    note: 'Roles as the case study records them. The work was held to WCAG 2.2 AA, the bar the AODA sets in Ontario.'
  },

  analysis: {
    title: 'Information beats features, <span class="soft">and adoption is the bottleneck.</span>',
    lede: 'I opened the research by fixing the target and the bet, then mapped the pain across three fronts at once. The weak link was not the tools themselves but their adoption.',
    frame: [
      ['Target and bet', 'An iOS-native widget dashboard for students and early-career adults in Canada, on the hypothesis that a widget outside the login improves how people see their own spending.'],
      ['Three fronts', 'The market, in-app behaviour, and what crosses banks, read from J.D. Power Canada studies and desk research.'],
      ['Regulation as input', 'The Consumer-Driven Banking Act read into product decisions: the registry, 12-month consent and the data in scope.'],
      ['Platform limits', 'Widgets refresh every 15 to 60 minutes, so live has to mean current pace, not a real-time balance.']
    ]
  },

  service: {
    title: 'Track it, settle it, <span class="soft">keep it in view.</span>',
    lede: 'Every cost goes on a board. When a board closes it works out the fewest transfers and hands each one to Interac e-Transfer. microbank never holds the money.',
    mix: [
      { name: 'Boards', status: 'Prototype', what: 'Who is in, who paid what, and the transfers that settle it.', disc: ['Service design', 'Interaction'] },
      { name: 'Receipts', status: 'Prototype', what: 'A scan reads the shop, the date and the total. The receipt can wait until it has a board.', disc: ['Interaction'] },
      { name: 'Settlement', status: 'Prototype', what: 'The fewest transfers that clear a board, each handed to Interac e-Transfer.', disc: ['Service design'] },
      { name: 'Widgets', status: 'Prototype · audited', what: 'Balances, Daily Tracker, Deposits and Boards, read on the Home Screen.', disc: ['Interaction', 'Visual'] },
      { name: 'Live Activities', status: 'Prototype', what: 'Three activities, each drawn at every Dynamic Island size and on the Lock Screen.', disc: ['Interaction', 'Visual'] },
      { name: 'Component library', status: 'Prototype', what: 'Icons, type and card shapes drawn as a library first, so every surface stays consistent.', disc: ['Visual'] }
    ],
    blueprint: {
      steps: ['Record', 'Share', 'Close', 'Settle', 'Glance'],
      evidence: ['A receipt', 'A board', 'Settle up', 'Interac e-Transfer', 'Home Screen widget'],
      user: ['Types a cost in, or scans the receipt', 'Puts it on a board with friends', 'Closes the board', 'Sends a transfer, or confirms one arrived', 'Reads the balance without opening the app'],
      front: ['Shop, date and total read from the scan', 'Who paid what, while it is still happening', 'The fewest transfers that clear the board', 'Checked off by the people in it', 'Who owes whom, as one sentence'],
      back: ['The receipt waits in Recent until it has a board', 'The board totals who paid what', 'Transfers worked out across the board', 'Each transfer handed off; microbank never holds the money', 'The widget shows the board the person chose'],
      support: ['Receipt scanning', 'Texts and email', 'Reminders', 'Interac e-Transfer, with Autodeposit or a security question', 'iOS widgets, refreshed every 15 to 60 minutes'],
      note: 'The service as the prototype runs it. Lanes follow the standard blueprint: what the person does, what they see, and what happens out of view.[[5]]'
    }
  },

  kpi: {
    title: 'Contrast measured, <span class="soft">not judged by eye.</span>',
    lede: 'The measure was a standard: WCAG 2.2 AA, which the AODA makes a legal floor in Ontario. The counts below are the first pass, on the finboard screens.',
    rowsNote: 'First pass: 8 screens and stages, 224 text layers',
    rows: [
      { name: 'Text contrast', metric: 'WCAG 1.4.3', target: '4.5:1', value: '105', result: 'of 224 text layers fell below it', status: 'Failed first pass', tone: 'below' },
      { name: 'Text size', metric: 'Smallest readable layer', target: '11 pt', value: '107', result: 'layers sat under it, from 7 pt to 10.5 pt', status: 'Failed first pass', tone: 'below' },
      { name: 'Non-text contrast', metric: 'Icons and controls', target: '3:1', value: '4', result: 'components below it, from 1.4:1 to 2.6:1', status: 'Failed first pass', tone: 'below' },
      { name: 'Touch targets', metric: 'Apple’s Human Interface Guidelines', target: '44 pt', value: '104', result: 'named interactive layers checked', status: 'Measured', tone: 'info' },
      { name: 'After the rebuild', metric: 'The same measure', result: 'Runs on the new widgets. The app screens have not been through it yet.', status: 'Open', tone: 'open' }
    ],
    decisions: [
      { from: 'Prototype', found: 'An invented shell gets judged on its style before its structure.', title: 'First pass in native components', body: 'The structure could be argued about as an iOS product before any style existed.' },
      { from: 'Audit', found: 'Fixing contrast changed the hierarchy. Larger type meant less fits on a widget.', title: 'A design pass, not a colour swap', body: 'The screens came out simpler, and that is the part kept through the rebuild.' },
      { from: 'Interview', found: 'Concepts like this are on banks’ radar. For security reasons, none is in development.', title: 'Stop waiting on banks opening their data', body: 'Connect out to what people already use: Interac e-Transfer, texts and email.' },
      { from: 'Review', found: 'finboard had no core of its own, and nothing to do after a glance.', title: 'Make the accounting shared', body: 'A board totals who paid what and works out the fewest transfers that settle it.' }
    ],
    cta: 'Read the design and audit'
  }
};
