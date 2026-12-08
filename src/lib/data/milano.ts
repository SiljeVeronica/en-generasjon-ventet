
/**
 * Italia – Norge
 * San Siro, 16. november 2025
 *
 * Kilder:
 * https://www.fotball.no/fotballdata/kamp/?fiksId=8707596
 * https://www.rsssf.org/tablesn/noo-intres2025.html
 *
 * Kampdata kontrollert 08.12.2026.
 * Beskrivelsene er egen redaksjonell tekst.
 */

export interface MatchMoment {
  id: number;
  minute: string;
  italy: number;
  norway: number;
  title: string;
  description: string;
  scorer: string | null;
  image: string | null;
  imageCredit: string | null;
  imageSource: string | null;
}

export const matchMoments: MatchMoment[] = [
  {
    id: 1,
    minute: '11. minutt',
    italy: 1,
    norway: 0,
    title: 'Italia tar ledelsen.',
    description:
      'Francesco Pio Esposito sender Italia foran på hjemmebane.',
    scorer: 'Francesco Pio Esposito',
    image: null,
    imageCredit: null,
    imageSource: null
  },
  {
    id: 2,
    minute: 'Pause',
    italy: 1,
    norway: 0,
    title: 'Norge ligger under.',
    description:
      'Italia leder ved pause. Én omgang gjenstår.',
    scorer: null,
    image: null,
    imageCredit: null,
    imageSource: null
  },
  {
    id: 3,
    minute: '63. minutt',
    italy: 1,
    norway: 1,
    title: 'Så kommer utligningen.',
    description:
      'Antonio Nusa utligner for Norge.',
    scorer: 'Antonio Nusa',
    image: null,
    imageCredit: null,
    imageSource: null
  },
  {
    id: 4,
    minute: '78. minutt',
    italy: 1,
    norway: 2,
    title: 'Norge tar ledelsen.',
    description:
      'Erling Braut Haaland snur kampen.',
    scorer: 'Erling Braut Haaland',
    image: null,
    imageCredit: null,
    imageSource: null
  },
  {
    id: 5,
    minute: '79. minutt',
    italy: 1,
    norway: 3,
    title: 'Og så skjer det igjen.',
    description:
      'Haaland scorer sitt andre mål for kvelden.',
    scorer: 'Erling Braut Haaland',
    image: null,
    imageCredit: null,
    imageSource: null
  },
  {
    id: 6,
    minute: '90+3. minutt',
    italy: 1,
    norway: 4,
    title: 'Punktum.',
    description:
      'Jørgen Strand Larsen setter inn Norges fjerde mål på overtid.',
    scorer: 'Jørgen Strand Larsen',
    image: null,
    imageCredit: null,
    imageSource: null
  }
];

export const milanoSources = [
  {
    name: 'NFF – Italia mot Norge',
    url: 'https://www.fotball.no/fotballdata/kamp/?fiksId=8707596'
  },
  {
    name: 'FIGC – Det italienske fotballforbundet',
    url: 'https://www.figc.it/en/national-teams/news/italy-beaten-by-norway-in-milan-vuypl0tb'
  },
  {
    name: 'RSSSF – Norway International Matches 2025',
    url: 'https://www.rsssf.org/tablesn/noo-intres2025.html'
  }
];
