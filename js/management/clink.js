/* Clink, read as a delivery record. Every date, role and figure here is from the case study (clink.html). */
window.MX_DATA = {
  hero: {
    meta: ['Project management', 'Product lead, team of three', '2026 to 2027'],
    title: 'Build, show, hear back, review. <span class="soft">One loop, every round.</span>',
    lede: 'Clink, read as a delivery record: how an internal dashboard became a product, who decides and who reviews, and what the closed beta measured.',
    chain: [
      'A lean loop inside a Double Diamond.',
      'From client work to a closed beta.',
      'One lead, one reviewer, users consulted.',
      'A working prototype reframed the question.',
      'Board, real time, server, beta.',
      'What people did, not what they said.'
    ]
  },

  method: {
    title: 'The question was reframed on a prototype, <span class="soft">not on a slide.</span>',
    lede: 'The first diamond closed when a working board showed that a bigger canvas was not the answer; the way through it was. Since then every round has run the same loop.[[3]]',
    phases: [
      { when: 'Inside CNPT', did: 'Three problems kept coming up in the canvas workspaces teams already use: hard to start, hard to follow the conversation, hard to find what is where.' },
      { when: 'First prototype', did: 'Testing against a working board reframed the question: how might people find their way inside a project that keeps growing?' },
      { when: 'Rounds of build and review', did: 'Blocks, organizing and wayfinding, each answering one of the three problems, designed and built in the same pair of hands.' },
      { when: 'Closed beta, November 2026', did: 'A real service with tester sign-in: 20+ active users on real boards, and feedback sent from inside the product.' }
    ],
    models: [
      { key: 'dd', role: 'Structure', name: 'Double Diamond', def: 'Open up on the problem and narrow to a definition, then open up on answers and narrow to what is delivered.[[1]]', here: 'The problem space closed on one reframed question. The solution space is still open: Clink is incubating through 2027.' },
      { key: 'sprint', role: 'Pace', name: 'Sprint', def: 'A fixed length of work, a month or less, towards one goal and closed by a review.[[2]]', here: 'Each round ends the same way: a teammate reviews what came back, and that review sets up the next round of interaction design.' },
      { key: 'lean', role: 'Proof', name: 'Lean', def: 'Build the smallest thing that can be tested, measure what happens, and learn from it before building more.[[3]]', here: 'Two ways to add a block were tested side by side, over two weeks, before more was built on either.' }
    ],
    tools: [
      ['Figma', 'Interaction design and review'],
      ['GitHub', 'Code and versions'],
      ['Microsoft Excel', 'Plans and feedback tables'],
      ['Microsoft PowerPoint', 'Reviews and presentations'],
      ['Clink', 'Feedback from every board, on a board of our own'],
      ['PostHog', 'Usage logs from the closed beta']
    ]
  },

  plan: {
    title: 'From a sub-component <span class="soft">to a product with testers.</span>',
    lede: 'Clink was never planned as a product. The first three stages are in order, not dated; the dates are the ones the case study records.',
    stepsTitle: 'Stages and milestones', stepsNote: 'Done, in development, planned',
    steps: [
      { when: 'Stage 1', title: 'Client work', body: 'CNPT built things for other people, then set out to make a first service under its own name.' },
      { when: 'Stage 2', title: 'A mentorship program', body: 'That service brought students and junior professionals into shared work, and needed a dashboard to organise their projects.' },
      { when: 'Stage 3', title: 'First prototype', body: 'A board list and a board canvas. It reframed the question and became the base for the product.' },
      { when: 'November 2026', title: 'Closed beta', body: 'A real service with tester sign-in, caps and analytics: 20+ active users on real boards, 30+ pieces of feedback.' },
      { when: 'In development', title: 'Your AI, on the board', body: 'Connect an AI app you already use and ask it about the board, through Clink MCP.', state: 'now' },
      { when: 'On the roadmap', title: 'Your other apps', body: 'Google Drive, Notion, Asana, Figma, Discord and Canvas, brought onto the board.', state: 'next' }
    ]
  },

  roles: {
    title: 'The decision and the build <span class="soft">sit with one person.</span>',
    lede: 'I led the problem definition and built the product end to end, so the product decision and its implementation have to agree in one place. A teammate reviews the work as it goes. Every row has exactly one accountable name.[[4]]',
    scope: 'Project RACI',
    parties: [
      { k: 'MP', name: 'Michael J. Park', role: 'Product lead: problem definition, interaction design, full stack' },
      { k: 'RV', name: 'A teammate', role: 'Review: design audit and feedback' },
      { k: 'US', name: 'Users', role: 'Closed-beta testers and people in the demo' }
    ],
    rows: [
      { task: 'Problem definition', cells: ['AR', '', ''] },
      { task: 'Board engine, real time and server', cells: ['AR', '', ''] },
      { task: 'Closed beta and tester sign-in', cells: ['AR', '', 'C'] },
      { task: 'Review of feedback, design audit', cells: ['A', 'R', 'C'] },
      { task: 'Interaction redesign', cells: ['AR', 'C', ''] },
      { task: 'Drag or press test', cells: ['AR', '', 'C'] }
    ],
    note: 'Roles as the case study records them. A second teammate is on support.'
  },

  analysis: {
    title: 'Why an internal tool <span class="soft">was worth expanding.</span>',
    lede: 'Turning an internal tool into a product is a strategic call, not a design one. Two things made the case: read against the market it still looked worth making, and a small team rarely has someone whose whole job is coordinating it.',
    frame: [
      ['Problem audit', 'Three problems found across the canvas workspaces teams already use. None of them was about storing things.'],
      ['Prototype as the test', 'The direction was tested against a working board rather than a mockup.'],
      ['Usage beside opinion', 'Feedback says what testers think; usage says what they do. Both are read before the next round is planned.']
    ]
  },

  service: {
    title: 'Prototype first, <span class="soft">then a service people can rely on.</span>',
    lede: 'The first prototype was a board list and a canvas. Making it a service meant a back end that holds a team’s board, its files and who is on it, and a way to let testers in before anyone else.',
    mix: [
      { name: 'Board engine', status: 'In closed beta', what: 'The canvas, its blocks and joins, docks, sorting, and a phone view that reads the board as a feed.', disc: ['Interaction', 'Engineering'] },
      { name: 'Real time', status: 'In closed beta', what: 'Boards and comments in Firestore, files in Storage, presence and pointers in the Realtime Database.', disc: ['Engineering'] },
      { name: 'Server', status: 'In closed beta', what: 'Cloud Functions for the API, the feedback board, app connections and Clink MCP.', disc: ['Engineering', 'Service design'] },
      { name: 'Feedback structure', status: 'In closed beta', what: 'A dialog on every board. Each post lands as a card on a board of our own, linked to the board it came from.', disc: ['Service design', 'Interaction'] },
      { name: 'Beta access', status: 'In closed beta', what: 'Tester sign-in, caps for everyone together, and analytics to see what is used.', disc: ['Service design', 'Engineering'] },
      { name: 'Explainer film and drawings', status: 'Published', what: 'Two films and a set of drawings, made from the product’s own pieces in one marker ink.', disc: ['Visual'] }
    ],
    blueprint: {
      steps: ['Start', 'Invite', 'Work', 'Feed back', 'Return'],
      evidence: ['A template', 'The board’s link', 'Blocks, comments, chat', 'Give feedback dialog', 'What’s new'],
      user: ['Starts a board from a template', 'Brings teammates in as editors', 'Adds drafts, splits tasks, talks in place', 'Sends a suggestion or a bug', 'Comes back after a weekend'],
      front: ['A to-do list, progress and a calendar, set up', 'Who is here, and where they point', 'Docks, sections and sort keep it readable', 'A thank-you, and the post is on its way', 'What changed, and who changed it'],
      back: ['The board is created', 'Tester sign-in lets them in', 'Presence and pointers, live', 'The post lands as a card on our feedback board', 'A teammate reviews; I redesign'],
      support: ['Firestore', 'Caps for everyone together', 'Storage, Realtime Database', 'Cloud Functions; no email or account detail written in', 'PostHog usage logs'],
      note: 'The service as it runs in the closed beta. Lanes follow the standard blueprint: what the person does, what they see, and what happens out of view.[[5]]'
    }
  },

  kpi: {
    title: 'What people did, <span class="soft">not what they said.</span>',
    lede: 'The closed beta is read two ways. Feedback says what testers think; usage says what they do. Each finding ends in a decision for the next round.',
    rowsNote: 'Closed beta, since November 2026',
    rows: [
      { name: 'Active users', metric: 'On real boards in the closed beta', value: '20+', result: 'active users', status: 'Running', tone: 'info' },
      { name: 'Feedback', metric: 'Sent from inside the product', value: '30+', result: 'pieces, each landing on our own feedback board', status: 'Running', tone: 'info' },
      { name: 'Drag or press', metric: 'Share of adds made by dragging', value: '~60%', result: '22 people added blocks over two weeks, in the PostHog logs', status: 'Bet held', tone: 'met' },
      { name: 'Retention', metric: 'Coming back to a board', result: 'Still low, as it tends to be for a dashboard app until it is part of a team’s routine.', status: 'Open', tone: 'open' }
    ],
    decisions: [
      { from: 'Test', found: 'About 60% of adds were dragged, a modest lead over the button.', title: 'Keep drag and drop at the centre', body: 'A press still adds a block for anyone who prefers it.' },
      { from: 'Beta', found: 'Praise landed on the edgeless canvas and the docks. The friction was in learning them.', title: 'Solve it as a design problem', body: 'Both bets stay. Shipped in the beta: docks that fold to the one nearest the view.' },
      { from: 'Retention', found: 'Hypothesis: Clink sits apart from the apps teams already use.', title: 'One-click import', body: 'App connectors made easier, so work comes in from those apps in one click.' },
      { from: 'Retention', found: 'Hypothesis: getting a productive output out of a board is hard.', title: 'Export, asked first', body: 'A survey on which outputs people need, then export formats built from the answers.' }
    ],
    cta: 'See how Clink was built'
  }
};
