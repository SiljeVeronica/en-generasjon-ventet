/**
 * DATASETT: Norges historiske FIFA-ranking (1998–2026)
 *
 * KILDER:
 * FIFA – offisiell verdensranking
 * https://inside.fifa.com/fifa-rankings/world-ranking/NOR
 *
 * Historisk rankingoversikt:
 * https://www.fussball-wm.eu/en/world-ranking/norway
 *
 * METODE:
 * Siste publiserte ranking hvert kalenderår.
 * For 2026 brukes siste tilgjengelige ranking.
 *
 * MERKNADER:
 * FIFA endret beregningsmetoden i august 2018.
 *
 * STATUS:
 * Samtlige årsverdier må kvalitetssikres før publisering.
 */



export interface Ranking {
  year: number;
  rank: number;
}

export const fifaRankings: Ranking[] = [
  { year: 1998, rank: 14 },
  { year: 1999, rank: 7 },
  { year: 2000, rank: 14 },
  { year: 2001, rank: 26 },
  { year: 2002, rank: 26 },
  { year: 2003, rank: 42 },
  { year: 2004, rank: 35 },
  { year: 2005, rank: 38 },
  { year: 2006, rank: 50 },
  { year: 2007, rank: 29 },
  { year: 2008, rank: 59 },
  { year: 2009, rank: 32 },
  { year: 2010, rank: 12 },
  { year: 2011, rank: 25 },
  { year: 2012, rank: 24 },
  { year: 2013, rank: 54 },
  { year: 2014, rank: 67 },
  { year: 2015, rank: 54 },
  { year: 2016, rank: 83 },
  { year: 2017, rank: 59 },
  { year: 2018, rank: 46 },
  { year: 2019, rank: 44 },
  { year: 2020, rank: 44 },
  { year: 2021, rank: 41 },
  { year: 2022, rank: 43 },
  { year: 2023, rank: 44 },
  { year: 2024, rank: 43 },
  { year: 2025, rank: 29 },
  { year: 2026, rank: 19 }
];

export const rankingSource = {
  name: 'FIFA',
  url: 'https://inside.fifa.com/fifa-rankings/world-ranking/NOR',
  updated: '2026-11-25',
  methodology: 'Siste publiserte ranking hvert kalenderår.'
};

