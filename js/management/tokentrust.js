/* TokenTrust, read as a delivery record. Every date, role and figure here is from the case study (tokentrust.html). */
window.MX_DATA = {
  hero: {
    meta: ['Project management', 'Team of five', '2026'],
    title: 'Five people, twelve weeks, <span class="soft">one argument held in one place.</span>',
    lede: 'TokenTrust, read as a delivery record: how the question was framed, how the research was split across five people, who owned what, and what I would re-sequence.',
    chain: [
      'Double Diamond for structure, time-boxed blocks for pace, lean for proof.',
      'Seven work blocks across twelve weeks.',
      'One owner per outcome, research in parallel.',
      'Three audit objects, six axes, one unit.',
      'Three components, mapped front to back.',
      'One question, put to 28 people.'
    ]
  },

  method: {
    title: 'Diverge twice, converge twice, <span class="soft">and test before the pitch.</span>',
    lede: 'The Double Diamond set the order of the work, time-boxed blocks set its pace, and a lean test put the idea in front of people before the pitch was written.[[1]]',
    phases: [
      { when: 'Weeks 1 to 6', did: 'Desk research split four ways, across three AI services and six audit axes. Every card carried a citation and its finder’s initials.' },
      { when: 'Weeks 5 to 8', did: 'Synthesis turned the findings back toward the person typing, and set one working question and three moves.' },
      { when: 'Weeks 7 to 12', did: 'Three components and three journeys, from low to high fidelity, with a 14-day survey running beside the prototype.' },
      { when: 'Weeks 11 and 12', did: 'The pitch and the film. The framework is now published as a live site with its full documentation.' }
    ],
    models: [
      { key: 'dd', role: 'Structure', name: 'Double Diamond', def: 'Open up on the problem and narrow to a definition, then open up on answers and narrow to what is delivered.[[1]]', here: 'The first diamond closed on one working question. The second closed on a pitch.' },
      { key: 'sprint', role: 'Pace', name: 'Sprint', def: 'A fixed length of work, a month or less, towards one goal and closed by a review.[[2]]', here: 'Seven work blocks across twelve weeks, with advisor critique brought in at checkpoints along the way, not as sign-off at the end.' },
      { key: 'lean', role: 'Proof', name: 'Lean', def: 'Build the smallest thing that can be tested, measure what happens, and learn from it before building more.[[3]]', here: 'A Google Form put the problem and the idea to 28 people in weeks seven to nine, before the pitch.' }
    ],
    tools: [
      ['Figma', 'Flows, wireframes and screens'],
      ['GitHub', 'The live site and its versions'],
      ['Microsoft Excel', 'Plans and research tables'],
      ['Microsoft PowerPoint', 'Checkpoint reviews and the pitch']
    ]
  },

  plan: {
    title: 'Seven blocks, twelve weeks, <span class="soft">two I would move.</span>',
    lede: 'The plan as it ran, from 8 January to 2 April 2026. Framing and desk research opened together, synthesis overlapped both, and the prototype ran through the second half.',
    chartTitle: 'Twelve-week plan', chartNote: 'As run, in weeks',
    axis: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8', 'W9', 'W10', 'W11', 'W12'],
    lanes: [
      { name: 'Framing', phase: 0, span: [0, 2], said: 'weeks 1 to 2' },
      { name: 'Desk research', phase: 0, span: [0, 6], said: 'weeks 1 to 6' },
      { name: 'Regulatory map', phase: 0, span: [6, 2], said: 'weeks 7 to 8' },
      { name: 'Synthesis', phase: 1, span: [4, 4], said: 'weeks 5 to 8' },
      { name: 'Survey', phase: 2, span: [47 / 7, 2], said: '24 February to 9 March, weeks 7 to 9' },
      { name: 'Prototype', phase: 2, span: [6, 6], said: 'weeks 7 to 12' },
      { name: 'Pitch and film', phase: 3, span: [10, 2], said: 'weeks 11 to 12' }
    ],
    note: 'The regulatory map is discovery work that started in week seven, later than it should have. Next time it starts in week one, beside the desk research, and the survey runs a week earlier.'
  },

  roles: {
    title: 'One owner per outcome, <span class="soft">four researchers in parallel.</span>',
    lede: 'Two researchers took primary desk research and two came in for a second pass. I kept the framework and the argument, so making the pieces agree was my job. Every row has exactly one accountable name.[[4]]',
    scope: 'Project RACI',
    parties: [
      { k: 'MP', name: 'Michael J. Park', role: 'Team lead, industrial design' },
      { k: 'EJ', name: 'Elsie Jang', role: 'Researcher, graphic design' },
      { k: 'JH', name: 'Jaehong Hwang', role: 'Researcher, graphic design' },
      { k: 'JC', name: 'Jaidyn Congreves', role: 'Second researcher, graphic design' },
      { k: 'BM', name: 'Bryan Machado', role: 'Second researcher, industrial design' },
      { k: 'AD', name: 'Alexander Manu, Mahnoor Hasan', role: 'Advisors' }
    ],
    rows: [
      { task: 'Question, unit and boundary', cells: ['AR', 'C', 'C', 'C', 'C', ''] },
      { task: 'Primary desk research', cells: ['A', 'R', 'R', '', '', ''] },
      { task: 'Second pass on open axes', cells: ['A', '', '', 'R', 'R', ''] },
      { task: 'Synthesis and framework', cells: ['AR', '', '', '', '', 'C'] },
      { task: 'Interface rules and flows', cells: ['AR', '', '', '', '', ''] },
      { task: 'Layouts, visuals and film', cells: ['A', 'R', 'R', 'R', '', ''] },
      { task: 'Pitch', cells: ['AR', '', '', '', '', ''] }
    ],
    note: 'Roles as the case study records them. Partway through I redrew who owned what, and the project ran steady to the end.'
  },

  analysis: {
    title: 'Give the research a shape <span class="soft">before it starts.</span>',
    lede: 'Before anyone looked for a number, the team agreed what was being audited, in what unit, and where the audit stopped. That is what let four people research in parallel and still land on one argument.',
    frame: [
      ['Three audit objects', 'ChatGPT, Claude and Gemini: the same job in three corporate shapes, so what each company chooses separates from what is built into the category.'],
      ['One unit of analysis', 'A ladder from one median text prompt to a system-level effect, so every statistic sat on the same scale and none stayed an anecdote.'],
      ['Six axes, stated boundary', 'Six axes of findings, with a written list of what was audited and what was left out on purpose.'],
      ['Evidence standard', 'Evidence had to kill the idea or force it to get specific. A secondhand figure was traced to its original paper before it went in the deck.']
    ]
  },

  service: {
    title: 'Three components, <span class="soft">one loop.</span>',
    lede: 'I kept the service to three parts, because with any more the team could not explain it in one pass. The blueprint follows one contribution from consent to the point where its value moves between platforms.',
    mix: [
      { name: 'Data Quality Index', status: 'The exchange rate · specified', what: 'Scores contributed data on accuracy, completeness, consistency and freshness. Privacy sits outside the score as a gate.', disc: ['Service design', 'Research'] },
      { name: 'Reward Token', status: 'The refund · specified', what: 'Contribute data and get tokens back to spend on the service. This is what closes the loop.', disc: ['Service design', 'Interaction'] },
      { name: 'Data Credit', status: 'The counterweight · specified', what: 'A trust rating for companies, added last to hold the enterprise side to its end of the deal.', disc: ['Service design'] },
      { name: 'Refund receipt', status: 'Interface · prototyped', what: 'A line-by-line receipt, because the Data Quality Index has to be legible.', disc: ['Interaction', 'Visual'] },
      { name: 'Consent and data flow', status: 'Interface · prototyped', what: 'A privacy slider, not a switch, and a data flow that keeps destination and usage apart.', disc: ['Interaction', 'Visual'] },
      { name: 'Three pricing models', status: 'Interface · prototyped', what: 'Feature-focused, flexible and interplatform. Each tests whether the refund principle holds up commercially.', disc: ['Service design', 'Interaction'] }
    ],
    blueprint: {
      steps: ['Consent', 'Contribute', 'Score', 'Refund', 'Move'],
      evidence: ['Privacy slider', 'A prompt in an AI service', 'Data flow view', 'Refund receipt', 'Token sources'],
      user: ['Sets one privacy level', 'Uses the AI service as usual', 'Sees where the data goes and how it is used', 'Gets tokens back, and spends them', 'Carries the value to another platform'],
      front: ['One level, applied at every token source', 'Shown apart: destination, and usage', 'The score is legible, line by line', 'Every use itemised on the receipt', 'One balance across connected providers'],
      back: ['Privacy is a gate: when it trips, nothing goes out', 'Rewards are consent-based, so each step can be audited', 'Accuracy, completeness, consistency, freshness', 'Reward Token priced by the index', 'Siloed units pulled into one framework'],
      support: ['Canadian privacy law as the floor', 'Each provider’s own data policy', 'Data Quality Index', 'Data Credit, a trust rating for companies', 'PIPEDA, FINTRAC and CBPR, mapped'],
      note: 'The service as designed. TokenTrust is a framework, not a shipped product. Lanes follow the standard blueprint: what the person does, what they see, and what happens out of view.[[5]]'
    }
  },

  kpi: {
    title: 'One question, <span class="soft">put to 28 people.</span>',
    lede: 'TokenTrust is a framework, not a shipped product, so its impact so far is in whom it convinced. The survey asked the question the team set out with: if data has value, would people accept being paid for it?',
    rowsNote: 'Google Form, 24 February to 9 March 2026',
    rows: [
      { name: 'Idea acceptance', metric: 'Accept a refund for the data they give AI', value: '86%', result: 'of the people who answered', status: 'Held', tone: 'met' },
      { name: 'Problem recognition', metric: 'Already saw a pricing problem in AI', value: '81%', result: 'before they heard what TokenTrust proposes', status: 'Held', tone: 'met' },
      { name: 'Sample', metric: 'Answers collected', value: '28', result: 'over 14 days, in weeks seven to nine', status: 'Small sample', tone: 'info' },
      { name: 'Remaining doubt', metric: 'From the open answers', result: 'Whether people can see what happens to their data, and whether a refund makes usage harder to follow.', status: 'Open', tone: 'open' }
    ],
    decisions: [
      { from: 'Scope', found: 'Plenty of work already says AI companies take too much.', title: 'Ask what it would take to pay someone', body: 'A moral argument became a measurement problem, and everything after followed from that.' },
      { from: 'Team', found: 'The project began as a campaign.', title: 'Redraw who owned what', body: 'With the roles reset, the team went past a campaign to an MVP that works.' },
      { from: 'System', found: 'Nothing held the enterprise side to its end of the deal.', title: 'Add Data Credit last', body: 'A trust rating for companies, as the counterweight to the refund.' },
      { from: 'Plan', found: 'The regulatory map arrived after the framework it should have shaped.', title: 'Start it in week one next time', body: 'Regulatory constraints then shape the framework instead of arriving after it.' }
    ],
    cta: 'Read the service design'
  }
};
