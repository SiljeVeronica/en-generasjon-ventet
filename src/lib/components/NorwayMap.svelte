
<script lang="ts">
  import { onMount } from 'svelte';
  import { geoConicConformal, geoPath } from 'd3';
  import { feature } from 'topojson-client';

  import type {
    Topology,
    GeometryCollection
  } from 'topojson-specification';

  import type { Feature, Geometry } from 'geojson';

  import { players } from '../data/players';
  import {
    playerLocations,
    mapSources
  } from '../data/playerLocations';

  // Kartets dimensjoner
  const width = 600;
  const height = 750;

  // Tilstand
  let activeIndex = $state(0);
  let mapPath = $state('');
  let loading = $state(true);
  let error = $state(false);

  // Aktiv spiller og geografisk plassering
  let activeLocation = $derived(
    playerLocations[activeIndex]
  );

  let activePlayer = $derived(
    players.find(
      (player) => player.id === activeLocation.playerId
    )
  );

  /**
   * Kartgrunnlag: Natural Earth / World Atlas 2.0.2
   * https://www.naturalearthdata.com/
   * https://github.com/topojson/world-atlas
   *
   * Moderklubber: Norges Fotballforbund.
   * Fullstendig kildeoversikt i playerLocations.ts.
   */

  // Geografisk projeksjon
  const projection = geoConicConformal()
    .parallels([58, 70])
    .rotate([-15, 0])
    .center([0, 64.5]);

  const pathGenerator = geoPath(projection);

  // Last inn kartdata når komponenten monteres
  onMount(async () => {
    try {
      const response = await fetch('/maps/world.json');

      if (!response.ok) {
        throw new Error('Kunne ikke laste kartdata');
      }

      const topology = (await response.json()) as Topology<{
  countries: GeometryCollection<{ name: string }>;
}>;

      const countries = feature(
        topology,
        topology.objects.countries
      );

      // Finn Norge i datasettet
      const norway = countries.features.find(
        (country) =>
          String(country.id) === '578' ||
          country.properties?.name === 'Norway'
      );

      if (!norway) {
        throw new Error('Fant ikke Norge');
      }

      const mainland: Feature<Geometry> = {
        ...norway
      };

      // Avgrens kartet til Fastlands-Norge
      // og nærliggende øyer.
      if (norway.geometry.type === 'MultiPolygon') {
        mainland.geometry = {
          type: 'MultiPolygon',
          coordinates: norway.geometry.coordinates.filter(
            (polygon) =>
              polygon[0].some(
                ([longitude, latitude]) =>
                  longitude > 3 &&
                  longitude < 32 &&
                  latitude > 57 &&
                  latitude < 72
              )
          )
        };
      }

      // Tilpass kartet til tilgjengelig plass
      projection.fitExtent(
        [
          [40, 30],
          [width - 40, height - 30]
        ],
        mainland
      );

      mapPath = pathGenerator(mainland) ?? '';

    } catch (err) {
      console.error(err);
      error = true;
    } finally {
      loading = false;
    }
  });

  // Konverter geografiske koordinater til SVG-koordinater
  function getPosition(coordinates: [number, number]) {
    return projection(coordinates) ?? [0, 0];
  }

  // Velg spiller
  function selectPlayer(index: number) {
    activeIndex = index;
  }
</script>

