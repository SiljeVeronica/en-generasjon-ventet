
/**
 * DATASETT: Norges VM-kvalifisering 2025
 *
 * PRIMÆRKILDE:
 * UEFA – European Qualifiers for 2026 World Cup:
 * All the results.
 *
 * https://www.uefa.com/european-qualifiers/news/0294-1c916a81655d-47c1bac26fb9-1000--european-qualifiers-for-2026-world-cup-all-the-fixtures-and-results/
 *
 * Kampdatoer og resultater kontrollert: 08.12.2026.
 *
 * METODE:
 * - Kun Norges åtte kamper i VM-kvalifiseringens gruppe I.
 * - goalsFor representerer Norges scorede mål.
 * - goalsAgainst representerer Norges innslupne mål.
 * - Tre poeng for seier, ett for uavgjort.
 * - Akkumulert statistikk beregnes fra kampresultatene.
 *
 * Kampnummer viser Norges kamprekkefølge,
 * ikke UEFAs offisielle rundenummer.
 *
 * Overskrifter og kampbeskrivelser er
 * egen redaksjonell tekst.
 */

export interface QualifyingMatch {
  id: number;
  date: string;
  opponent: string;
  countryCode: string;
  home: boolean;
  goalsFor: number;
  goalsAgainst: number;
  title: string;
  description: string;
  image: string | null;
  imageCredit: string | null;
  imageSource: string | null;
}

export const qualifyingMatches: QualifyingMatch[] = [
  {
    id: 1,
    date: '2025-03-22',
    opponent: 'Moldova',
    countryCode: 'MDA',
    home: false,
    goalsFor: 5,
    goalsAgainst: 0,
    title: 'En perfekt start',
    description:
      'Norge åpnet kvalifiseringen med fem mål og tre poeng mot Moldova.',
    image: null,
    imageCredit: null,
    imageSource: null
  },
  {
    id: 2,
    date: '2025-03-25',
    opponent: 'Israel',
    countryCode: 'ISR',
    home: false,
    goalsFor: 4,
    goalsAgainst: 2,
    title: 'Full pott i mars',
    description:
      'To kamper, to seire og ni scorede mål. Norge hadde fått starten laget trengte.',
    image: null,
    imageCredit: null,
    imageSource: null
  },
  {
    id: 3,
    date: '2025-06-06',
    opponent: 'Italia',
    countryCode: 'ITA',
    home: true,
    goalsFor: 3,
    goalsAgainst: 0,
    title: 'Et styrketegn',
    description:
      'Italia ble slått 3–0 på Ullevaal. Norge viste at laget kunne utfordre en av Europas tradisjonelle fotballstormakter.',
    image: null,
    imageCredit: null,
    imageSource: null
  },
  {
    id: 4,
    date: '2025-06-09',
    opponent: 'Estland',
    countryCode: 'EST',
    home: false,
    goalsFor: 1,
    goalsAgainst: 0,
    title: 'Tre nye poeng',
    description:
      'En knapp borteseier sikret Norge tolv poeng etter fire kamper.',
    image: null,
    imageCredit: null,
    imageSource: null
  },
  {
    id: 5,
    date: '2025-09-09',
    opponent: 'Moldova',
    countryCode: 'MDA',
    home: true,
    goalsFor: 11,
    goalsAgainst: 1,
    title: 'Målfest på Ullevaal',
    description:
      'Elleve norske mål i én kamp. Seieren ga Norge en betydelig bedre målforskjell.',
    image: null,
    imageCredit: null,
    imageSource: null
  },
  {
    id: 6,
    date: '2025-10-11',
    opponent: 'Israel',
    countryCode: 'ISR',
    home: true,
    goalsFor: 5,
    goalsAgainst: 0,
    title: 'Drømmen nærmet seg',
    description:
      'Fem nye mål og den sjette strake seieren. Norge fortsatte kvalifiseringen uten poengtap.',
    image: null,
    imageCredit: null,
    imageSource: null
  },
  {
    id: 7,
    date: '2025-11-13',
    opponent: 'Estland',
    countryCode: 'EST',
    home: true,
    goalsFor: 4,
    goalsAgainst: 1,
    title: 'Nesten i mål',
    description:
      'Norge sikret sin sjuende strake seier. Nå gjensto bare bortekampen mot Italia.',
    image: null,
    imageCredit: null,
    imageSource: null
  },
  {
    id: 8,
    date: '2025-11-16',
    opponent: 'Italia',
    countryCode: 'ITA',
    home: false,
    goalsFor: 4,
    goalsAgainst: 1,
    title: 'Ventetiden var over',
    description:
      'Norge avsluttet kvalifiseringen med seier i Milano. Åtte kamper, åtte seire og en plass i VM.',
    image: null,
    imageCredit: null,
    imageSource: null
  }
];

// Beregn akkumulert statistikk etter hver kamp
export const matchStats = qualifyingMatches.map((match, index) => {
  const completedMatches = qualifyingMatches.slice(0, index + 1);

  const wins = completedMatches.filter(
    (m) => m.goalsFor > m.goalsAgainst
  ).length;

  const draws = completedMatches.filter(
    (m) => m.goalsFor === m.goalsAgainst
  ).length;

  const goalsFor = completedMatches.reduce(
    (sum, m) => sum + m.goalsFor,
    0
  );

  const goalsAgainst = completedMatches.reduce(
    (sum, m) => sum + m.goalsAgainst,
    0
  );

  return {
    ...match,
    cumulative: {
      games: completedMatches.length,
      wins,
      draws,
      points: wins * 3 + draws,
      goalsFor,
      goalsAgainst,
      goalDifference: goalsFor - goalsAgainst
    }
  };
});

// Kildehenvisninger på nettsiden
export const matchSources = [
  {
    name: 'UEFA – VM-kvalifiseringen 2025',
    url: 'https://www.uefa.com/european-qualifiers/news/0294-1c916a81655d-47c1bac26fb9-1000--european-qualifiers-for-2026-world-cup-all-the-fixtures-and-results/'
  }
];
