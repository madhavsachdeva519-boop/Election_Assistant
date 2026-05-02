export const TIMELINE_PHASES = [
  {
    id: 1,
    icon: '📢',
    phase: 'Announcement',
    description:
      'The Election Commission of India publishes the full election schedule. The Model Code of Conduct (MCC) takes immediate effect — no new government schemes, policy announcements, or transfers of senior officials are allowed.',
    details: [
      'Full election schedule published by ECI',
      'Model Code of Conduct begins immediately',
      'No new government schemes or policy announcements allowed',
      'Senior official transfers may be restricted',
    ],
  },
  {
    id: 2,
    icon: '📝',
    phase: 'Nomination',
    description:
      'Candidates file nomination papers with the Returning Officer. A security deposit of ₹25,000 (general category) or ₹12,500 (SC/ST) is required. Candidates must publicly declare their assets, liabilities, and criminal record.',
    details: [
      'Candidates submit Form 2B nomination papers',
      'Security deposit of ₹25,000 required (₹12,500 for SC/ST)',
      'Mandatory public declaration of assets & criminal record',
      'Political parties issue election tickets and symbols',
    ],
  },
  {
    id: 3,
    icon: '🔎',
    phase: 'Scrutiny',
    description:
      'The Returning Officer examines all nomination papers carefully. Candidates must meet age (25+ for Lok Sabha), citizenship, and constituency residence requirements. Other candidates can raise valid formal objections.',
    details: [
      'Age (25+ for Lok Sabha), citizenship, residence verified',
      'Constituency residence requirement confirmed',
      'Other candidates can raise formal objections',
      'Returning Officer has authority to accept or reject nominations',
    ],
  },
  {
    id: 4,
    icon: '↩️',
    phase: 'Withdrawal',
    description:
      'Last date for candidates to voluntarily withdraw their nominations. Withdrawn candidates forfeit their security deposit. The final list of contesting candidates is officially published with allotted election symbols.',
    details: [
      'Candidates may withdraw before the deadline',
      'Withdrawn candidates forfeit security deposit',
      'Final list of contesting candidates officially released',
      'Election symbols officially allotted to all candidates',
    ],
  },
  {
    id: 5,
    icon: '📣',
    phase: 'Campaigning',
    description:
      'Active campaign period begins. Public rallies, door-to-door canvassing, and advertising are permitted. Strict spending limits apply (~₹95 lakh per Lok Sabha candidate). Campaigning stops 48 hours before polling — the mandatory silence period.',
    details: [
      'Public rallies, roadshows, door-to-door canvassing allowed',
      'Candidate spending limits strictly enforced',
      '48-hour silence period begins before polling day',
      'Exit polls banned until the final phase of voting ends',
    ],
  },
  {
    id: 6,
    icon: '🗳️',
    phase: 'Polling Day',
    description:
      'Eligible registered voters cast ballots at their assigned polling stations using Electronic Voting Machines (EVMs) and VVPAT machines. Polling officers verify identity and apply indelible ink. Polling hours: 7 AM to 6 PM.',
    details: [
      'Polling hours: 7 AM to 6 PM at all booths',
      'EVM + VVPAT used for secure, verifiable voting',
      'Central armed forces deployed for security',
      'Candidates\' election agents may observe the entire process',
    ],
  },
  {
    id: 7,
    icon: '🔢',
    phase: 'Vote Counting',
    description:
      'EVMs are transported under heavy security to designated counting centres. Postal ballots and ETPBS (Electronically Transmitted Postal Ballot System) votes are counted first, followed by EVM rounds — each round covering one polling station.',
    details: [
      'Counting at designated centres under strict security',
      'Postal and ETPBS ballots are counted first',
      'Results displayed and updated round by round publicly',
      'Candidates and election agents may observe counting',
    ],
  },
  {
    id: 8,
    icon: '🏆',
    phase: 'Results & Formation',
    description:
      'Winning candidates are declared by the Returning Officer. The party or alliance winning a majority of seats (272+ in Lok Sabha) forms the government. The President invites the majority leader to be sworn in as Prime Minister.',
    details: [
      'Returning Officer officially declares the winner per constituency',
      'Simple majority per constituency required to win a seat',
      '272+ Lok Sabha seats needed to form a national majority government',
      'President/Governor invites majority leader to form government',
    ],
  },
]
