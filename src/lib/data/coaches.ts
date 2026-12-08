
/**
 * DATASETT: Norske landslagstrenere
 *
 * PRIMÆRKILDE:
 * Norges Fotballforbund – A-landslagstrenere herrer
 * https://www.fotball.no/tema/om-nff/statistikk-og-historikk/a-landslagstrenere-herrer/
 *
 * SUPPLERENDE KILDER:
 * https://www.rsssf.no/stats/NationalCoaches.html
 *
 * Solbakkens statistikk per 17.11.2026:
 * https://www.norskekalendere.no/landslaget/landslagssjef/
 *
 * METODE:
 * Seiersprosent = seire / kamper * 100
 * Poengsnitt = (seire * 3 + uavgjort) / kamper
 *
 * Drillos trenerperioder behandles separat.
 * Første periode brukes som historisk referanse.
 *
 * MERKNADER:
 * Statistikken inkluderer A-landskamper,
 * ikke bare mesterskapskvalifiseringer.
 *
 * Solbakkens tall må kontrolleres mot NFF
 * før publisering.
 */

export interface Coach {
  id: string;
  name: string;
  period: string;
  startYear: number;
  endYear: number | null;
  games: number;
  wins: number;
  draws: number;
  losses: number;
  interim?: boolean;
}

export const coaches: Coach[] = [
  {
    id: 'olsen-1990',
    name: 'Egil «Drillo» Olsen',
    period: '1990–1998',
    startYear: 1990,
    endYear: 1998,
    games: 88,
    wins: 46,
    draws: 26,
    losses: 16
  },
  {
    id: 'semb',
    name: 'Nils Johan Semb',
    period: '1998–2003',
    startYear: 1998,
    endYear: 2003,
    games: 68,
    wins: 29,
    draws: 21,
    losses: 18
  },
  {
    id: 'hareide',
    name: 'Åge Hareide',
    period: '2004–2008',
    startYear: 2004,
    endYear: 2008,
    games: 58,
    wins: 24,
    draws: 18,
    losses: 16
  },
  {
    id: 'olsen-2009',
    name: 'Egil «Drillo» Olsen',
    period: '2009–2013',
    startYear: 2009,
    endYear: 2013,
    games: 49,
    wins: 25,
    draws: 8,
    losses: 16
  },
  {
    id: 'hogmo',
    name: 'Per-Mathias Høgmo',
    period: '2013–2016',
    startYear: 2013,
    endYear: 2016,
    games: 35,
    wins: 10,
    draws: 7,
    losses: 18
  },
  {
    id: 'lagerback',
    name: 'Lars Lagerbäck',
    period: '2017–2020',
    startYear: 2017,
    endYear: 2020,
    games: 35,
    wins: 18,
    draws: 8,
    losses: 9
  },
  {
    id: 'smerud',
    name: 'Leif Gunnar Smerud',
    period: '2020',
    startYear: 2020,
    endYear: 2020,
    games: 1,
    wins: 0,
    draws: 1,
    losses: 0,
    interim: true
  },
  {
    id: 'solbakken',
    name: 'Ståle Solbakken',
    period: '2020–',
    startYear: 2020,
    endYear: null,
    games: 68,
    wins: 39,
    draws: 12,
    losses: 17
  }
];

// Beregnet statistikk
export const coachStats = coaches.map((coach) => ({
  ...coach,

  winPercentage: (coach.wins / coach.games) * 100,

  drawPercentage: (coach.draws / coach.games) * 100,

  lossPercentage: (coach.losses / coach.games) * 100,

  pointsPerGame:
    (coach.wins * 3 + coach.draws) / coach.games
}));

export const coachSources = {
  primary: {
    name: 'Norges Fotballforbund',
    url: 'https://www.fotball.no/tema/om-nff/statistikk-og-historikk/a-landslagstrenere-herrer/'
  },
  secondary: {
    name: 'RSSSF Norway',
    url: 'https://www.rsssf.no/stats/NationalCoaches.html'
  },
  solbakken: {
    name: 'Norskekalendere',
    url: 'https://www.norskekalendere.no/landslaget/landslagssjef/',
    dataAsOf: '2026-11-17'
  }
};
