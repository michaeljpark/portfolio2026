/* OnGen Radio, read as a pitch. Rendered by js/strategy.js.
   External figures carry a [[n]] marker that points at refs[n-1]. Anything marked own is first-party, from the case study itself. */
window.SX_DATA = {
  hero: {
    meta: ['Strategic foresight', 'Ambient AI audio', '2026'],
    x: 'AI summarises your day and assists you.',
    o: 'Background, native audio AI speaks to you, “in your own language.”',
    lede: 'My thesis project, read as a pitch. It starts from how people already listen, follows what AI assistants have begun to do, and ends at a radio written from one person’s day.',
    chain: [
      'Listening is a daily habit. AI is becoming a source.',
      'Assistants have started to speak first.',
      'The pieces exist. The schedule that joins them is missing.',
      'The listener gives the data, so the listener holds the switch.',
      'A show shaped by the listener’s own day.'
    ]
  },

  signal: {
    insight: 'The time is already there, and a screen is no use in it.',
    photo: { src: 'assets/images/ongen-context.webp', w: 2172, h: 724, alt: 'An iPhone between two floating white earbuds, playing a corner of an OnGen show as its script scrolls' },
    title: 'Listening is a habit. AI is becoming a source. <span class="soft">Trust is the price of entry.</span>',
    lede: 'Three things are already true before OnGen exists: people listen while their hands are busy, the young are turning to AI for information, and almost everyone is uneasy about what AI does with their data.',
    cards: [
      { v: '55%', label: 'of Americans aged 12 and over listen to podcasts every month, the highest share on record.[[1]]',
        viz: { unit: ' min', rows: [{ l: 'Canada', v: 26.7 }, { l: 'Toronto', v: 34.9, hot: true }] },
        so: 'The average Canadian commute is 26.7 minutes each way, and four in five commuters make it in a car.[[2]]', src: [1, 2] },
      { v: '15%', label: 'of under-25s use an AI chatbot to get the news every week, twice the rate of adults overall.',
        viz: { unit: '%', max: 40, rows: [{ l: 'Under 25', v: 15, hot: true }, { l: 'All adults', v: 7 }] },
        so: 'Four in ten people say they sometimes or often avoid the news. More sources is not what they are asking for.', src: [3] },
      { v: '70%', label: 'of US consumers worry about data privacy and security, up from 60% a year earlier.[[4]]',
        viz: { unit: '%', max: 100, rows: [{ l: '2024', v: 60 }, { l: '2025', v: 70, hot: true }] },
        so: 'In Canada, 83% are concerned about their privacy when they use AI tools.[[5]]', src: [4, 5] }
    ]
  },

  weak: {
    insight: 'Assistants now come to you, but as something to read.',
    title: 'Assistants have started to speak first.',
    lede: 'These signals are small and recent. Together they describe an assistant that comes to you, in a voice, on a device already in the room, which is what the thesis proposed in 2025.',
    items: [
      { tag: 'Proactive AI', title: 'The assistant now starts the conversation.',
        body: 'In September 2025 OpenAI launched Pulse: ChatGPT researches overnight from a person’s chats, calendar and mail, and has a set of updates waiting in the morning.[[6]] They arrive as cards to read.', src: [6] },
      { tag: 'Synthetic voice', title: 'AI voices are already in the podcast feed.',
        body: '22% of US weekly podcast listeners have heard a podcast narrated by an AI voice.[[7]]', src: [7] },
      { tag: 'Ambient device', title: 'The speaker is already in the room.',
        body: 'Smart speaker ownership reached an estimated 39% of Americans aged 12 and over in 2026, after four years flat near 35%.[[8]]',
        viz: { unit: '%', max: 60, rows: [{ l: '2025', v: 35 }, { l: '2026', v: 39, hot: true }] }, src: [8] },
      { tag: 'First-party', own: 'OnGen field test · Firebase logs, GradEX 111, May 2026',
        title: 'A third of visitors made a show of their own.',
        body: 'At GradEX 111, 34.6% of 147 visitors generated a personal podcast, and the people who signed in stayed about twenty times longer than guests.' }
    ],
    opportunity: {
      statement: 'Radio’s form with an assistant’s knowledge: a person’s own day, spoken to them between the things they already listen to.',
      must: [
        ['Consent is the interface', 'Each source is switched on by the listener, and only connected sources reach a show.'],
        ['The first show starts at once', 'Nearly half of visitors left within 30 seconds. Value has to arrive before setup.'],
        ['It lives where listening happens', 'Speakers and cars. The field test ruled out a headset.']
      ]
    }
  },

  trend: {
    insight: 'The missing piece is a schedule, not a model.',
    title: 'The pieces exist. <span class="soft">The schedule that joins them is missing.</span>',
    lede: 'Four kinds of product already prove parts of OnGen. Each stops one step short of a radio: something that comes to you, about your own day, hands-free, at the moment it fits.',
    criteria: ['Comes to you', 'About your day', 'Hands-free', 'Fits your schedule'],
    cases: [
      { name: 'AI music hosts', examples: 'Spotify DJ',
        proves: 'A synthetic host talking between songs is accepted by a mass audience.',
        gap: 'It talks about the music. It knows nothing about the listener’s day.', marks: [2, 0, 2, 0] },
      { name: 'Document to audio', examples: 'NotebookLM Audio Overviews',
        proves: 'People will listen to an AI-made show about their own material.',
        gap: 'It has to be asked, and handed the documents first.', marks: [0, 2, 2, 0] },
      { name: 'Proactive briefs', examples: 'ChatGPT Pulse',
        proves: 'An assistant can start from calendar and mail without being prompted.[[6]]',
        gap: 'The brief is a set of cards on a screen, read once in the morning.', marks: [2, 2, 0, 1] },
      { name: 'Voice assistants', examples: 'Alexa+, Google Home',
        proves: 'A speaker people already own can hold a conversation.',
        gap: 'It waits for a wake word. Nothing is on air until someone asks.', marks: [0, 1, 2, 0] }
    ],
    ours: { name: 'OnGen', marks: [2, 2, 2, 2] }
  },

  stake: {
    insight: 'People share their calendar when they can see the switch.',
    photo: { src: 'assets/images/ongen-gradex-show.webp', w: 1800, h: 600, alt: 'Visitors at the OnGen booth at GradEX 111 watch the app on a monitor while it is presented at a microphone', caption: 'The OnGen booth at GradEX 111, OCAD University, May 2026.' },
    title: 'The listener gives the data, <span class="soft">so the listener holds the switch.</span>',
    lede: 'OnGen only works if people let it read their calendar and mail. That puts the listener, the services that hold their data and the regulator on the same map as the product.',
    group: [
      { v: '26.7', unit: 'min', label: 'average commute in Canada, each way. In Toronto it is 34.9 minutes.', src: [2] },
      { v: '80.9%', label: 'of Canadian commuters travel by car, truck or van, with their hands and eyes busy.', src: [2] },
      { v: '64%', label: 'of concept survey respondents were aged 20 to 24, and 91% were students (n = 22).', own: 'OnGen concept survey, March 2026' }
    ],
    map: {
      center: { label: 'OnGen', sub: 'Personal radio' },
      layers: [
        { id: 'core', name: 'Listener', hint: 'Hear it between plans', nodes: [
          { id: 'commuter', label: 'Commuter', role: 'Hands and eyes busy for half an hour, twice a day.',
            needs: 'To know what comes next without looking.', offers: 'A daily listening slot.', influence: 2, interest: 3,
            stat: { v: '26.7 min', l: 'average commute in Canada, 34.9 in Toronto', ref: 2 } },
          { id: 'student', label: 'Student', role: 'The majority of the concept survey: 64% aged 20 to 24.',
            needs: 'Local information in one place.', offers: 'Early adoption and candid feedback.', influence: 1, interest: 3,
            stat: { v: '15%', l: 'of under-25s use AI chatbots for news each week', ref: 3 } },
          { id: 'team', label: 'Shared station', role: 'A group that wants to start the day knowing the same things. A GradEX visitor asked for it.',
            needs: 'One show a team can hear together.', offers: 'A second use beyond the single listener.', influence: 1, interest: 2 }
        ] },
        { id: 'direct', name: 'Sources', hint: 'What a show is written from', nodes: [
          { id: 'cal', label: 'Calendar and mail', role: 'The listener’s plans and inbox, connected through App Connector with consent.',
            needs: 'Scoped access that can be switched off.', offers: 'The listener’s own day.', influence: 3, interest: 1 },
          { id: 'chats', label: 'AI chats', role: 'What the listener has been working on with an assistant.',
            offers: 'Context no calendar holds.', influence: 2, interest: 1 },
          { id: 'music', label: 'Music service', role: 'The listener’s own streaming service plays between the shows.',
            needs: 'To stay the main thing being listened to.', offers: 'The bed OnGen sits inside.', influence: 3, interest: 2 },
          { id: 'local', label: 'Local data', role: 'Transit, weather, events and community news for the region.',
            offers: 'Regional context for every show.', influence: 2, interest: 2 }
        ] },
        { id: 'enable', name: 'Devices', hint: 'Where it plays', nodes: [
          { id: 'phone', label: 'Phone', role: 'The research prototype’s medium: the Dynamic Island, a Live Activity and Home Screen widgets.',
            influence: 2, interest: 2 },
          { id: 'speaker', label: 'Smart speaker', role: 'The next home for OnGen, after the field test showed AR was the wrong medium.',
            offers: 'A hands-free place already in the home.', influence: 3, interest: 2,
            stat: { v: '39%', l: 'of Americans 12+ own a smart speaker (2026)', ref: 8 } },
          { id: 'car', label: 'Car audio', role: 'Where most of the commute happens.', influence: 2, interest: 1,
            stat: { v: '80.9%', l: 'of Canadian commuters travel by car, truck or van', ref: 2 } },
          { id: 'models', label: 'AI providers', role: 'Script, voice and music generation, called through APIs.',
            offers: 'The host’s voice and the writing.', influence: 3, interest: 1 }
        ] },
        { id: 'context', name: 'Rules', hint: 'Sets the limits', nodes: [
          { id: 'opc', label: 'Privacy regulator', role: 'The Office of the Privacy Commissioner oversees how personal information is collected and used in Canada.',
            influence: 3, interest: 2, stat: { v: '83%', l: 'of Canadians are concerned about privacy when using AI tools', ref: 5 } },
          { id: 'crtc', label: 'Broadcast regulator', role: 'The CRTC regulates radio and online audio in Canada. Worth watching as personal audio grows.',
            influence: 2, interest: 1 },
          { id: 'ethics', label: 'Research ethics', role: 'TCPS 2 governed the surveys and the field test.', influence: 2, interest: 2 },
          { id: 'radio', label: 'Local radio', role: 'Still owns live, regional and hands-free. OnGen borrows its form.', influence: 2, interest: 2 }
        ] }
      ],
      links: [
        { from: 'cal', to: 'commuter', label: 'the day', kind: 'data' },
        { from: 'local', to: 'student', label: 'the region', kind: 'data' },
        { from: 'music', to: 'commuter', label: 'songs between shows', kind: 'value' },
        { from: 'speaker', to: 'team', label: 'one show for the room', kind: 'value' },
        { from: 'car', to: 'commuter', label: 'plays on the way', kind: 'value' },
        { from: 'models', to: 'phone', label: 'script and voice', kind: 'data' },
        { from: 'opc', to: 'cal', label: 'consent', kind: 'rule' },
        { from: 'ethics', to: 'student', label: 'research consent', kind: 'rule' },
        { from: 'commuter', to: 'team', label: 'shares a station', kind: 'value' }
      ]
    }
  },

  solution: {
    insight: 'The first show has to start before any setup.',
    photo: { src: 'assets/images/ongen-phone-hand.webp', w: 2172, h: 724, alt: 'A hand holds up an iPhone playing OnGen: the red Commute Briefing card at the top, the Now Playing corners in the middle and the App Connector below' },
    title: 'A Context Adaptive Model. <span class="soft">Every show is shaped by the listener’s day.</span>',
    lede: 'OnGen reads a person’s context and adapts each show to it: when it airs, how long it runs and what it covers. Each decision below answers one of the signals.',
    moves: [
      { from: 'Signal', signal: 'Listening happens with hands busy', title: 'Shows in the gaps',
        body: 'Each show is placed between meetings and commutes, sized to the gap, with the listener’s own music in between.' },
      { from: 'Signal', signal: 'AI is becoming a source', title: 'Four kinds of corner',
        body: 'Productivity, catch-up, reminders and local news, written from calendar, mail, AI chats and place.' },
      { from: 'Signal', signal: 'Trust is the price of entry', title: 'The connection card',
        body: 'Every source has its own switch, and a show is marked out of date when a source changes.' },
      { from: 'Weak signal', signal: 'The speaker is already in the room', title: 'Out of AR, into the home',
        body: 'The field test showed the value was in the voice. The next build targets devices like Amazon Alexa.' }
    ],
    proof: [
      { v: '408', label: 'sessions from 147 users at GradEX 111' },
      { v: '34.6%', label: 'of visitors generated a personal podcast' },
      { v: '73', label: 'SUS score in Pilot 1, against a 68 average' },
      { v: '20×', label: 'longer in the app for signed-in users than for guests' }
    ],
    horizons: [
      ['Now', 'A working web app, field-tested', 'Research prototype on a phone, 408 logged sessions, ACIDO 2026 finalist.'],
      ['Next', 'Sooner, and on a speaker', 'Start the first show before any setup, move sign-in earlier, and build for home devices.'],
      ['Later', 'A station a team can share', 'The three service layers in full: a regional information hub, community radio and personal radio.']
    ],
    open: [
      ['Listening depth is below target.', 'The median session was 35.6 seconds against an 8-minute baseline. Most visitors sampled a show and moved on.'],
      ['Habit has not been measured.', 'A seven-day return rate cannot be read from a five-day exhibition. It needs a longer pilot.']
    ],
    cta: 'Read the field research'
  },

  refs: [
    { short: 'Edison Research, 2025', pub: 'Edison Research', title: 'The Infinite Dial 2025', date: '20 March 2025',
      url: 'https://www.edisonresearch.com/the-infinite-dial-2025/' },
    { short: 'Statistics Canada, 2025', pub: 'Statistics Canada', title: 'The Daily: commuting to work, May 2025', date: '26 August 2025',
      url: 'https://www150.statcan.gc.ca/n1/daily-quotidien/250826/dq250826a-eng.htm' },
    { short: 'Reuters Institute, 2025', pub: 'Reuters Institute for the Study of Journalism, University of Oxford', title: 'Digital News Report 2025: executive summary', date: '17 June 2025',
      url: 'https://reutersinstitute.politics.ox.ac.uk/digital-news-report/2025/dnr-executive-summary' },
    { short: 'Deloitte, 2025', pub: 'Deloitte', title: '2025 Connected Consumer survey', date: 'September 2025',
      url: 'https://www.deloitte.com/us/en/insights/industry/telecommunications/connectivity-mobile-trends-survey.html' },
    { short: 'Privacy Commissioner of Canada, 2025', pub: 'Office of the Privacy Commissioner of Canada', title: '2024-25 Public Opinion Research on Privacy Issues: survey of Canadians', date: 'March 2025',
      url: 'https://www.priv.gc.ca/en/opc-actions-and-decisions/research/explore-privacy-research/2025/por_ca_2024-25/' },
    { short: 'OpenAI, 2025', pub: 'OpenAI', title: 'Introducing ChatGPT Pulse', date: '25 September 2025',
      url: 'https://openai.com/index/introducing-chatgpt-pulse/' },
    { short: 'Edison Research, 2025', pub: 'Edison Research', title: 'Is AI the Newest Talent in Podcast Narration?', date: '23 December 2025',
      url: 'https://www.edisonresearch.com/is-ai-the-newest-talent-in-podcast-narration/' },
    { short: 'Edison Research, 2026', pub: 'Edison Research at SSRS', title: 'The Infinite Dial 2026', date: 'March 2026',
      url: 'https://www.edisonresearch.com/wp-content/uploads/2026/03/The-Infinite-Dial-2026-Presentation.pdf' }
  ]
};
