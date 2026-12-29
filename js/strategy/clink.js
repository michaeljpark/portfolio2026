/* Clink, read as a pitch. Rendered by js/strategy.js.
   External figures carry a [[n]] marker that points at refs[n-1]. Anything marked own is first-party, from the case study itself. */
window.SX_DATA = {
  hero: {
    meta: ['Strategic foresight', 'Workspace for small teams', '2026'],
    x: 'Workplace apps are weak at communication and management.',
    o: 'People work with AI alone. <span class="soft">Clink brings the process and the result back.</span>',
    lede: 'Clink, read as a pitch. It starts from how much work now happens in a private chat with an AI, follows the protocol that lets a workspace receive it, and ends at the board I designed and built.',
    chain: [
      'Most people use AI at work, alone and on their own tools.',
      'AI agents are joining teams. Small ones are not set up for them.',
      'The canvas won. Wayfinding was left to the team.',
      'On a small team, the user, the buyer and the coordinator are one person.',
      'One board that people and their AI can both read.'
    ]
  },

  signal: {
    insight: 'The thinking happens in a private chat. The team only sees the answer.',
    title: 'People work with AI alone, <span class="soft">on tools the team never chose.</span>',
    lede: 'Three numbers describe the ground Clink stands on. Most knowledge workers now use AI, most of them on tools of their own, and the places a team shares were built before any of that.',
    cards: [
      { v: '78%', label: 'of people who use AI at work bring their own tools. In small and mid-sized companies it is 80%.',
        viz: { unit: '%', max: 100, rows: [{ l: 'Bring their own AI', v: 78, hot: true }, { l: 'Reluctant to say so', v: 52 }] },
        so: 'Three in four knowledge workers use AI at work, and half of those users are reluctant to admit using it for their most important tasks.', src: [7] },
      { v: '47%', label: 'of digital workers struggle to find the information they need to do their jobs.',
        viz: { unit: ' apps', rows: [{ l: '2019', v: 6 }, { l: '2022', v: 11, hot: true }] },
        so: 'The average desk worker went from 6 applications to 11 in three years.', src: [1] },
      { v: '275', unit: 'a day', label: 'interruptions from meetings, mail and chat for the average Microsoft 365 user: one every two minutes of the working day.',
        viz: { unit: '%', max: 100, rows: [{ l: 'Employees', v: 48, hot: true }, { l: 'Leaders', v: 52 }] },
        so: 'Nearly half of employees, and more than half of leaders, say their work feels chaotic and fragmented.', src: [2] }
    ]
  },

  weak: {
    insight: 'An agent is only as useful as the workspace it can read.',
    title: 'Agents are joining the team. <span class="soft">Small teams are not set up for them yet.</span>',
    lede: 'Weak signals are early and easy to dismiss. These point the same way: the next teammate reads the workspace through a protocol, and small teams are where that is least solved.',
    items: [
      { tag: 'Adoption gap', title: 'Large companies are scaling AI agents. Smaller ones are standing still.',
        body: 'In 2025, 62% of organizations were at least experimenting with AI agents.[[4]] A year later 40% of large enterprises report scaling them, up from 27%, while smaller organizations stay flat at 22%.[[5]]',
        viz: { unit: '%', max: 100, rows: [{ l: 'Large enterprises', v: 40, hot: true }, { l: 'Smaller organizations', v: 22 }] }, src: [4, 5] },
      { tag: 'Standard forming', title: 'One protocol now connects AI to tools.',
        body: 'The Model Context Protocol went from one company’s proposal to a Linux Foundation project in a year, with more than 10,000 published servers and support in ChatGPT, Claude, Gemini and Microsoft Copilot.[[6]]', src: [6] },
      { tag: 'First-party', own: 'Clink closed beta · feedback board and interviews, November to December 2026',
        title: 'A tester outside the target group named the same pain.',
        body: 'An engineer in the closed beta called figuring out where everything is the first problem, without being asked. Most of the 30+ pieces of feedback were requests for the next thing, not praise.' }
    ],
    opportunity: {
      statement: 'A shared board that can receive what people work out with AI: the result, and the process that led to it.',
      must: [
        ['The board explains itself', 'Structure is stated by the interface, not carried in the heads of the people who made it.'],
        ['Talk stays on the work', 'What was said and decided can be followed back from the card it was about.'],
        ['The board is legible to machines', 'An open protocol, so the team’s own AI can answer where things are.']
      ]
    }
  },

  trend: {
    insight: 'Every category stores work. None was built to receive work done with AI.',
    title: 'The canvas won. <span class="soft">Wayfinding was left to the team.</span>',
    lede: 'The tools small teams reach for today prove that people want one shared place for a project. Each category leaves the same gap: once the project grows, nobody is shown where to go.',
    criteria: ['Holds the work', 'Holds the tasks', 'Holds the talk', 'Shows the way'],
    cases: [
      { name: 'Infinite canvases', examples: 'Miro, FigJam, Apple Freeform',
        proves: 'Teams will put a whole project on one shared surface.',
        gap: 'An empty infinite board asks the team to invent its own structure before it can start.', marks: [2, 1, 1, 0] },
      { name: 'Docs and databases', examples: 'Notion, Coda',
        proves: 'One tool for notes, tasks and a wiki is an accepted trade.',
        gap: 'The overview is lost. Work sits inside pages inside pages.', marks: [2, 2, 1, 1] },
      { name: 'Task trackers', examples: 'Asana, Trello, Linear',
        proves: 'Stages and due dates keep a team moving.',
        gap: 'The files, the drafts and the reasons live somewhere else.', marks: [0, 2, 1, 1] },
      { name: 'Team chat', examples: 'Slack, Discord, group chats',
        proves: 'The conversation is where decisions actually get made.',
        gap: 'Decisions scroll away from the work they were about.', marks: [1, 0, 2, 0] }
    ],
    ours: { name: 'Clink', marks: [2, 2, 2, 2] }
  },

  stake: {
    insight: 'On a small team, whoever picks the tool also has to keep it tidy.',
    photo: { src: 'assets/images/clink-impact.webp', w: 1800, h: 600, alt: 'On a yellow backdrop, three people carry oversized cards onto a giant phone showing a Clink board' },
    title: 'On a small team, the user, the buyer and the coordinator are the same person.',
    lede: 'Clink is designed for teams too small to have a project manager. That changes who has to be convinced: the person who adopts the tool is also the one who has to keep it tidy.',
    group: [
      { v: '59.1%', label: 'of Canadian employer businesses have 1 to 4 employees.', src: [3] },
      { v: '46.6%', label: 'of Canada’s private-sector employees work for a small business: 5.8 million people.', src: [3] },
      { v: '20+', label: 'active users in the closed beta, on real boards: student teams and junior professionals.', own: 'Clink closed beta, November 2026' }
    ],
    map: {
      center: { label: 'Clink', sub: 'One board' },
      layers: [
        { id: 'core', name: 'Core', hint: 'On the board every day', nodes: [
          { id: 'lead', label: 'Team lead', role: 'Runs a small team without a project manager, and is usually doing the work as well.',
            needs: 'To see what changed and what is due without asking anyone.', offers: 'Brings the team in and sets the board’s structure.', influence: 3, interest: 3,
            stat: { v: '59.1%', l: 'of Canadian employer businesses have 1 to 4 employees', ref: 3 } },
          { id: 'member', label: 'Team member', role: 'Makes, comments and votes. Comes and goes through the week.',
            needs: 'To find the file, the task and the last decision quickly.', offers: 'The content: drafts, references and tasks.', influence: 2, interest: 3,
            stat: { v: '47%', l: 'of digital workers struggle to find the information they need', ref: 1 } },
          { id: 'student', label: 'Student team', role: 'A course or club project team, the first group Clink was built with.',
            needs: 'A board that is easy to start and still readable in week ten.', offers: 'Fast, honest feedback from real coursework.', influence: 2, interest: 3 }
        ] },
        { id: 'direct', name: 'Direct', hint: 'Joins from a link', nodes: [
          { id: 'client', label: 'Client or tutor', role: 'Joins a board to view and comment, without editing it.',
            needs: 'To give feedback where the work is.', offers: 'Decisions and sign-off.', influence: 3, interest: 2 },
          { id: 'newcomer', label: 'New joiner', role: 'Arrives mid-project without the team’s context.',
            needs: 'A board that explains itself.', offers: 'The real test of whether the structure is legible.', influence: 1, interest: 3 },
          { id: 'cnpt', label: 'CNPT', role: 'The consultancy that runs Clink as its own workflow tool and incubates it as a product.',
            needs: 'A product that works for teams who were not in the room.', offers: 'Daily use, funding and the feedback loop.', influence: 3, interest: 3 }
        ] },
        { id: 'enable', name: 'Enabling', hint: 'Where work already lives', nodes: [
          { id: 'apps', label: 'Connected apps', role: 'Google Drive, Notion, Figma and the other tools a team already uses. Connectors are on the roadmap.',
            needs: 'Import and export that adds to them instead of replacing them.', offers: 'The team’s existing files and habits.', influence: 2, interest: 1 },
          { id: 'ai', label: 'The team’s AI', role: 'An assistant the team already trusts, reading the board through Clink MCP.',
            needs: 'A structured, permissioned view of the board.', offers: 'Answers about the project for someone who was not there.', influence: 2, interest: 2,
            stat: { v: '10,000+', l: 'published MCP servers one year after the protocol launched', ref: 6 } },
          { id: 'infra', label: 'Firebase', role: 'The real-time database, storage and functions behind every board.',
            offers: 'Presence, sync and hosting.', influence: 2, interest: 1 }
        ] },
        { id: 'context', name: 'Context', hint: 'Sets the conditions', nodes: [
          { id: 'afterwork', label: 'Afterwork', role: 'The sister network for students and junior professionals that Clink grew out of.',
            offers: 'A first community of project teams.', influence: 2, interest: 2 },
          { id: 'incumbents', label: 'Canvas incumbents', role: 'Miro, FigJam and Notion set what a team expects a workspace to do.',
            influence: 3, interest: 1 },
          { id: 'privacy', label: 'Privacy law', role: 'PIPEDA governs what a Canadian service may keep about the people who use it. Feedback is stored with no email or account detail.',
            influence: 3, interest: 1 }
        ] }
      ],
      links: [
        { from: 'lead', to: 'member', label: 'assigns and reviews', kind: 'value' },
        { from: 'client', to: 'member', label: 'comments on drafts', kind: 'value' },
        { from: 'newcomer', to: 'lead', label: 'asks where things are', kind: 'value' },
        { from: 'apps', to: 'member', label: 'files in and out', kind: 'data' },
        { from: 'ai', to: 'newcomer', label: 'answers from the board', kind: 'data' },
        { from: 'cnpt', to: 'student', label: 'beta access', kind: 'value' },
        { from: 'afterwork', to: 'student', label: 'teams start here', kind: 'value' },
        { from: 'privacy', to: 'cnpt', label: 'data rules', kind: 'rule' },
        { from: 'incumbents', to: 'lead', label: 'sets expectations', kind: 'rule' }
      ]
    }
  },

  solution: {
    insight: 'People ask for the next thing. It is useful, and not yet a habit.',
    photo: { src: 'assets/images/clink-mockup.webp', w: 2400, h: 1200, alt: 'Two people in silhouette stand inside a phone’s screen, gesturing at a Clink board of notes, tables and docks, against a yellow backdrop' },
    title: 'One board, built around finding the way.',
    lede: 'Clink answers each signal with a product decision. Three are in the closed beta now. The fourth is in development.',
    moves: [
      { from: 'Signal', signal: '11 apps, and 47% cannot find what they need', title: 'Blocks',
        body: 'Notes, files, tasks, votes and calendars are all blocks on one surface, so a project has one address.' },
      { from: 'Signal', signal: 'An interruption every two minutes', title: 'Wayfinding',
        body: 'Docks, comments pinned to the work and What’s new, so catching up takes one look instead of a thread.' },
      { from: 'Signal', signal: 'No coordinator on a small team', title: 'Organizing',
        body: 'Sections, sorting, to-do lists and shared availability sit on the board, so coordinating is part of the workspace.' },
      { from: 'Weak signal', signal: 'Agents need a workspace they can read', title: 'Clink MCP',
        body: 'In development: the team connects an AI it already uses and asks it about the board, through an open protocol.' }
    ],
    proof: [
      { v: '20+', label: 'active users in the closed beta' },
      { v: '30+', label: 'pieces of feedback, sent from inside the product' },
      { v: '60%', label: 'of block adds were dragged, not pressed, in a two-week test with 22 people' },
      { v: '2', label: 'products from one project: Clink and Afterwork' }
    ],
    horizons: [
      ['Now', 'Closed beta, used daily', 'Clink runs as CNPT’s own workflow tool, with tester sign-in and a feedback board inside the product.'],
      ['Next', 'Your AI, on the board', 'Clink MCP, in development: a project that can be read by someone, or something, that was not in the room.'],
      ['Later', 'Work in, work out', 'On the roadmap: import from the apps teams already use, and export formats chosen from a survey of what people need to take away.']
    ],
    open: [
      ['Retention is still low.', 'A dashboard has to become part of a team’s routine before it is kept. Two hypotheses are being tested: it is cut off from other apps, and there is little to take away from a board.'],
      ['The two bets take learning.', 'Praise landed on the edgeless canvas and the docks. So did the friction. That is a design problem to solve, not a reason to drop them.']
    ],
    cta: 'See how Clink was built'
  },

  refs: [
    { short: 'Gartner, 2023', pub: 'Gartner', title: 'Gartner Survey Reveals 47% of Digital Workers Struggle to Find the Information Needed to Effectively Perform Their Jobs', date: '10 May 2023',
      url: 'https://www.gartner.com/en/newsroom/press-releases/2023-05-10-gartner-survey-reveals-47-percent-of-digital-workers-struggle-to-find-the-information-needed-to-effectively-perform-their-jobs' },
    { short: 'Microsoft, 2025', pub: 'Microsoft WorkLab', title: 'Breaking down the infinite workday. Work Trend Index Special Report', date: '17 June 2025',
      url: 'https://www.microsoft.com/en-us/worklab/work-trend-index/breaking-down-infinite-workday' },
    { short: 'ISED Canada, 2025', pub: 'Innovation, Science and Economic Development Canada', title: 'Key Small Business Statistics 2025', date: '2025',
      url: 'https://ised-isde.canada.ca/site/sme-research-statistics/en/node/439' },
    { short: 'McKinsey, 2025', pub: 'McKinsey & Company', title: 'The state of AI in 2025: Agents, innovation, and transformation', date: 'November 2025',
      url: 'https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai-2025' },
    { short: 'McKinsey, 2026', pub: 'McKinsey & Company', title: 'The state of AI in 2026: On the road to ROI', date: '2026',
      url: 'https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai' },
    { short: 'Linux Foundation, 2025', pub: 'The Linux Foundation', title: 'Linux Foundation Announces the Formation of the Agentic AI Foundation', date: '9 December 2025',
      url: 'https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation' },
    { short: 'Microsoft and LinkedIn, 2024', pub: 'Microsoft and LinkedIn', title: '2024 Work Trend Index Annual Report: AI at Work Is Here. Now Comes the Hard Part', date: '8 May 2024',
      url: 'https://www.microsoft.com/en-us/worklab/work-trend-index/ai-at-work-is-here-now-comes-the-hard-part' }
  ]
};
