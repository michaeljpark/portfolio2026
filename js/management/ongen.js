/* OnGen, read as a delivery record. Every date, role and figure here is from the case study (ongenoverview.html). */
window.MX_DATA = {
  hero: {
    meta: ['Project management', 'Solo thesis', 'Sep 2025 to May 2026'],
    title: 'Seven phases, <span class="soft">and a decision written after each one.</span>',
    lede: 'OnGen, read as a delivery record: a nine-month solo thesis run on a hypothesis-led plan, with each phase set up before the build and closed with what was found and what was decided.',
    chain: [
      'Hypothesis first, build second.',
      'Seven phases across nine months.',
      'Solo, consulted on a schedule.',
      'Four matrices and a service map.',
      'From the sources to the logs.',
      'Three KPIs, set before the test.'
    ]
  },

  method: {
    title: 'Every step had a hypothesis <span class="soft">before anything was built.</span>',
    lede: 'Each of the four journey steps had a hypothesis, a survey question and a target metric before the build started. Consent was tested first, because that is where people were most likely to drop off.[[3]]',
    phases: [
      { when: 'September to October 2025', did: 'Four positioning matrices compared radio platforms, and a service map set out 14 entities and 17 relations.' },
      { when: 'January to February 2026', did: 'Three low-fidelity concepts, five journey maps and three personas. The Gate 5 critique moved the direction to community and local culture.' },
      { when: 'February to April 2026', did: 'A web app with a local AI server, built while the concept survey ran in March.' },
      { when: 'May 2026', did: 'GradEX 111, from 6 to 10 May: a working web app on the exhibition floor, with 408 sessions logged in Firebase.' }
    ],
    models: [
      { key: 'dd', role: 'Structure', name: 'Double Diamond', def: 'Open up on the problem and narrow to a definition, then open up on answers and narrow to what is delivered.[[1]]', here: 'The problem space closed at the Gate 5 critique in February. The solution space closed on the exhibition floor in May.' },
      { key: 'sprint', role: 'Pace', name: 'Sprint', def: 'A fixed length of work, a month or less, towards one goal and closed by a review.[[2]]', here: 'Seven phases, each closed with a finding and a decision. Five peers and two faculty reviewed the direction at Gate 5.' },
      { key: 'lean', role: 'Proof', name: 'Lean', def: 'Build the smallest thing that can be tested, measure what happens, and learn from it before building more.[[3]]', here: 'One hypothesis, one survey question and one target metric for each journey step, then a pilot, a survey and a field test.' }
    ],
    tools: [
      ['Figma', 'The design system'],
      ['GitHub', 'Code and versions'],
      ['Microsoft Excel', 'Survey and log tables'],
      ['Microsoft PowerPoint', 'Critique reviews'],
      ['Firebase', 'An event log of every interaction']
    ]
  },

  plan: {
    title: 'Nine months, <span class="soft">seven phases.</span>',
    lede: 'September 2025 to May 2026. Phases the thesis dates as winter 2026 are placed in January and February.',
    chartTitle: 'Research phases', chartNote: 'As run, in months',
    axis: ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'],
    lanes: [
      { name: 'Discovery', phase: 0, span: [0, 2], said: 'September to October 2025' },
      { name: 'Pilot 1', phase: 1, span: [4, 2], said: 'winter 2026' },
      { name: 'Direction', phase: 1, span: [5, 1], said: 'winter 2026' },
      { name: 'Gate 5 critique', phase: 1, span: [5, 1], said: 'February 2026' },
      { name: 'Concept survey', phase: 2, span: [6, 1], said: '11 to 25 March 2026' },
      { name: 'Build', phase: 2, span: [5, 3], said: 'February to April 2026' },
      { name: 'GradEX 111', phase: 3, span: [8, 1], said: '6 to 10 May 2026' }
    ],
    note: 'The build ran from February to April because the glasses platform was not yet open to developers. The answer was a web app with a local AI server.'
  },

  roles: {
    title: 'Solo delivery, <span class="soft">consulted on a schedule.</span>',
    lede: 'One name sits under responsible and accountable on every row. The column worth reading is who was consulted, and when their answer changed the plan.[[4]]',
    scope: 'Project RACI',
    parties: [
      { k: 'MP', name: 'Michael J. Park', role: 'Solo: product and experience design, research, prototyping' },
      { k: 'FC', name: 'Alexander Manu, Bernard Dietz', role: 'Faculty critique' },
      { k: 'PR', name: 'Peers', role: 'Five, at the Gate 5 critique' },
      { k: 'PT', name: 'Participants', role: 'Pilot 1 users; 22 in the concept survey' },
      { k: 'VS', name: 'Visitors', role: '147 users at GradEX 111' }
    ],
    rows: [
      { task: 'Discovery and research plan', cells: ['AR', '', '', '', ''] },
      { task: 'Pilot 1 usability test', cells: ['AR', '', '', 'C', ''] },
      { task: 'Gate 5 critique', cells: ['AR', 'C', 'C', '', ''] },
      { task: 'Concept survey', cells: ['AR', '', '', 'C', ''] },
      { task: 'Build: web app, AI server, logging', cells: ['AR', '', '', '', ''] },
      { task: 'GradEX 111 field test', cells: ['AR', '', '', '', 'C'] }
    ],
    note: 'Roles as the case study records them. The research followed TCPS 2 ethics, and the survey had 22 consenting participants.'
  },

  analysis: {
    title: 'Four positioning matrices, <span class="soft">then a map of the whole service.</span>',
    lede: 'Discovery compared radio platforms by delivery, revenue and intelligence, then set the service out as 14 entities and 17 relations. The inputs and outputs of each layer were mapped before the build started.',
    frame: [
      ['Frameworks', 'Business model canvas, MECE, VRIO, BCG, and four positioning matrices across platform, delivery, revenue and intelligence.'],
      ['Research methods', 'Journey mapping, a hypothesis-led plan, a concept survey, a pre-pilot peer review, usability testing with SUS, and qualitative interview coding.'],
      ['Synthesis', 'Five journey maps of cognitive load, emotion and motivation, and three personas.']
    ]
  },

  service: {
    title: 'Three service layers, <span class="soft">from the region down to one listener.</span>',
    lede: 'Regional data feeds a shared community stream, and the same engine narrows it down to personal shows. The blueprint follows one personal show from the connection card to the log.',
    mix: [
      { name: 'Sources and consent', status: 'Working prototype', what: 'Calendar, mail, AI chats and place. With consent, only the summary a show needs is passed on.', disc: ['Service design', 'Interaction'] },
      { name: 'Python server', status: 'Working prototype', what: 'Runs the local AI and hands each show’s sources on.', disc: ['Engineering'] },
      { name: 'Prompter', status: 'Working prototype', what: 'Turns each corner into spoken lines sized to its minutes.', disc: ['Service design', 'Engineering'] },
      { name: 'AI APIs', status: 'Working prototype', what: 'Generate the script, the host’s voice and the music bed.', disc: ['Engineering'] },
      { name: 'Web app', status: 'Field-tested at GradEX 111', what: 'The phone app: timetable, program editor, player and mode dial.', disc: ['Interaction', 'Visual'] },
      { name: 'Firebase', status: 'Field-tested at GradEX 111', what: 'Stores shows and logs each interaction for analysis.', disc: ['Engineering', 'Research'] }
    ],
    blueprint: {
      steps: ['Connect', 'Schedule', 'Generate', 'Listen', 'Refresh'],
      evidence: ['Connection card', 'Timetable', 'Generate key', 'Player, Now Playing panel', 'Out-of-date mark'],
      user: ['Switches each source on or off', 'Reads the day as a radio schedule', 'Presses Generate, or edits a show’s corners', 'Listens between plans', 'Generates the show again'],
      front: ['Only connected sources reach the show', 'A show fitted to each gap, music in between', 'The only key that glows', 'The script, highlighted word by word', 'The show asks to be generated again'],
      back: ['With consent, only a summary is passed on', 'Shows placed at their air time', 'The prompter sizes each corner to its minutes', 'AI APIs voice the host', 'A changed source marks the show out of date'],
      support: ['Calendar, mail, AI chats, place', 'Regional feed: news, transit, weather, events', 'Local Python server', 'The listener’s own music service', 'Firebase event logs'],
      note: 'The service as the working prototype runs it. Lanes follow the standard blueprint: what the person does, what they see, and what happens out of view.[[5]]'
    }
  },

  kpi: {
    title: 'Three KPIs set before the test, <span class="soft">about listening, not screen time.</span>',
    lede: 'Each KPI has a long-term target and a baseline for a graduation pilot. The GradEX data covers two of them, and one stays open.',
    rowsNote: 'Targets from the thesis report',
    rows: [
      { name: 'Habit formation', metric: '7-day return rate', target: '30%', baseline: '20%', result: 'Not measurable within a short exhibition run. Visitors averaged 2.8 sessions each.', status: 'Open', tone: 'open' },
      { name: 'Listening depth', metric: 'Background listen per session', target: '15 min', baseline: '8 min', value: '35.6 s', result: 'median session. Most visitors sampled shows rather than listening through.', status: 'Below', tone: 'below' },
      { name: 'Active interaction', metric: 'Interactions per session', target: '3+', baseline: '1.5', value: '4.76 of 7', result: 'touchpoints used in Pilot 1. Not counted per session at GradEX.', status: 'Met in Pilot 1', tone: 'met' },
      { name: 'Usability', metric: 'System Usability Scale, Pilot 1', target: '68', targetLabel: 'Average', value: '73', result: 'above the average score', status: 'Above average', tone: 'met' }
    ],
    decisions: [
      { from: 'Pilot 1', found: 'The lowest SUS item was ease of use, at 7.18 of 10.', title: 'Make features easier to reach', body: 'In Pilot 2, improve what exists rather than add new features.' },
      { from: 'Gate 5 critique', found: 'A community-level platform would be a stronger test than personal audio journaling.', title: 'Pivot to community and local culture', body: 'Host the OCAD design community as a live AI radio.' },
      { from: 'Concept survey', found: 'Comfort with data collection averaged 3.00 of 5.', title: 'Design for trust', body: 'Clear consent copy, and visible control over which sources a show can use.' },
      { from: 'Build', found: 'The glasses platform was not yet open to developers.', title: 'Build a web app', body: 'A local AI server, with every interaction logged in Firebase.' },
      { from: 'GradEX 111', found: '47.7% of users left within 30 seconds in the first four days.', title: 'Start the first show sooner', body: 'And move sign-in earlier: registered users stayed about 20 times longer.' }
    ],
    cta: 'Read the field research'
  }
};
