/* microbank, read as a pitch. Rendered by js/strategy.js.
   External figures carry a [[n]] marker that points at refs[n-1]. Anything marked own is first-party, from the case study itself. */
window.SX_DATA = {
  hero: {
    meta: ['Strategic foresight', 'Shared money, Canada', '2026'],
    x: 'Shared spending lacks access to financial data.',
    o: 'Spending grows and tangles. Co‑accounting and co‑payment have not moved. <span class="soft">microbank is the answer.</span>',
    lede: 'microbank, read as a pitch. It follows how Canadians already move money between friends, what the new banking law changes, and why the product never holds a dollar.',
    chain: [
      'Bank-to-bank transfers are mainstream. Shared living is growing.',
      'Open banking became law. The reading layer is still missing.',
      'Trackers do not pay. Wallets do not cross the border.',
      'The people who guard the rails have to say yes.',
      'Track it, settle it, keep it in view.'
    ]
  },

  signal: {
    insight: 'Paying back is solved. Working out who owes what is not.',
    title: 'People already settle by transfer. <span class="soft">More of what they spend is shared.</span>',
    lede: 'Three shifts make shared money an everyday problem in Canada: the rail people use with each other is mainstream, more households share costs with people who are not family, and budgets are tight enough that small amounts matter.',
    cards: [
      { v: '1.6B', label: 'Interac e-Transfer transactions in 2025, up from 1.4 billion the year before.',
        viz: { unit: 'B', max: 1.8, rows: [{ l: '2024', v: 1.4 }, { l: '2025', v: 1.6, hot: true }] },
        so: 'Online transfers were the fastest-growing way to pay in Canada from 2020 to 2024, and cash is now 11% of payment volume.[[7]]', src: [1, 2, 7] },
      { v: '+54%', label: 'more roommate households in 2021 than in 2001: the fastest-growing household type in Canada.',
        viz: { unit: '%', max: 30, rows: [{ l: 'Aged 20 to 34, with roommates', v: 15, hot: true }] },
        so: 'Rent, bills and groceries are increasingly split with someone who is not family.', src: [3] },
      { v: '55%', label: 'of Gen Zs have put off a major life decision because of money.',
        viz: { unit: '%', max: 100, rows: [{ l: 'Gen Z', v: 55, hot: true }, { l: 'Millennials', v: 52 }] },
        so: 'Cost of living has been the top concern of both generations for five years running.', src: [4] }
    ]
  },

  weak: {
    insight: 'The demand arrived before the law did.',
    title: 'The rails are opening. <span class="soft">The reading layer is still missing.</span>',
    lede: 'In two years Canada wrote open banking into law and opened its main transfer service to non-banks. Neither change has reached the Home Screen yet, which is where this group looks.',
    items: [
      { tag: 'Regulation', title: 'Open banking became law.',
        body: 'The Consumer-Driven Banking Act received Royal Assent in March 2026, with the Bank of Canada as supervisor.[[5]] Secure data sharing is expected to begin in 2027.[[6]]', src: [5, 6] },
      { tag: 'Unmet demand', title: 'Nine million Canadians already share bank data the risky way.',
        body: 'They hand their online banking password to a third-party app. The Act is written to replace that practice with supervised, consent-based connections.[[5]]', src: [5] },
      { tag: 'Access', title: 'e-Transfer opened to non-banks.',
        body: 'Payment service providers registered under the Retail Payment Activities Act can now apply to join the Interac e-Transfer service directly. Requests for money through the business service rose 81% in a year.[[1]]', src: [1] },
      { tag: 'First-party', own: 'Interview with a former bank security engineer, 17 November 2026',
        title: 'A bank’s security side is already tracking the idea.',
        body: 'Concepts around access to account information are on banks’ radar. Security is what keeps them out of development. The need is not in question, and the objection is specific enough to design for.' }
    ],
    opportunity: {
      statement: 'A co-accounting layer that never holds the money: it remembers who paid, settles on the rails people already trust, and keeps the balance where they already look.',
      must: [
        ['No custody', 'Every transfer is handed to Interac e-Transfer. microbank works out the amounts and steps back.'],
        ['No credentials', 'Read-only, consent-based connections, renewed every 12 months as the Act requires.'],
        ['No login to read', 'The balance sits on the Home Screen and the Lock Screen, behind Face ID when it matters.']
      ]
    }
  },

  trend: {
    insight: 'One side remembers, the other pays. Nothing joins them.',
    photo: { src: 'assets/images/finboard-before.webp', w: 2016, h: 672, alt: 'An iPhone on black shows a bank app’s widget: a single balance and the day’s chart' },
    title: 'Trackers do not pay. <span class="soft">Wallets do not cross the border.</span>',
    lede: 'Account-to-account payments are gaining ground worldwide.[[8]] The products built around shared money each solve half of it: some remember, some pay, and none of them puts the answer where a person glances.',
    criteria: ['Tracks who paid', 'Settles bank to bank', 'Reads at a glance', 'Works across banks'],
    cases: [
      { name: 'Split trackers', examples: 'Splitwise, Tricount',
        proves: 'Groups will log shared costs if the arithmetic is done for them.',
        gap: 'The paying happens in another app, and the balance stays inside this one.', marks: [2, 0, 0, 2] },
      { name: 'Wallet groups', examples: 'Venmo Groups, Cash App Pools',
        proves: 'Payment apps see group money as the next feature to own.',
        gap: 'Built on US wallets that are not offered in Canada, and settled inside the wallet instead of the bank.', marks: [2, 1, 0, 1] },
      { name: 'Bank transfers', examples: 'Interac e-Transfer, Request Money',
        proves: 'Canadians already settle with each other directly from their bank.[[1]]',
        gap: 'No memory. Each request stands alone, with no record of the trip it belonged to.', marks: [0, 2, 0, 2] },
      { name: 'Bank app widgets', examples: 'Quick-balance widgets',
        proves: 'A glanceable money surface is already on the Home Screen.',
        gap: 'Balance only, one bank at a time, and nothing shared.', marks: [0, 0, 2, 0] }
    ],
    ours: { name: 'microbank', marks: [2, 2, 2, 2] }
  },

  stake: {
    insight: 'The objection is about where data goes, so it can be designed for.',
    photo: { src: 'assets/images/finboard-glance.webp', w: 1461, h: 487, alt: 'A young man in a black beanie and hoodie, a backpack on one shoulder, reads his phone against a lime backdrop' },
    title: 'The people who guard the rails have to say yes.',
    lede: 'microbank is for early-career adults who share costs. It only works if the people who guard the rails can say yes, so they sit on the map with the friends who owe each other money.',
    group: [
      { v: '+54%', label: 'growth in roommate households, 2001 to 2021.', src: [3] },
      { v: '15%', label: 'of Canadians in their 20s and early 30s lived with roommates in 2021.', src: [3] },
      { v: '55%', label: 'of Gen Zs have delayed a major life decision for financial reasons.', src: [4] }
    ],
    map: {
      center: { label: 'microbank', sub: 'Shared board' },
      layers: [
        { id: 'core', name: 'Group', hint: 'Shares the cost', nodes: [
          { id: 'payer', label: 'The one who paid', role: 'Covers the bill first and carries the group until it settles.',
            needs: 'To be paid back without having to ask twice.', offers: 'The receipts, and the first entry on the board.', influence: 3, interest: 3 },
          { id: 'ower', label: 'The one who owes', role: 'Means to pay and loses track of how much.',
            needs: 'One clear amount and a way to send it.', offers: 'The settlement, and the confirmation that closes it.', influence: 2, interest: 3 },
          { id: 'roommates', label: 'Roommates', role: 'A household that splits rent, bills and groceries every month.',
            needs: 'A board that stays open between months.', influence: 2, interest: 3,
            stat: { v: '+54%', l: 'more roommate households, 2001 to 2021', ref: 3 } },
          { id: 'invited', label: 'Invited friend', role: 'Shares the cost before joining. Sits on the board with a waiting mark.',
            needs: 'A reason to join: the amount, already worked out.', influence: 1, interest: 2 }
        ] },
        { id: 'direct', name: 'Rails', hint: 'Moves the money', nodes: [
          { id: 'interac', label: 'Interac e-Transfer', role: 'The bank-to-bank rail Canadians already use with each other. microbank hands every transfer to it and never holds the money.',
            offers: 'Settlement people already trust.', influence: 3, interest: 2,
            stat: { v: '1.6B', l: 'e-Transfer transactions in 2025', ref: 1 } },
          { id: 'banks', label: 'The person’s bank', role: 'Where the money sits. Autodeposit or a security question decides how a transfer lands.',
            needs: 'No shared passwords and no screen scraping.', influence: 3, interest: 1 },
          { id: 'msg', label: 'Text and email', role: 'How a request arrives, and the proof that a transfer landed.', influence: 1, interest: 1 }
        ] },
        { id: 'enable', name: 'Platform', hint: 'Makes it glanceable', nodes: [
          { id: 'ios', label: 'iOS surfaces', role: 'WidgetKit, Live Activities and the Lock Screen, where the balance is read.',
            needs: 'Widgets that respect refresh limits and privacy on a visible screen.', influence: 3, interest: 1 },
          { id: 'scan', label: 'Receipt scan', role: 'Reads the shop, the date and the total off a photo.', influence: 1, interest: 1 },
          { id: 'wcag', label: 'WCAG 2.2 AA', role: 'The contrast and size standard every text layer on the widgets is measured against.',
            influence: 2, interest: 2 }
        ] },
        { id: 'context', name: 'Rules', hint: 'Sets the limits', nodes: [
          { id: 'boc', label: 'Bank of Canada', role: 'Supervises consumer-driven banking and keeps the public registry of accredited participants.',
            influence: 3, interest: 2, stat: { v: '2027', l: 'expected start of secure data sharing under the Act', ref: 6 } },
          { id: 'finance', label: 'Finance Canada', role: 'Wrote the Consumer-Driven Banking Act and its regulations.',
            influence: 3, interest: 1, stat: { v: '9M', l: 'Canadians share bank credentials through screen scraping today', ref: 5 } },
          { id: 'security', label: 'Bank security', role: 'The interview’s objection: account data leaving the bank app is a security question first.',
            needs: 'Proof of where the data goes once it leaves.', influence: 3, interest: 2 },
          { id: 'aoda', label: 'AODA', role: 'Ontario’s accessibility law. WCAG AA is its bar for public-facing digital services.',
            influence: 2, interest: 2 }
        ] }
      ],
      links: [
        { from: 'payer', to: 'ower', label: 'requests', kind: 'money' },
        { from: 'ower', to: 'interac', label: 'sends', kind: 'money' },
        { from: 'interac', to: 'payer', label: 'deposits', kind: 'money' },
        { from: 'banks', to: 'interac', label: 'settles', kind: 'money' },
        { from: 'invited', to: 'payer', label: 'joins from an invite', kind: 'value' },
        { from: 'ios', to: 'payer', label: 'balance at a glance', kind: 'data' },
        { from: 'scan', to: 'payer', label: 'receipt to board', kind: 'data' },
        { from: 'boc', to: 'banks', label: 'accredits', kind: 'rule' },
        { from: 'finance', to: 'boc', label: 'the Act', kind: 'rule' },
        { from: 'aoda', to: 'wcag', label: 'sets the bar', kind: 'rule' }
      ]
    }
  },

  solution: {
    insight: 'A widget is read in one second, at arm’s length.',
    photo: { src: 'assets/images/finboard-hall.webp', w: 1800, h: 600, alt: 'A microbank title slide, “Co-accounting, at a glance”, fills a large screen above a stage in a dark auditorium' },
    title: 'Track it, settle it, <span class="soft">keep it in view.</span>',
    lede: 'microbank is three parts, and each one answers a signal. It grew out of finboard, a banking widget concept, after an interview showed that waiting for banks to open their data was the weakest part of the plan.',
    moves: [
      { from: 'Signal', signal: 'More of what people spend is shared', title: 'Track',
        body: 'Every cost goes on a shared board, typed in or scanned from a receipt, while the trip is still happening.' },
      { from: 'Signal', signal: 'People already settle by e-Transfer', title: 'Settle',
        body: 'A closed board works out the fewest transfers that clear it and hands each one to Interac e-Transfer.' },
      { from: 'Signal', signal: 'Tight budgets, small amounts', title: 'Glance',
        body: 'Widgets read the balance, the day’s spending and the latest deposit on the Home Screen, with no login.' },
      { from: 'Weak signal', signal: 'Open banking is law, and security decides the pace', title: 'Designed for consent',
        body: 'Read-only connections, renewed every 12 months, and a summary that stays locked until Face ID confirms who is looking.' }
    ],
    proof: [
      { v: '3', label: 'surfaces designed: Home Screen, Lock Screen and Dynamic Island' },
      { v: '224', label: 'text layers measured for contrast against WCAG 2.2 AA' },
      { v: '105', label: 'of them below 4.5:1 before the redesign' },
      { v: '1', label: 'interview from inside a bank’s security side, which reshaped the product' }
    ],
    horizons: [
      ['Now', 'A live iOS prototype', 'Boards, settlement and widgets, every tap working in HTML, with the widget set audited layer by layer.'],
      ['Next', 'The same audit on the app', 'The app screens go through the contrast and touch-target measure the widgets already passed.'],
      ['Later', 'Many banks, one view', 'Consent-based connections across banks once data sharing opens, and the same measured widgets offered to banks themselves.']
    ],
    open: [
      ['The app screens are not audited yet.', 'The first pass covered the finboard screens and the rebuilt widgets. The three tabs have not been measured.'],
      ['Others set the limits.', 'Security, iOS rules for widgets and Live Activities, and each bank’s own policy decide which spending data can leave a bank app.']
    ],
    cta: 'Read the design and audit'
  },

  refs: [
    { short: 'Interac, 2025', pub: 'Interac Corp.', title: '2025 Corporate Year in Review', date: '2026',
      url: 'https://www.interac.ca/en/company/about/corporate-year-in-review/' },
    { short: 'Interac, 2024', pub: 'Interac Corp.', title: '2024 Corporate Year in Review', date: '2025',
      url: 'https://www.interac.ca/en/company/about/corporate-year-in-review/2024-corporate-year-in-review/' },
    { short: 'Statistics Canada, 2022', pub: 'Statistics Canada', title: 'The Daily: Home alone: More persons living solo than ever before, but roomies the fastest growing household type', date: '13 July 2022',
      url: 'https://www150.statcan.gc.ca/n1/daily-quotidien/220713/dq220713a-eng.htm' },
    { short: 'Deloitte, 2026', pub: 'Deloitte Global', title: '2026 Gen Z and Millennial Survey', date: '13 May 2026',
      url: 'https://www.deloitte.com/global/en/about/press-room/deloitte-2026-gen-z-and-millennial-survey' },
    { short: 'Canada Gazette, 2026', pub: 'Government of Canada, Department of Finance', title: 'Consumer-Driven Banking Regulations. Canada Gazette, Part I, Volume 160, Number 26', date: '27 June 2026',
      url: 'https://gazette.gc.ca/rp-pr/p1/2026/2026-06-27/html/reg3-eng.html' },
    { short: 'Osler, 2026', pub: 'Osler, Hoskin & Harcourt LLP', title: 'Open banking in Canada: the framework is in place, the work begins now', date: '2 December 2026',
      url: 'https://www.osler.com/en/insights/reports/2026-osler-legal-outlook/open-banking-in-canada-the-framework-is-in-place-the-work-begins-now/' },
    { short: 'Payments Canada, 2025', pub: 'Payments Canada', title: 'Canadian Payment Methods and Trends Report 2025', date: '2 October 2025',
      url: 'https://www.payments.ca/insights/research/canada-reaches-122-trillion-payment-transactions-2024-credit-cards-accounting-1-3' },
    { short: 'McKinsey, 2025', pub: 'McKinsey & Company', title: 'The 2025 McKinsey Global Payments Report: Competing systems, contested outcomes', date: '26 September 2025',
      url: 'https://www.mckinsey.com/industries/financial-services/our-insights/global-payments-report' }
  ]
};
