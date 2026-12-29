/* TokenTrust, read as a pitch. Rendered by js/strategy.js.
   External figures carry a [[n]] marker that points at refs[n-1]. Anything marked own is first-party, from the case study itself. */
window.SX_DATA = {
  hero: {
    meta: ['Strategic foresight', 'AI data governance', '2026'],
    x: 'AI companies’ data use is opaque.',
    o: 'Knowledge has a price. <span class="soft">AI companies should buy it fairly.</span>',
    lede: 'Twelve weeks of team research, read as a pitch. It starts from the distance between using AI and trusting it, follows the market forming around data, and ends at the one right the law leaves out.',
    chain: [
      'Use is ahead of trust, and chats are training data.',
      'Data has a price. It is paid to platforms, not to people.',
      'Consent, labels, licences, meters: four partial answers.',
      'The provider has to want it. The regulator sets the floor.',
      'Three components, one loop.'
    ]
  },

  signal: {
    insight: 'People keep using AI, and are the last to see the bill.',
    photo: { src: 'assets/images/tokentrust-poster.webp', w: 2400, h: 800, alt: 'A TokenTrust poster on a stone wall above a blue bench: the wordmark beside the line “AI usage, made visible.”' },
    title: 'Use is ahead of trust. <span class="soft">The chats are the training data.</span>',
    lede: 'Three findings set the ground. People have adopted AI faster than they have come to trust it, what they type is used to train the next model by default, and in Canada that is the thing they worry about most.',
    cards: [
      { v: '66%', label: 'of people use AI regularly. Fewer than half are willing to trust it.',
        viz: { unit: '%', max: 100, rows: [{ l: 'Use it', v: 66 }, { l: 'Trust it', v: 46, hot: true }] },
        so: '70% say AI regulation is needed. The study covers 48,000 people in 47 countries.', src: [1] },
      { v: '6 of 6', label: 'leading US AI developers use what people type into their chatbots to train models by default.',
        so: 'A Stanford study of their privacy policies found that some keep the data indefinitely, and that the documentation makes a person’s rights hard to work out.', src: [2] },
      { v: '88%', label: 'of Canadians are concerned about their personal information being used to train AI.',
        viz: { unit: '%', max: 100, rows: [{ l: 'Concerned', v: 88 }, { l: 'Extremely', v: 42, hot: true }] },
        so: 'Fewer than half, 40%, think businesses respect their privacy rights.', src: [3] }
    ]
  },

  weak: {
    insight: 'The price is already in a contract. The author did not sign it.',
    title: 'Data already has a price. <span class="soft">It is paid to platforms, not to people.</span>',
    lede: 'A market for the data that trains and feeds AI is forming in plain sight. It has prices, meters and budgets. What it does not have is a line for the person who typed.',
    items: [
      { tag: 'Market price', title: 'Training data is bought by the year.',
        body: 'Reddit licenses its users’ posts to Google for a reported $60 million a year.[[5]] The people who wrote the posts are not a party to the deal.', src: [5] },
      { tag: 'Metering', title: 'Use is starting to be paid for at the request.',
        body: 'Cloudflare’s Pay Per Crawl lets a site charge an AI crawler each time it fetches a page.[[6]] Its successor, Pay Per Use, pays when the content shapes an answer.[[7]]', src: [6, 7] },
      { tag: 'Unit of account', title: 'Tokens have become a budget line.',
        body: 'About one in five organizations say AI operating costs, token costs included, held back their use of AI in 2026.[[8]]', src: [8] },
      { tag: 'First-party', own: 'TokenTrust survey · Google Form, 24 February to 9 March 2026, n = 28',
        title: 'Most people said yes to being paid back.',
        body: '86% of respondents accepted the idea of a refund for the data they give AI, and 81% already saw a pricing problem before they heard the proposal.' }
    ],
    opportunity: {
      statement: 'Consent, access, correction and deletion are law. Getting the value back has no mechanism. That empty row is the opportunity.',
      must: [
        ['Data can be scored', 'A Data Quality Index: accuracy, completeness, consistency and freshness, with privacy as a gate outside the score.'],
        ['The refund can be seen', 'An itemised receipt for every use. A refund nobody can see might as well not exist.'],
        ['The value can move', 'Tokens that still count on another platform, so the price follows demand and not the issuer.']
      ]
    }
  },

  trend: {
    insight: 'Every answer protects or informs the person. None pays them.',
    title: 'Four partial answers. <span class="soft">None of them pays the person.</span>',
    lede: 'Law, labels, licences and meters each solve one part of the problem. Set side by side they show what is missing: a way to show where data goes, put a price on it, pay the person and carry that value somewhere else.',
    criteria: ['Shows where data goes', 'Puts a price on it', 'Pays the person', 'Moves across platforms'],
    cases: [
      { name: 'Consent and control', examples: 'GDPR rights, privacy settings, opt-outs',
        proves: 'Law can guarantee access, correction, deletion and withdrawal.',
        gap: 'Nothing in it returns value. A person can leave, and cannot be paid.', marks: [1, 0, 0, 1] },
      { name: 'Transparency labels', examples: 'App privacy labels, model cards, per-prompt footprint figures',
        proves: 'Disclosure can be standardised down to a card.',
        gap: 'It can be read and not acted on.', marks: [2, 0, 0, 0] },
      { name: 'Data licensing', examples: 'Reddit and Google',
        proves: 'Training data has a negotiated market price.[[5]]',
        gap: 'It is paid to the platform, not to the people who wrote the data.', marks: [0, 2, 0, 0] },
      { name: 'Metered access', examples: 'Cloudflare Pay Per Crawl, Pay Per Use',
        proves: 'Use can be measured and paid for at the level of a single request.[[6]]',
        gap: 'It is for publishers with a domain, not for a person in a chat window.', marks: [1, 2, 0, 1] }
    ],
    ours: { name: 'TokenTrust', marks: [2, 2, 2, 2] }
  },

  stake: {
    insight: 'It has to be worth more to AI companies than free data.',
    title: 'The provider has to want it. <span class="soft">The regulator sets the floor.</span>',
    lede: 'A refund only happens if an AI company issues it. So the map runs from the person typing, through the companies that use the data, to the partners who make the numbers provable and the regulators who decide what is allowed.',
    group: [
      { v: '46%', label: 'of people worldwide are willing to trust AI systems, while 66% use them regularly.', src: [1] },
      { v: '70%', label: 'of US consumers worry about data privacy and security, up from 60% in a year.', src: [4] },
      { v: '86%', label: 'of survey respondents accepted the idea of being refunded for their data (n = 28).', own: 'TokenTrust survey, February to March 2026' }
    ],
    map: {
      center: { label: 'TokenTrust', sub: 'Receipt layer' },
      layers: [
        { id: 'core', name: 'People', hint: 'Give the data', nodes: [
          { id: 'user', label: 'AI user', role: 'Types into an assistant every day and sees none of the cost, the destination or the return.',
            needs: 'A receipt: what it cost, where it went, what comes back.', offers: 'Consented, higher-quality data.', influence: 2, interest: 3,
            stat: { v: '88%', l: 'of Canadians are concerned about their information being used to train AI', ref: 3 } },
          { id: 'subscriber', label: 'Paying subscriber', role: 'Pays a monthly plan and is still the one supplying the data.',
            needs: 'Unused value returned, shown as a number.', influence: 2, interest: 3 },
          { id: 'cautious', label: 'Privacy-first user', role: 'Wants a level, not a switch: some things shared, some never.',
            needs: 'One privacy setting that applies at every provider.', influence: 1, interest: 3 }
        ] },
        { id: 'direct', name: 'AI firms', hint: 'Use the data', nodes: [
          { id: 'providers', label: 'Model providers', role: 'OpenAI, Anthropic and Google: the three services the team audited.',
            needs: 'Consented, high-quality data, and a defensible way to obtain it.', offers: 'Tokens and model access.', influence: 3, interest: 2,
            stat: { v: '6 of 6', l: 'leading US developers train on user chats by default', ref: 2 } },
          { id: 'routers', label: 'Aggregators', role: 'Services that route one account to many models, where a cross-platform token would be tested first.',
            influence: 2, interest: 2 },
          { id: 'dpo', label: 'Compliance and DPO', role: 'The people inside an AI company who answer for consent, retention and audit.',
            needs: 'An auditable trail for every use of personal data.', influence: 2, interest: 3 }
        ] },
        { id: 'enable', name: 'Partners', hint: 'Make it provable', nodes: [
          { id: 'identity', label: 'Identity provider', role: 'Sign-in and consent records that hold across platforms.', influence: 2, interest: 1 },
          { id: 'auditors', label: 'Auditors', role: 'An independent check on the Data Quality Index and the Data Credit rating.', influence: 2, interest: 2 },
          { id: 'labellers', label: 'Data labellers', role: 'The human feedback behind the models, paid as little as $1.32 an hour in the team’s audit.',
            influence: 1, interest: 2 }
        ] },
        { id: 'context', name: 'Rules', hint: 'Regulators set the floor', nodes: [
          { id: 'opc', label: 'Privacy regulator', role: 'The Office of the Privacy Commissioner enforces PIPEDA, the floor the first pilot stands on.', influence: 3, interest: 3,
            stat: { v: '40%', l: 'of Canadians think businesses respect their privacy rights', ref: 3 } },
          { id: 'fintrac', label: 'FINTRAC', role: 'A token that can be redeemed sits close to money, which is why FINTRAC is on the team’s regulator map.',
            influence: 3, interest: 2 },
          { id: 'ised', label: 'ISED', role: 'Leads federal policy on AI and data.', influence: 2, interest: 2 },
          { id: 'eu', label: 'EU rules', role: 'GDPR set the four data rights the project starts from.', influence: 2, interest: 1 }
        ] }
      ],
      links: [
        { from: 'user', to: 'providers', label: 'prompts and files', kind: 'data' },
        { from: 'providers', to: 'user', label: 'tokens back', kind: 'money' },
        { from: 'routers', to: 'user', label: 'one balance, many models', kind: 'value' },
        { from: 'identity', to: 'user', label: 'consent record', kind: 'data' },
        { from: 'dpo', to: 'providers', label: 'audit trail', kind: 'data' },
        { from: 'auditors', to: 'dpo', label: 'DQI and Data Credit', kind: 'data' },
        { from: 'labellers', to: 'providers', label: 'human feedback', kind: 'value' },
        { from: 'opc', to: 'dpo', label: 'PIPEDA', kind: 'rule' },
        { from: 'fintrac', to: 'providers', label: 'redeemable value', kind: 'rule' }
      ]
    }
  },

  solution: {
    insight: 'The receipt matters more than the amount.',
    photo: { src: 'assets/images/tokentrust-ipad.webp', w: 1800, h: 900, alt: 'An iPad on an aeroplane tray table shows the TokenTrust dashboard: 2.47M tokens, a Data Quality Index of 82 and 1.60M returned in 30 days' },
    title: 'Three components, one loop.',
    lede: 'Paying people for data was never a technical problem. Nobody had agreed how to measure the thing being paid for. TokenTrust builds the measurement, then the refund, then a counterweight for the company side.',
    moves: [
      { from: 'Signal', signal: 'Use is ahead of trust', title: 'Data flow, shown',
        body: 'Destination and usage are kept apart on every contribution, so a person can see where it went and what it was used for.' },
      { from: 'Signal', signal: 'Chats are training data by default', title: 'A slider, not a switch',
        body: 'One privacy level, set once and applied at every token source.' },
      { from: 'Weak signal', signal: 'Data already has a price', title: 'Data Quality Index and Reward Token',
        body: 'Contributed data is scored, priced and paid back in tokens, with a line-by-line receipt.' },
      { from: 'Weak signal', signal: 'Platforms are paid, people are not', title: 'Data Credit',
        body: 'A trust rating for companies, so the enterprise side is held to its end of the deal.' }
    ],
    proof: [
      { v: '86%', label: 'accepted the idea of being paid back (n = 28)' },
      { v: '81%', label: 'already saw a pricing problem in AI' },
      { v: '6', label: 'audit axes across three AI services, every card cited' },
      { v: '3', label: 'pricing models prototyped on one refund principle' }
    ],
    horizons: [
      ['Now', 'A framework and a working MVP', 'Three components, three journeys from lo-fi to hi-fi, and three pricing models, published with full documentation.'],
      ['Next', 'One service, end to end', 'A single AI service under Canadian privacy law, where a refund can be calculated, shown and paid.'],
      ['Later', 'Value that moves', 'Interplatform tokens: siloed units in one framework, priced by demand rather than by whoever issued them.']
    ],
    open: [
      ['The survey is small.', '28 answers through a Google Form show direction, not proof. The next test needs a real refund in front of real users.'],
      ['A refund can confuse.', 'One respondent said it might make usage harder to follow. Trust is earned in the receipt, not in the promise.']
    ],
    cta: 'Read the service design'
  },

  refs: [
    { short: 'KPMG and University of Melbourne, 2025', pub: 'KPMG International and the University of Melbourne', title: 'Trust, attitudes and use of artificial intelligence: A global study 2025', date: '2025',
      url: 'https://kpmg.com/xx/en/our-insights/ai-and-technology/trust-attitudes-and-use-of-ai.html' },
    { short: 'Stanford HAI, 2025', pub: 'Stanford Institute for Human-Centered AI', title: 'Be Careful What You Tell Your AI Chatbot', date: '15 October 2025',
      url: 'https://hai.stanford.edu/news/be-careful-what-you-tell-your-ai-chatbot' },
    { short: 'Privacy Commissioner of Canada, 2025', pub: 'Office of the Privacy Commissioner of Canada', title: '2024-25 Public Opinion Research on Privacy Issues: survey of Canadians', date: 'March 2025',
      url: 'https://www.priv.gc.ca/en/opc-actions-and-decisions/research/explore-privacy-research/2025/por_ca_2024-25/' },
    { short: 'Deloitte, 2025', pub: 'Deloitte', title: '2025 Connected Consumer survey', date: 'September 2025',
      url: 'https://www.deloitte.com/us/en/insights/industry/telecommunications/connectivity-mobile-trends-survey.html' },
    { short: 'Columbia Journalism Review, 2025', pub: 'Columbia Journalism Review', title: 'Reddit Is Winning the AI Game', date: '2 October 2025',
      url: 'https://cjr.org/analysis/reddit-winning-ai-licensing-deals-openai-google-gemini-answers-rsl.php' },
    { short: 'Cloudflare, 2025', pub: 'Cloudflare', title: 'Introducing pay per crawl: enabling content owners to charge AI crawlers for access', date: '1 July 2025',
      url: 'https://blog.cloudflare.com/introducing-pay-per-crawl/' },
    { short: 'Cloudflare, 2026', pub: 'Cloudflare', title: 'Pay Per Use: when AI uses your work, you should get paid', date: '2026',
      url: 'https://blog.cloudflare.com/pay-per-use/' },
    { short: 'McKinsey, 2026', pub: 'McKinsey & Company', title: 'The state of AI in 2026: On the road to ROI', date: '2026',
      url: 'https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai' }
  ]
};
