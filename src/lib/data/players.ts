
/**
 * DATASETT: En ny generasjon
 *
 * PRIMÆRKILDE:
 * Norges Fotballforbund – Hele Norges landslag (VM)
 * https://www.fotball.no/Mesterskap/artikkeloversikt/hele-norges-landslag-vm/
 *
 * Kilde kontrollert: 08.12.2026
 *
 * METODE:
 * Et redaksjonelt utvalg av seks landslagsspillere.
 * Moderklubber og fotballkretser er hentet fra NFF.
 * Roller og beskrivelser er egen redaksjonell tekst.
 *
 * Fødselsår og posisjoner kvalitetssikres før publisering.
 *
 * BILDER:
 * Fotografier er foreløpig ikke lagt inn.
 * Fotograf, bildekilde og bruksrettigheter må
 * dokumenteres før publisering.
 */

export interface Player {
  id: string;
  name: string;
  shortName: string;
  birthYear: number;
  position: string;
  youthClub: string;
  region: string;
  role: string;
  description: string;
  image: string | null;
  imageCredit: string | null;
  imageSource: string | null;
}

export const players: Player[] = [
  {
    id: 'haaland',
    name: 'Erling Braut Haaland',
    shortName: 'Haaland',
    birthYear: 2000,
    position: 'Angrep',
    youthClub: 'Bryne FK',
    region: 'Rogaland',
    role: 'Målscoreren',
    description:
      'Fra Bryne til verdens største fotballarenaer. Med fart, fysisk styrke og en eksepsjonell evne til å score mål representerer Haaland Norges offensive kraft.',
    image: null,
    imageCredit: null,
    imageSource: null
  },
  {
    id: 'odegaard',
    name: 'Martin Ødegaard',
    shortName: 'Ødegaard',
    birthYear: 1998,
    position: 'Midtbane',
    youthClub: 'Drammen Strong',
    region: 'Buskerud',
    role: 'Kapteinen',
    description:
      'Med blikk for spillet, presise pasninger og kreativitet setter Ødegaard tempoet og binder laget sammen.',
    image: null,
    imageCredit: null,
    imageSource: null
  },
  {
    id: 'nusa',
    name: 'Antonio Nusa',
    shortName: 'Nusa',
    birthYear: 2005,
    position: 'Kant',
    youthClub: 'Langhus IL',
    region: 'Oslo',
    role: 'Gjennombruddet',
    description:
      'Med eksplosiv fart og mot til å utfordre forsvarsspillere tilfører Nusa landslaget uforutsigbarhet og offensiv kreativitet.',
    image: null,
    imageCredit: null,
    imageSource: null
  },
  {
    id: 'sorloth',
    name: 'Alexander Sørloth',
    shortName: 'Sørloth',
    birthYear: 1995,
    position: 'Angrep',
    youthClub: 'Strindheim IL',
    region: 'Trøndelag',
    role: 'Angrepskraften',
    description:
      'Med fysisk styrke, løpskraft og målfarlighet gir Sørloth Norge flere offensive muligheter.',
    image: null,
    imageCredit: null,
    imageSource: null
  },
  {
    id: 'bobb',
    name: 'Oscar Bobb',
    shortName: 'Bobb',
    birthYear: 2003,
    position: 'Midtbane / kant',
    youthClub: 'Lyn',
    region: 'Oslo',
    role: 'Kreativiteten',
    description:
      'Teknikk, nærkontroll og evnen til å finne løsninger på små flater. Bobb representerer kreativiteten i den nye generasjonen.',
    image: null,
    imageCredit: null,
    imageSource: null
  },
  {
    id: 'berge',
    name: 'Sander Berge',
    shortName: 'Berge',
    birthYear: 1998,
    position: 'Midtbane',
    youthClub: 'Asker Fotball',
    region: 'Oslo',
    role: 'Balansen',
    description:
      'Bak de offensive profilene ligger behovet for kontroll og struktur. Berge bidrar med ro, fysisk kapasitet og balanse på midtbanen.',
    image: null,
    imageCredit: null,
    imageSource: null
  }
];

export const playerSources = [
  {
    name: 'NFF – Hele Norges landslag',
    url: 'https://www.fotball.no/Mesterskap/artikkeloversikt/hele-norges-landslag-vm/'
  }
];
