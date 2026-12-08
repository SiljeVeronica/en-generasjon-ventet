
export interface Milestone {
  year: number;
  period: string;
  coach: string;
  title: string;
  description: string;
  highlight: string;
  image: string;
}

export const milestones: Milestone[] = [
  {
    year: 1998,
    period: 'Storhetstiden',
    coach: 'Egil «Drillo» Olsen',
    title: 'Da Norge utfordret verdens beste.',
    description:
      'En sommerkveld i Marseille slo Norge regjerende verdensmester Brasil. Drillos landslag gikk videre til åttedelsfinalen i VM. Norsk fotball var på toppen.',
    highlight: 'Norge 2–1 Brasil',
    image: '/images/1998.jpg'
  },
  {
    year: 2000,
    period: 'Begynnelsen på ventetiden',
    coach: 'Nils Johan Semb',
    title: 'Det skulle bli lenge til neste gang.',
    description:
      'Norge åpnet EM med seier mot Spania, men kom seg ikke videre fra gruppespillet. Det ingen visste, var at dette skulle bli Norges siste mesterskap på 26 år.',
    highlight: 'EM 2000',
    image: '/images/2000.jpg'
  },
  {
    year: 2003,
    period: 'Den første store skuffelsen',
    coach: 'Nils Johan Semb',
    title: 'Spania stengte døren.',
    description:
      'Etter å ha gått glipp av VM i 2002 fikk Norge en ny mulighet gjennom omspillet til EM 2004. Spania ble for sterke, og Sembs tid som landslagssjef gikk mot slutten.',
    highlight: 'Norge 1–5 Spania sammenlagt',
    image: '/images/semb.jpg'
  },
  {
    year: 2005,
    period: 'Nytt håp',
    coach: 'Åge Hareide',
    title: 'To kamper fra VM.',
    description:
      'Med Hareide som landslagssjef fikk Norge en ny sjanse. Bare Tsjekkia sto mellom landslaget og VM i Tyskland. To tap med ett mål i hver kamp satte en stopper for drømmen.',
    highlight: 'Norge 0–2 Tsjekkia sammenlagt',
    image: '/images/hareide.jpg'
  },
  {
    year: 2009,
    period: 'Tilbake til røttene',
    coach: 'Egil «Drillo» Olsen',
    title: 'Kunne historien gjenta seg?',
    description:
      'Drillo vendte tilbake som landslagssjef og åpnet med seier borte mot Tyskland. Håpet om å gjenskape suksessen fra 90-tallet levde, men mesterskapene uteble.',
    highlight: 'Tyskland 0–1 Norge',
    image: '/images/drillo.jpg'
  },
  {
    year: 2015,
    period: 'Så nær. Så langt unna.',
    coach: 'Per-Mathias Høgmo',
    title: 'Drømmen brast igjen.',
    description:
      'Norge nådde omspillet til EM 2016. Ungarn var siste hinder, men to tap betydde at enda et mesterskap måtte oppleves fra sofaen.',
    highlight: 'Norge 1–3 Ungarn sammenlagt',
    image: '/images/hogmo.jpg'
  },
  {
    year: 2017,
    period: 'Et nytt kapittel',
    coach: 'Lars Lagerbäck',
    title: 'Jakten på stabilitet.',
    description:
      'Lagerbäck tok over landslaget. Samtidig var en ny generasjon norske fotballspillere på vei frem. Forventningene til fremtiden begynte å vokse.',
    highlight: 'En ny landslagssjef',
    image: '/images/lagerback.jpg'
  },
  {
    year: 2020,
    period: 'Generasjonsskiftet',
    coach: 'Ståle Solbakken',
    title: 'Talentene var der. Resultatene manglet.',
    description:
      'Etter en ny mislykket EM-kvalifisering tok Solbakken over. Norge hadde spillere på vei mot verdenstoppen, men klarte heller ikke å kvalifisere seg til VM 2022 eller EM 2024.',
    highlight: 'En ny generasjon tar over',
    image: '/images/solbakken.jpg'
  },
  {
    year: 2025,
    period: 'Gjennombruddet',
    coach: 'Ståle Solbakken',
    title: 'Endelig.',
    description:
      'Åtte kvalifiseringskamper. Åtte seire. På San Siro i Milano avsluttet Norge kvalifiseringen med en historisk seier mot Italia. VM-billetten var sikret.',
    highlight: 'Italia 1–4 Norge',
    image: '/images/2025.jpg'
  },
  {
    year: 2026,
    period: 'En ny æra',
    coach: 'Ståle Solbakken',
    title: 'En generasjon hadde ventet.',
    description:
      '28 år etter VM i Frankrike var Norge tilbake i verdensmesterskapet. En ny generasjon fikk endelig oppleve det som tidligere bare hadde vært historier fra 90-tallet.',
    highlight: '28 år mellom to VM',
    image: '/images/players.jpg'
  }
];
