/**
 * Single source of truth for every number, section and rhetorical device
 * shown on the page. All figures come from the written assignment and its
 * cited sources (see `references`).
 */

export type SectionId =
  | 'thesis'
  | 'context'
  | 'service'
  | 'rates'
  | 'currency'
  | 'security'
  | 'realistic'
  | 'ratio'
  | 'close'
  | 'logic'
  | 'sources';

export interface Section {
  id: SectionId;
  /** Short label used in the side index and the timer. */
  label: string;
  /** Planned speaking time in seconds (0 for appendix sections). */
  seconds: number;
  /** Speaker notes: the paragraph of the speech delivered on this section. */
  notes: string;
}

export const SPEECH_SECONDS = 300;

export const sections: readonly Section[] = [
  {
    id: 'thesis',
    label: 'The ask',
    seconds: 25,
    notes:
      'On March 12, 2035, the Republic of Armenia needs to make a payment of $750,000,000 in London. That’s the date when the Republic of Armenia must pay back the investors who bought the fifth Eurobond. Within the next 10 years, that’s the only major payment Armenia must make. In that time, I am asking for your support in cutting Armenia’s international debt by 50% by the year 2036.',
  },
  {
    id: 'context',
    label: 'The number',
    seconds: 35,
    notes:
      'When we hear the word debt we usually see a number on the news. Here is that number in context. In 2018 Armenia’s general debt stood at about $6.5 billion. By the middle of 2026, it grew to $14.6 billion. In 2025, the international debt of Armenia, meaning debt owed to foreign banks and institutions stood at $7 billion.',
  },
  {
    id: 'service',
    label: 'The cost',
    seconds: 35,
    notes:
      'In 2026 the Armenian state budget has allocated 423,124,000,000 drams for debt service. The entire state budget for the years 2026 education, science, culture, sport and youth stood at 422.9 billion drams. Again, check those 2 numbers. Interests on debt consume as much of the state budget as all expenditures on education and sciences combined.',
  },
  {
    id: 'rates',
    label: 'The price',
    seconds: 30,
    notes:
      'Debt comes at a cost, and that cost continues to grow. In 2021, Armenia borrowed at a rate of about 3.9%. In 2025, it was 7.1%. The higher the rate, the more a country becomes enslaved to the lending market. A country in such condition can hardly set its own terms.',
  },
  {
    id: 'currency',
    label: 'The risk',
    seconds: 35,
    notes:
      'There is also a less apparent danger with foreign debt. The Central Bank of Armenia collects taxes in Armenian drams, but repays foreign loans in dollars and euros. Debt in foreign currency is similar to taking out a mortgage in a foreign currency. You sleep soundly as long as the exchange rate stays the same. A drop in the local currency makes the debt more expensive. If the country’s economy is stagnant, the Ministry of Finance assumes the risk. Based on the 2025b document of the Ministry of Finance of the RA, at least 40% of government debt should be in local currency.',
  },
  {
    id: 'security',
    label: 'The stakes',
    seconds: 30,
    notes:
      'For Armenia, having the ability to borrow is a question of national security. The country is a small state in a hard neighborhood and Armenians know the neighborhood best. The lessons of the disasters of 1988 (earthquake) and 2020 (war) are that not all dangers strike when your credit rating is good. Good credit ratings lead to lower borrowing costs. Prudent debt management strengthens a country’s credit worthiness.',
  },
  {
    id: 'realistic',
    label: 'The plan',
    seconds: 40,
    notes:
      'Is the goal realistic? The government expects revenues of about 10 billion dollars in 2027. Retiring 350 million would mean the government has about a 3.5 percent budget deficit. The first half of 2026 revenues grew 14.7 percent, and the budget closed with a surplus of 67.3 billion drams. Deficits do not need to be miracles. Each time a foreign loan or bond is repaid, the government can use growing revenues to repay a portion instead of rolling over the full amount. The Finance Minister has already said he wants the public debt to be under 45 percent of GDP. My proposal gives a time limit to that goal.',
  },
  {
    id: 'ratio',
    label: 'The objection',
    seconds: 35,
    notes:
      'Some people say the burden has already been alleviated. In 2017 public debt was at 59 percent of GDP and in 2025 it was at 49 percent. A growing economy can afford more, and that is why a ratio is included, but a ratio can not pay back a bond holder. A falling ratio is because GDP grew and the debt measured in dollars more than doubled. The years 2025 to 2035 will see many good years to pay back debt. The government has its best opportunity to pay back debt when it earns the most. A government that borrows the most when it earns the most is robbing the next generation.',
  },
  {
    id: 'close',
    label: 'The call',
    seconds: 35,
    notes:
      'A lot of responsibility is thrown on the government. But a lot of responsibility is also thrown on the people. Let us not throw on our children a burden they never signed for. Let us not hand them a budget with interest payments greater than all other payments. Let us hand them a Country with less debt and more property. Either Armenia will manage its debt, or its debt will manage Armenia.',
  },
  {
    id: 'logic',
    label: 'Logic map',
    seconds: 0,
    notes:
      'Appendix for the instructor: the argument’s logical structure, the rhetorical devices used and the balance of appeals.',
  },
  {
    id: 'sources',
    label: 'Sources',
    seconds: 0,
    notes: 'Appendix: references in APA style.',
  },
];

