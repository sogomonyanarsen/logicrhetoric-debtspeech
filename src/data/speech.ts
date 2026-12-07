/**
 * Single source of truth for every number and section shown on the page. All figures come from the written assignment and its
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
      'In 2026 the Armenian state budget has allocated 423,124,000,000 drams for debt service. The entire state budget for the years 2026 education, science, culture, sport and youth stood at 422.9 billion drams. Again, check those 2 numbers. Debt service consumes as much of the state budget as all expenditures on education and sciences combined.',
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
      'There is also a less apparent danger with foreign debt. The Republic of Armenia collects taxes in Armenian drams, but repays foreign loans in dollars and euros. Debt in foreign currency is similar to taking out a mortgage in a foreign currency. You sleep soundly as long as the exchange rate stays the same. A drop in the local currency makes the debt more expensive. If the country’s economy is stagnant, the Ministry of Finance assumes the risk. Based on the 2025b document of the Ministry of Finance of the RA, at least 40% of government debt should be in local currency.',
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
      'Is the goal realistic? The government expects revenues of about 10 billion dollars in 2027. Retiring 350 million a year would mean using about 3.5 percent of the government’s revenues. The first half of 2026 revenues grew 14.7 percent, and the budget closed with a surplus of 67.3 billion drams. Deficits do not need to be miracles. Each time a foreign loan or bond is repaid, the government can use growing revenues to repay a portion instead of rolling over the full amount. The Finance Minister has already said he wants the public debt to be under 45 percent of GDP. My proposal gives a time limit to that goal.',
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
    label: 'Argument map',
    seconds: 0,
    notes:
      'Appendix for the instructor: the argument’s logical structure.',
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
