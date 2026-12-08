
<script lang="ts">
  import { scaleLinear } from 'd3';
  import { coachStats, coachSources } from '../data/coaches';

  // Tilgjengelige statistikkvisninger
  type Metric = 'results' | 'wins' | 'games' | 'points';

  let activeMetric = $state<Metric>('results');

  const metrics: { id: Metric; label: string }[] = [
    { id: 'results', label: 'Kampresultater' },
    { id: 'wins', label: 'Seiersprosent' },
    { id: 'games', label: 'Antall kamper' },
    { id: 'points', label: 'Poengsnitt' }
  ];

  // Utelater midlertidige trenere fra sammenligningen
  const displayedCoaches = coachStats.filter(
    (coach) => !coach.interim
  );

  // Største antall kamper i datasettet
  const maxGames = Math.max(
    ...displayedCoaches.map((coach) => coach.games)
  );

  // D3-skalaer
  const percentageScale = scaleLinear()
    .domain([0, 100])
    .range([0, 100]);

  const gamesScale = scaleLinear()
    .domain([0, maxGames])
    .range([0, 100]);

  const pointsScale = scaleLinear()
    .domain([0, 3])
    .range([0, 100]);

  // Type for beregnet trenerstatistikk
  type CoachStat = (typeof coachStats)[number];

  // Norsk tallformatering
  function formatNumber(value: number, decimals = 1) {
    return value.toLocaleString('nb-NO', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  }

  // Beregn bredden på søylen
  function getBarWidth(coach: CoachStat, metric: Metric) {
    switch (metric) {
      case 'wins':
        return percentageScale(coach.winPercentage);

      case 'games':
        return gamesScale(coach.games);

      case 'points':
        return pointsScale(coach.pointsPerGame);

      default:
        return 100;
    }
  }

  // Verdien som vises ved siden av treneren
  function getDisplayValue(coach: CoachStat, metric: Metric) {
    switch (metric) {
      case 'wins':
        return `${formatNumber(coach.winPercentage)} %`;

      case 'games':
        return `${coach.games} kamper`;

      case 'points':
        return formatNumber(coach.pointsPerGame, 2);

      default:
        return `${coach.wins} – ${coach.draws} – ${coach.losses}`;
    }
  }

  // Forklaring av valgt statistikk
  const descriptions: Record<Metric, string> = {
    results: 'Fordelingen av seire, uavgjorte og tap.',
    wins: 'Andelen landskamper treneren har vunnet.',
    games: 'Totalt antall A-landskamper som landslagssjef.',
    points: 'Beregnet poengsnitt med tre poeng for seier og ett for uavgjort.'
  };
</script>

<section class="coaches-section">
  <div class="content">

    <!-- Introduksjon -->
    <p class="eyebrow">04 / Landslagstrenerne</p>

    <h2>Mennene som skulle snu det.</h2>

    <p class="intro">
      Ulike trenere. Ulike filosofier. Samme ambisjon.
      Gjennom flere tiår forsøkte norske landslagssjefer
      å finne oppskriften på suksess.
    </p>

    <!-- Valg av statistikk -->
    <div
      class="metric-controls"
      role="group"
      aria-label="Velg trenerstatistikk"
    >
      {#each metrics as metric (metric.id)}
        <button
          type="button"
          class:active={activeMetric === metric.id}
          aria-pressed={activeMetric === metric.id}
          onclick={() => activeMetric = metric.id}
        >
          {metric.label}
        </button>
      {/each}
    </div>

    <p class="metric-description">
      {descriptions[activeMetric]}
    </p>

    <!-- Tegnforklaring -->
    {#if activeMetric === 'results'}
      <div class="legend">
        <div class="legend-item">
          <span class="legend-color win"></span>
          Seier
        </div>

        <div class="legend-item">
          <span class="legend-color draw"></span>
          Uavgjort
        </div>

        <div class="legend-item">
          <span class="legend-color loss"></span>
          Tap
        </div>
      </div>
    {/if}

    <!-- Trenerstatistikk -->
    <div class="coach-chart">

      {#each displayedCoaches as coach (coach.id)}
        <div class="coach-row">

          <div class="coach-header">
            <div>
              <h3>{coach.name}</h3>
              <p class="period">{coach.period}</p>
            </div>

            <span class="value">
              {getDisplayValue(coach, activeMetric)}
            </span>
          </div>

          <!-- Søylediagram -->
          <div
            class="bar-track"
            role="img"
            aria-label={`${coach.name}: ${
              activeMetric === 'results'
                ? `${coach.wins} seire, ${coach.draws} uavgjorte og ${coach.losses} tap`
                : `${descriptions[activeMetric]} ${getDisplayValue(coach, activeMetric)}`
            }`}
          >

            {#if activeMetric === 'results'}

              <div
                class="bar-segment win"
                style:width={`${coach.winPercentage}%`}
              ></div>

              <div
                class="bar-segment draw"
                style:width={`${coach.drawPercentage}%`}
              ></div>

              <div
                class="bar-segment loss"
                style:width={`${coach.lossPercentage}%`}
              ></div>

            {:else}

              <div
                class="single-bar"
                style:width={`${getBarWidth(coach, activeMetric)}%`}
              ></div>

            {/if}

          </div>

        </div>
      {/each}

    </div>

    <!-- Kilder og metode -->
    <div class="source">

      <p>
        Foreløpig statistikk for herrenes A-landslag.
        Drillos første trenerperiode er inkludert som
        historisk referanse. Midlertidige trenere er
        utelatt fra sammenligningen.
      </p>

      <p>
        Poengsnitt er beregnet med tre poeng for seier
        og ett for uavgjort, også i privatlandskamper.
        Motstandernes styrke og kampenes betydning
        er ikke hensyntatt.
      </p>

      <p>
        Tallene og kildehenvisningene skal
        kvalitetssikres før publisering.
      </p>

      <p class="source-links">
        Kilder:

        {#each Object.values(coachSources) as source, index (source.url)}
          {#if index > 0}
            <span> / </span>
          {/if}

          <!-- Eksterne kildelenker -->
          <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
          <a href={source.url} target="_blank" rel="noopener noreferrer">
            {source.name}
          </a>
        {/each}
      </p>

    </div>

  </div>
</section>

<style>
  /* Seksjon og layout */

  .coaches-section {
    background: #0b1018;
    color: #f9f8f5;
    padding: clamp(5rem, 10vw, 10rem) 2rem;
  }

  .content {
    max-width: 1200px;
    margin: 0 auto;
  }

  /* Introduksjon */

  .eyebrow {
    color: #a0a7b2;
    text-transform: uppercase;
    letter-spacing: 0.2em;
    font-size: 0.75rem;
  }

  h2 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(3rem, 7vw, 7rem);
    font-weight: 400;
    line-height: 0.95;
    max-width: 900px;
    margin: 2rem 0;
  }

  .intro {
    max-width: 650px;
    color: #c4c8ce;
    font-size: 1.15rem;
    line-height: 1.8;
  }

  /* Statistikkvelger */

  .metric-controls {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    border-bottom: 1px solid #303744;
    margin-top: 4rem;
  }

  button {
    position: relative;
    background: transparent;
    color: #a0a7b2;
    border: none;
    border-bottom: 2px solid transparent;
    padding: 1rem 1.25rem;
    font-size: 0.85rem;
    font-family: inherit;
    cursor: pointer;
    transition: color 0.2s ease;
  }

  button:hover {
    color: #f9f8f5;
  }

  button.active {
    color: #f9f8f5;
    border-bottom-color: #e43a50;
  }

  button:focus-visible {
    outline: 2px solid #f9f8f5;
    outline-offset: -3px;
  }

  .metric-description {
    color: #a0a7b2;
    font-size: 0.85rem;
    line-height: 1.6;
    margin: 1.5rem 0;
  }

  /* Tegnforklaring */

  .legend {
    display: flex;
    flex-wrap: wrap;
    gap: 1.5rem;
    margin-bottom: 2.5rem;
  }

  .legend-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: #a0a7b2;
    font-size: 0.75rem;
  }

  .legend-color {
    display: block;
    width: 10px;
    height: 10px;
  }

  /* Treneroversikt */

  .coach-chart {
    display: flex;
    flex-direction: column;
    gap: 2rem;
    margin: 2rem 0 4rem;
  }

  .coach-row {
    width: 100%;
  }

  .coach-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    margin-bottom: 0.8rem;
  }

  h3 {
    font-size: 1.1rem;
    font-weight: 600;
    margin: 0;
  }

  .period {
    color: #a0a7b2;
    font-size: 0.8rem;
    margin: 0.4rem 0 0;
  }

  .value {
    color: #f9f8f5;
    font-size: 0.95rem;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }

  /* Søylediagram */

  .bar-track {
    display: flex;
    width: 100%;
    height: 20px;
    background: #252d38;
    overflow: hidden;
  }

  .bar-segment,
  .single-bar {
    height: 100%;
    flex-shrink: 0;
    transition: width 0.5s ease;
  }

  .win {
    background: #81b99b;
  }

  .draw {
    background: #697380;
  }

  .loss {
    background: #ba1735;
  }

  .single-bar {
    background: #81b99b;
  }

  /* Kilder */

  .source {
    border-top: 1px solid #303744;
    padding-top: 1.5rem;
    color: #a0a7b2;
    font-size: 0.75rem;
    line-height: 1.7;
  }

  .source p {
    max-width: 850px;
  }

  .source a {
    color: inherit;
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  .source a:hover {
    color: #f9f8f5;
  }

  /* Mobiltilpasning */

  @media (max-width: 768px) {
    .coaches-section {
      padding: 5rem 1.25rem;
    }

    .intro {
      font-size: 1rem;
    }

    .metric-controls {
      margin-top: 2.5rem;
    }

    button {
      font-size: 0.75rem;
      padding: 0.8rem;
    }

    h3 {
      font-size: 0.95rem;
    }

    .value {
      font-size: 0.8rem;
    }

    .coach-chart {
      gap: 1.75rem;
    }

    .bar-track {
      height: 16px;
    }
  }

  /* Redusert bevegelse */

  @media (prefers-reduced-motion: reduce) {
    button,
    .bar-segment,
    .single-bar {
      transition: none;
    }
  }
</style>