/** Key figures quoted in the speech. Money in USD unless noted. */
export const figures = {
  eurobond: {
    amountUsd: 750_000_000,
    /** Maturity date of the fifth Eurobond, payable in London. */
    dueDate: '2035-03-12T00:00:00Z',
  },
  totalDebt: [
    { year: '2018', billionsUsd: 6.5 },
    { year: 'mid-2026', billionsUsd: 14.6 },
  ],
  internationalDebt2025BillionsUsd: 7,
  goalReduction: 0.5,
  goalYear: 2036,
  debtServiceAmd: 423_124_000_000,
  educationAmd: 422_900_000_000,
  rates: [
    { year: 2021, percent: 3.9 },
    { year: 2025, percent: 7.1 },
  ],
  localCurrencyTargetShare: 0.4,
  revenue2027BillionsUsd: 10,
  annualRepaymentUsd: 350_000_000,
  revenueGrowthH1_2026: 0.147,
  surplusH1_2026Amd: 67_300_000_000,
  ministerTargetDebtToGdp: 0.45,
  debtToGdp: [
    { year: 2017, percent: 59 },
    { year: 2025, percent: 49 },
  ],
} as const;

export type Appeal = 'logos' | 'pathos' | 'ethos' | 'kairos';

export interface Device {
  id: string;
  name: string;
  appeal: Appeal;
  quote: string;
  effect: string;
  section: SectionId;
}

