
/**
 * DATASETT: Store drømmer. Små fotballbaner.
 *
 * KILDEGRUNNLAG – MODERKLUBBER:
 * Norges Fotballforbund
 * https://www.fotball.no/Mesterskap/artikkeloversikt/hele-norges-landslag-vm/
 *
 * KARTDATA:
 * Natural Earth
 * https://www.naturalearthdata.com/
 *
 * World Atlas 2.0.2
 * https://github.com/topojson/world-atlas
 *
 * Kartoppløsning: 1:50 millioner
 *
 * METODE:
 * Spillere kobles til geografiske steder gjennom playerId.
 * Spillerinformasjon hentes fra players.ts.
 *
 * Koordinatene representerer omtrentlige hjemsteder
 * for moderklubbene, ikke eksakte treningsbaner.
 *
 * STATUS:
 * Koordinater, fotballanlegg og moderklubber
 * må kvalitetssikres før publisering.
 *
 * BILDER:
 * Fotografier av fotballbanene legges inn etter
 * at motiv og bruksrettigheter er avklart.
 */

export interface PlayerLocation {
  playerId: string;
  city: string;
  coordinates: [number, number];
  pitchName: string | null;
  pitchImage: string | null;
  pitchImageCredit: string | null;
  pitchImageSource: string | null;
  story: string;
}

// Koordinater: [lengdegrad, breddegrad]

export const playerLocations: PlayerLocation[] = [
  {
    playerId: 'haaland',
    city: 'Bryne',
    coordinates: [5.647, 58.735],
    pitchName: null,
    pitchImage: null,
    pitchImageCredit: null,
    pitchImageSource: null,
    story:
      'På Jæren begynte reisen som skulle føre Haaland til verdens største fotballarenaer.'
  },
  {
    playerId: 'odegaard',
    city: 'Drammen',
    coordinates: [10.204, 59.744],
    pitchName: null,
    pitchImage: null,
    pitchImageCredit: null,
    pitchImageSource: null,
    story:
      'I Drammen begynte fotballreisen til Norges landslagskaptein.'
  },
  {
    playerId: 'nusa',
    city: 'Langhus',
    coordinates: [10.844, 59.754],
    pitchName: null,
    pitchImage: null,
    pitchImageCredit: null,
    pitchImageSource: null,
    story:
      'Fra lokal breddefotball på Langhus til internasjonal toppfotball.'
  },
  {
    playerId: 'sorloth',
    city: 'Trondheim',
    coordinates: [10.446, 63.432],
    pitchName: null,
    pitchImage: null,
    pitchImageCredit: null,
    pitchImageSource: null,
    story:
      'I Trondheim startet reisen som skulle føre Sørloth ut i europeisk fotball.'
  },
  {
    playerId: 'bobb',
    city: 'Oslo',
    coordinates: [10.752, 59.913],
    pitchName: null,
    pitchImage: null,
    pitchImageCredit: null,
    pitchImageSource: null,
    story:
      'Fra lokal fotball i Oslo til den internasjonale fotballscenen.'
  },
  {
    playerId: 'berge',
    city: 'Asker',
    coordinates: [10.435, 59.833],
    pitchName: null,
    pitchImage: null,
    pitchImageCredit: null,
    pitchImageSource: null,
    story:
      'Fotballreisen begynte i Asker-området, langt fra de store europeiske stadionene.'
  }
];

export const mapSources = [
  {
    name: 'Norges Fotballforbund',
    url: 'https://www.fotball.no/Mesterskap/artikkeloversikt/hele-norges-landslag-vm/'
  },
  {
    name: 'Natural Earth',
    url: 'https://www.naturalearthdata.com/'
  },
  {
    name: 'World Atlas',
    url: 'https://github.com/topojson/world-atlas'
  }
];