<section class="map-section">
  <div class="content">

    <!-- Introduksjon -->
    <p class="eyebrow">06 / Hele Norges landslag</p>

    <h2>
      Store drømmer.<br />
      Små fotballbaner.
    </h2>

    <p class="intro">
      Før de store stadionene, millionkontraktene
      og landslagsdrakten begynte historien i en
      lokal fotballklubb. Her startet reisen for
      seks av spillerne i den nye landslagsgenerasjonen.
    </p>

    <div class="map-layout">

      <!-- Kart -->
      <div class="map-container">

        {#if loading}

          <p class="map-message">Laster kart...</p>

        {:else if error}

          <p class="map-message">
            Kartet kunne ikke lastes.
          </p>

        {:else}

          {@const activePosition = getPosition(activeLocation.coordinates)}

          <svg
            viewBox={`0 0 ${width} ${height}`}
            role="group"
            aria-label="Kart over landslagsspillernes moderklubber"
          >

            <!-- Norges geografiske omriss -->
            <path
              d={mapPath}
              class="country-outline"
            />

            <!-- Geografiske markører -->
            {#each playerLocations as location, index (location.playerId)}

              {@const position = getPosition(location.coordinates)}

              <g
                class="map-marker"
                class:active={activeIndex === index}
                role="button"
                tabindex="0"
                aria-label={`Velg ${players.find((p) => p.id === location.playerId)?.name ?? location.city}`}
                aria-pressed={activeIndex === index}
                onclick={() => selectPlayer(index)}
                onkeydown={(event) => {
                  if (
                    event.key === 'Enter' ||
                    event.key === ' '
                  ) {
                    event.preventDefault();
                    selectPlayer(index);
                  }
                }}
              >

                <!-- Større klikkbart område -->
                <circle
                  cx={position[0]}
                  cy={position[1]}
                  r="12"
                  fill="transparent"
                />

                <!-- Synlig markør -->
                <circle
                  cx={position[0]}
                  cy={position[1]}
                  r={activeIndex === index ? 7 : 4}
                  class="marker-dot"
                />

              </g>

            {/each}

            <!-- Fremhev valgt sted -->
            <circle
              cx={activePosition[0]}
              cy={activePosition[1]}
              r="12"
              class="active-ring"
            />

            <text
              x={activePosition[0] + 18}
              y={activePosition[1] - 12}
              class="city-label"
            >
              {activeLocation.city}
            </text>

          </svg>

        {/if}

        <p class="map-caption">
          Velg en spiller på kartet eller i listen.
        </p>

      </div>

      <!-- Informasjon om valgt spiller -->
      <div class="map-information">

        {#if activePlayer}
          {#key activePlayer.id}

            <div class="active-player">

              <!-- Bilde av fotballbanen -->
              <figure class="pitch-figure">

                {#if activeLocation.pitchImage}

                  <img
                    src={activeLocation.pitchImage}
                    alt={`Fotballanlegg i ${activeLocation.city}`}
                    loading="lazy"
                  />

                {:else}

                  <!-- Midlertidig fotballbaneillustrasjon -->
                  <div class="pitch-placeholder">

                    <svg
                      viewBox="0 0 300 190"
                      role="img"
                      aria-label="Midlertidig illustrasjon av en fotballbane"
                    >
                      <rect
                        x="15"
                        y="15"
                        width="270"
                        height="160"
                        rx="1"
                      />

                      <line
                        x1="150"
                        y1="15"
                        x2="150"
                        y2="175"
                      />

                      <circle
                        cx="150"
                        cy="95"
                        r="25"
                      />

                      <rect
                        x="15"
                        y="50"
                        width="43"
                        height="90"
                      />

                      <rect
                        x="242"
                        y="50"
                        width="43"
                        height="90"
                      />

                      <rect
                        x="15"
                        y="75"
                        width="18"
                        height="40"
                      />

                      <rect
                        x="267"
                        y="75"
                        width="18"
                        height="40"
                      />
                    </svg>

                    <span>{activeLocation.city}</span>

                  </div>

                {/if}

                {#if activeLocation.pitchImage && activeLocation.pitchImageCredit}
                  <figcaption>
                    Foto: {activeLocation.pitchImageCredit}
                  </figcaption>
                {/if}

              </figure>

              <!-- Moderklubb og sted -->
              <p class="location-label">
                {activeLocation.city} / {activePlayer.region}
              </p>

              <h3>{activePlayer.youthClub}</h3>

              {#if activeLocation.pitchName}
                <p class="pitch-name">
                  {activeLocation.pitchName}
                </p>
              {/if}

              <p class="story">
                {activeLocation.story}
              </p>

              <!-- Spillerprofil -->
              <div class="player-profile">

                {#if activePlayer.image}

                  <img
                    class="player-portrait"
                    src={activePlayer.image}
                    alt={activePlayer.name}
                    loading="lazy"
                  />

                {:else}

                  <div class="player-initials">
                    {activePlayer.name
                      .split(' ')
                      .map((name) => name[0])
                      .join('')}
                  </div>

                {/if}

                <div class="player-name">

                  <p class="player-role">
                    {activePlayer.role}
                  </p>

                  <h4>{activePlayer.name}</h4>

                  <p class="player-meta">
                    Født {activePlayer.birthYear}
                    · {activePlayer.position}
                  </p>

                </div>

              </div>

              {#if activePlayer.image && activePlayer.imageCredit}
                <p class="photo-credit">
                  Portrettfoto: {activePlayer.imageCredit}
                </p>
              {/if}

              <p class="player-description">
                {activePlayer.description}
              </p>

            </div>

          {/key}
        {/if}

      </div>

    </div>

    <!-- Spillervelger -->
    <div
      class="player-navigation"
      role="group"
      aria-label="Velg landslagsspiller"
    >

      {#each playerLocations as location, index (location.playerId)}

        {@const player = players.find(
          (p) => p.id === location.playerId
        )}

        <button
          type="button"
          class:active={activeIndex === index}
          aria-pressed={activeIndex === index}
          onclick={() => selectPlayer(index)}
        >

          <span class="navigation-dot"></span>

          <span class="navigation-name">
            {player?.shortName}
          </span>

          <span class="navigation-city">
            {location.city}
          </span>

        </button>

      {/each}

    </div>

    <!-- Kilder og metode -->
    <div class="source">

      <p>
        Kartet viser seks utvalgte landslagsspillere.
        Punktene representerer omtrentlige geografiske
        plasseringer av moderklubbenes hjemsteder,
        ikke nødvendigvis de eksakte treningsbanene.
      </p>

      <p>
        Kartgrunnlag: Natural Earth, målestokk 1:50 millioner.
        Spilleropplysninger og geografiske plasseringer
        kvalitetssikres før publisering.
      </p>

      <p>
        Kilder:

        {#each mapSources as source, index (source.url)}

          {#if index > 0}
            <span> / </span>
          {/if}

          <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
          <a href={source.url} target="_blank" rel="noopener noreferrer">
            {source.name}
          </a>

        {/each}

      </p>

      {#if activeLocation.pitchImage && activeLocation.pitchImageSource}
        <p>
          <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
          <a href={activeLocation.pitchImageSource} target="_blank" rel="noopener noreferrer">
            Bildekilde: Fotballanlegg
          </a>
        </p>
      {/if}

      {#if activePlayer?.image && activePlayer.imageSource}
        <p>
          <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
          <a href={activePlayer.imageSource} target="_blank" rel="noopener noreferrer">
            Bildekilde: Spillerportrett
          </a>
        </p>
      {/if}

    </div>

  </div>
</section>

<style>
  /* Seksjon og layout */

  .map-section {
    background: #e6dfd0;
    color: #171b21;
    padding: clamp(5rem, 10vw, 10rem) 2rem;
  }

  .content {
    max-width: 1200px;
    margin: 0 auto;
  }

  .eyebrow {
    color: #66615a;
    text-transform: uppercase;
    letter-spacing: 0.2em;
    font-size: 0.75rem;
  }

  /* Introduksjon */

  h2 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(4rem, 8vw, 8rem);
    font-weight: 400;
    line-height: 0.95;
    margin: 2rem 0;
  }

  .intro {
    color: #494949;
    font-size: 1.15rem;
    line-height: 1.8;
    max-width: 650px;
  }

  /* Kartlayout */

  .map-layout {
    display: grid;
    grid-template-columns: 1.1fr 0.9fr;
    align-items: center;
    gap: clamp(2rem, 6vw, 5rem);
    margin-top: 4rem;
  }

  .map-container {
    min-width: 0;
  }

  .map-container > svg {
    display: block;
    width: 100%;
    height: auto;
    overflow: visible;
  }

  .map-caption {
    text-align: center;
    color: #66615a;
    font-size: 0.75rem;
  }

  .map-message {
    color: #66615a;
    text-align: center;
    padding: 5rem 0;
  }

  /* Kartets utseende */

  .country-outline {
    fill: #bdb8ab;
    stroke: #85857d;
    stroke-width: 0.8;
    stroke-linejoin: round;
  }

  .map-marker {
    cursor: pointer;
    outline: none;
  }

  .marker-dot {
    fill: #ba1735;
    stroke: #e6dfd0;
    stroke-width: 1.5;
  }

  .map-marker.active .marker-dot {
    fill: #ba1735;
    stroke: #171b21;
    stroke-width: 2;
  }

  .map-marker:focus-visible .marker-dot {
    stroke: #171b21;
    stroke-width: 4;
  }

  .active-ring {
    fill: none;
    stroke: #ba1735;
    stroke-width: 1;
    opacity: 0.7;
    pointer-events: none;
  }

  .city-label {
    font-family: Arial, sans-serif;
    font-size: 15px;
    font-weight: 700;
    fill: #171b21;
    paint-order: stroke;
    stroke: #e6dfd0;
    stroke-width: 4;
    stroke-linejoin: round;
    pointer-events: none;
  }

  /* Informasjon om moderklubben */

  .map-information {
    min-width: 0;
  }

  .active-player {
    animation: reveal 0.5s ease both;
  }

  .pitch-figure {
    margin: 0;
  }

  .pitch-figure img {
    display: block;
    width: 100%;
    aspect-ratio: 16 / 10;
    object-fit: cover;
  }

  /* Midlertidig illustrasjon av fotballbane */

  .pitch-placeholder {
    position: relative;
    aspect-ratio: 16 / 10;
    background: #c8c8b4;
    display: flex;
    justify-content: center;
    align-items: center;
    overflow: hidden;
  }

  .pitch-placeholder svg {
    width: 85%;
    fill: none;
    stroke: #858b77;
    stroke-width: 1;
    opacity: 0.6;
  }

  .pitch-placeholder span {
    position: absolute;
    color: #494949;
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(2rem, 5vw, 4rem);
    letter-spacing: 0.1em;
  }

  figcaption,
  .photo-credit {
    color: #66615a;
    font-size: 0.7rem;
    margin-top: 0.5rem;
  }

  .location-label {
    color: #ba1735;
    text-transform: uppercase;
    font-size: 0.75rem;
    letter-spacing: 0.15em;
    margin-top: 2rem;
  }

  h3 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(3rem, 5vw, 5rem);
    font-weight: 400;
    line-height: 1;
    margin: 0.75rem 0;
  }

  .pitch-name {
    color: #66615a;
    font-size: 0.9rem;
  }

  .story {
    color: #494949;
    font-size: 1rem;
    line-height: 1.8;
  }

  /* Spillerprofil */

  .player-profile {
    display: flex;
    align-items: center;
    gap: 1.25rem;
    border-top: 1px solid #bdb6aa;
    padding-top: 1.5rem;
    margin-top: 2rem;
  }

  .player-portrait,
  .player-initials {
    width: 90px;
    aspect-ratio: 3 / 4;
    flex-shrink: 0;
  }

  .player-portrait {
    object-fit: cover;
    object-position: center top;
  }

  .player-initials {
    display: flex;
    align-items: center;
    justify-content: center;
    background: #bdb8ab;
    font-family: 'Bebas Neue', sans-serif;
    font-size: 2rem;
    color: #66615a;
  }

  .player-role {
    color: #ba1735;
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    margin: 0;
  }

  h4 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(1.75rem, 3vw, 3rem);
    font-weight: 400;
    line-height: 1;
    margin: 0.75rem 0;
  }

  .player-meta {
    color: #66615a;
    font-size: 0.8rem;
    line-height: 1.5;
  }

  .player-description {
    color: #494949;
    font-size: 0.9rem;
    line-height: 1.8;
    margin-top: 1.5rem;
  }

  /* Spillervelger */

  .player-navigation {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    border-top: 1px solid #bdb6aa;
    border-bottom: 1px solid #bdb6aa;
    margin-top: 4rem;
  }

  button {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.6rem;
    background: transparent;
    color: #494949;
    border: none;
    border-bottom: 2px solid transparent;
    padding: 1.25rem 0.5rem;
    font-family: inherit;
    cursor: pointer;
  }

  button:hover,
  button.active {
    color: #ba1735;
  }

  button.active {
    border-bottom-color: #ba1735;
  }

  button:focus-visible {
    outline: 2px solid #ba1735;
    outline-offset: -2px;
  }

  .navigation-dot {
    width: 7px;
    height: 7px;
    background: #8e8a82;
    border-radius: 50%;
  }

  button.active .navigation-dot {
    background: #ba1735;
  }

  .navigation-name {
    font-weight: 600;
    font-size: 0.9rem;
  }

  .navigation-city {
    color: #66615a;
    font-size: 0.75rem;
  }

  /* Kilder */

  .source {
    margin-top: 4rem;
    border-top: 1px solid #c4bdb1;
    padding-top: 1.5rem;
    color: #66615a;
    font-size: 0.75rem;
    line-height: 1.7;
  }

  .source p {
    max-width: 850px;
  }

  .source a {
    color: inherit;
    text-underline-offset: 3px;
  }

  .source a:hover {
    color: #171b21;
  }

  /* Animasjon */

  @keyframes reveal {
    from {
      opacity: 0;
      transform: translateY(10px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* Mobiltilpasning */

  @media (max-width: 768px) {
    .map-section {
      padding: 5rem 1.25rem;
    }

    h2 {
      font-size: clamp(3rem, 12vw, 6rem);
    }

    .intro {
      font-size: 1rem;
    }

    .map-layout {
      grid-template-columns: 1fr;
      gap: 2rem;
      margin-top: 2rem;
    }

    .map-container {
      width: 100%;
      max-width: 450px;
      margin: 0 auto;
    }

    .city-label {
      font-size: 20px;
    }

    .player-navigation {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      margin-top: 2.5rem;
    }

    .navigation-name {
      font-size: 0.8rem;
    }

    .navigation-city {
      font-size: 0.7rem;
    }

    .player-portrait,
    .player-initials {
      width: 70px;
    }
  }

  /* Redusert bevegelse */

  @media (prefers-reduced-motion: reduce) {
    .active-player {
      animation: none;
    }
  }
</style>