export const devices: readonly Device[] = [
  {
    id: 'antithesis-title',
    name: 'Antithesis',
    appeal: 'pathos',
    quote: 'Half the Debt, Twice the Freedom',
    effect: 'Opposed halves (half ↔ twice, debt ↔ freedom) compress the whole thesis into one memorable line.',
    section: 'thesis',
  },
  {
    id: 'kairos-hook',
    name: 'Concrete hook',
    appeal: 'kairos',
    quote: 'On March 12, 2035 … $750,000,000 in London',
    effect: 'An exact date, sum and place turn an abstract problem into a deadline that is already on the calendar.',
    section: 'thesis',
  },
  {
    id: 'statistics',
    name: 'Statistics',
    appeal: 'logos',
    quote: '$6.5 billion … $14.6 billion',
    effect: 'Two numbers eight years apart let the audience see the trend for themselves.',
    section: 'context',
  },
  {
    id: 'citation',
    name: 'Cited authority',
    appeal: 'ethos',
    quote: 'Ministry of Finance, ADB, RFE/RL, Armenpress …',
    effect: 'Eleven official and press sources make every figure checkable and build the speaker’s credibility.',
    section: 'context',
  },
  {
    id: 'juxtaposition',
    name: 'Juxtaposition',
    appeal: 'logos',
    quote: '423.1 bn for debt service · 422.9 bn for education',
    effect: 'Placing two nearly equal numbers side by side makes the trade-off impossible to miss.',
    section: 'service',
  },
  {
    id: 'direct-address',
    name: 'Direct address',
    appeal: 'pathos',
    quote: 'Again, check those 2 numbers.',
    effect: 'Speaking straight to the listener and repeating the point slows the audience down at the key fact.',
    section: 'service',
  },
  {
    id: 'metaphor-enslaved',
    name: 'Metaphor',
    appeal: 'pathos',
    quote: 'enslaved to the lending market',
    effect: 'Frames high interest as a loss of freedom, which echoes “Twice the Freedom” in the title.',
    section: 'rates',
  },
  {
    id: 'analogy-mortgage',
    name: 'Analogy',
    appeal: 'logos',
    quote: 'similar to taking out a mortgage in a foreign currency',
    effect: 'Translates sovereign currency risk into a household situation everyone understands.',
    section: 'currency',
  },
  {
    id: 'imagery-sleep',
    name: 'Imagery',
    appeal: 'pathos',
    quote: 'You sleep soundly as long as the exchange rate stays the same.',
    effect: 'A calm picture that carries a quiet warning: the calm depends on something you do not control.',
    section: 'currency',
  },
  {
    id: 'authority-strategy',
    name: 'Appeal to authority',
    appeal: 'ethos',
    quote: 'at least 40% of government debt should be in local currency',
    effect: 'The government’s own strategy supports the speaker’s point, so it is hard to dismiss.',
    section: 'currency',
  },
  {
    id: 'metaphor-neighborhood',
    name: 'Metaphor',
    appeal: 'pathos',
    quote: 'a small state in a hard neighborhood',
    effect: 'Geopolitics in everyday words; the audience fills in the meaning from shared experience.',
    section: 'security',
  },
  {
    id: 'allusion',
    name: 'Historical allusion',
    appeal: 'pathos',
    quote: '1988 (earthquake) and 2020 (war)',
    effect: 'Two national traumas show that crises do not wait for good credit, which makes the argument urgent.',
    section: 'security',
  },
  {
    id: 'hypophora',
    name: 'Hypophora',
    appeal: 'logos',
    quote: 'Is the goal realistic? The government expects revenues of …',
    effect: 'Raising the doubt and answering it with numbers removes the doubt before anyone voices it.',
    section: 'realistic',
  },
  {
    id: 'understatement',
    name: 'Understatement',
    appeal: 'logos',
    quote: 'Deficits do not need to be miracles.',
    effect: 'Playing the goal down makes it sound achievable rather than heroic.',
    section: 'realistic',
  },
  {
    id: 'authority-minister',
    name: 'Appeal to authority',
    appeal: 'ethos',
    quote: 'The Finance Minister … wants the public debt to be under 45 percent of GDP',
    effect: 'Ties the proposal to a goal the government already set, so it reads as a deadline, not a revolution.',
    section: 'realistic',
  },
  {
    id: 'procatalepsis',
    name: 'Procatalepsis',
    appeal: 'ethos',
    quote: 'Some people say the burden has already been alleviated.',
    effect: 'Stating the strongest objection first shows fairness, then takes it apart.',
    section: 'ratio',
  },
  {
    id: 'personification',
    name: 'Personification',
    appeal: 'logos',
    quote: 'a ratio cannot pay back a bondholder',
    effect: 'Turns a statistic into an actor that fails, which shows why the objection misses the point.',
    section: 'ratio',
  },
  {
    id: 'parallelism-borrow',
    name: 'Parallelism',
    appeal: 'pathos',
    quote: 'borrows the most when it earns the most is robbing the next generation',
    effect: 'Matched clauses (“the most … the most”) set up a moral verdict that lands hard.',
    section: 'ratio',
  },
  {
    id: 'parallelism-responsibility',
    name: 'Parallelism',
    appeal: 'pathos',
    quote: 'thrown on the government … thrown on the people',
    effect: 'Repeating the structure moves responsibility from “them” to “us”.',
    section: 'close',
  },
  {
    id: 'anaphora',
    name: 'Anaphora',
    appeal: 'pathos',
    quote: 'Let us not … Let us not … Let us …',
    effect: 'Three lines with the same opening build a rhythm that ends in a call to action.',
    section: 'close',
  },
  {
    id: 'antithesis-close',
    name: 'Antithesis',
    appeal: 'pathos',
    quote: 'less debt and more property',
    effect: 'Paired opposites leave the audience with a picture of what success looks like.',
    section: 'close',
  },
  {
    id: 'antimetabole',
    name: 'Antimetabole',
    appeal: 'pathos',
    quote: 'Either Armenia will manage its debt, or its debt will manage Armenia.',
    effect: 'Reversing the same words (A–B / B–A) gives the speech a closing line people remember.',
    section: 'close',
  },
];

