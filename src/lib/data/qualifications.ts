
export interface Qualification {
  year: number;
  tournament: 'VM' | 'EM';
  qualified: boolean;
}

export const qualifications: Qualification[] = [
  { year: 2002, tournament: 'VM', qualified: false },
  { year: 2004, tournament: 'EM', qualified: false },
  { year: 2006, tournament: 'VM', qualified: false },
  { year: 2008, tournament: 'EM', qualified: false },
  { year: 2010, tournament: 'VM', qualified: false },
  { year: 2012, tournament: 'EM', qualified: false },
  { year: 2014, tournament: 'VM', qualified: false },
  { year: 2016, tournament: 'EM', qualified: false },
  { year: 2018, tournament: 'VM', qualified: false },
  { year: 2020, tournament: 'EM', qualified: false },
  { year: 2022, tournament: 'VM', qualified: false },
  { year: 2024, tournament: 'EM', qualified: false },
  { year: 2026, tournament: 'VM', qualified: true }
];