export interface Reference {
  citation: string;
  url: string;
}

export const references: readonly Reference[] = [
  {
    citation:
      'ARKA. (2026a). Ministry of Finance: Armenia’s state budget executed with a surplus in the first half of the year.',
    url: 'https://arka.am/en/news/economy/ministry-of-finance-armenia-s-state-budget-executed-with-a-surplus-in-the-first-half-of-the-year-rev/',
  },
  {
    citation:
      'ARKA. (2026b, June 16). Armenian authorities plan to reduce public debt to below 45% of GDP in the coming years: Minister. Armbanks.am.',
    url: 'https://armbanks.am/en/2026/06/16/274645/',
  },
  {
    citation:
      'Armenpress. (2026a). Funding for education, science, culture and sports sectors rises by more than 140% in seven years.',
    url: 'https://armenpress.am/en/article/1252898',
  },
  {
    citation:
      'Armenpress. (2026b). Pashinyan administration projects Armenia’s 2027 state budget revenues at $10 billion.',
    url: 'https://armenpress.am/en/article/1264445',
  },
  {
    citation: 'Asian Development Bank. (2026, April). Asian Development Outlook April 2026: Armenia.',
    url: 'https://www.adb.org/sites/default/files/publication/1135881/arm-ado-april-2026.pdf',
  },
  {
    citation:
      'Azatutyun. (2025). Armenian minister explains much higher Eurobond yield. Radio Free Europe/Radio Liberty.',
    url: 'https://www.azatutyun.am/a/33403105.html',
  },
  {
    citation:
      'Ministry of Finance of the RA. (2025a, March 14). Release on new Eurobond issuance by the Republic of Armenia.',
    url: 'https://minfin.am/en/content/release_on_new_eurobond_issuance_by_the_republic_of_armenia',
  },
  {
    citation:
      'Ministry of Finance of the RA. (2025b). RA Government debt management strategy 2026–2028 (non-official translation).',
    url: 'https://minfin.am/website/images/files/2026-2028_.docx',
  },
  {
    citation: 'News.am. (2025). Armenia defense spending reduced by nearly 100 billion drams in 2026 state budget.',
    url: 'https://news.am/en/news/906406',
  },
  {
    citation: 'PanARMENIAN. (2026, February 23). Minister says Armenia debt burden declines.',
    url: 'https://newsite.pan.am/en/330984',
  },
  {
    citation:
      'Zargarian, R. (2026, September 3). Armenia continues foreign borrowing to finance budget deficit. Azatutyun.',
    url: 'https://www.azatutyun.am/a/33846414.html',
  },
];
