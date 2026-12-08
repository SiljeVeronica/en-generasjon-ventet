
<script lang="ts">
  import { scaleLinear, line } from 'd3';
  import { fifaRankings } from '../data/fifaRanking';

  // Grafens dimensjoner
  const width = 1000;
  const height = 420;

  const margin = {
    top: 25,
    right: 30,
    bottom: 45,
    left: 45
  };

  // Første og siste år i datasettet
  const firstYear = fifaRankings[0].year;
  const lastYear = fifaRankings[fifaRankings.length - 1].year;

  // Aktivt datapunkt
  let activeIndex = $state(fifaRankings.length - 1);
  let activeRanking = $derived(fifaRankings[activeIndex]);

  // X-akse: oversetter årstall til koordinater
  const x = scaleLinear()
    .domain([firstYear, lastYear])
    .range([margin.left, width - margin.right]);

  // Y-akse: førsteplass øverst
  const y = scaleLinear()
    .domain([1, 100])
    .range([margin.top, height - margin.bottom]);

  // Generer grafens linje fra datasettet
  const rankingLine = line<(typeof fifaRankings)[number]>()
    .x((d) => x(d.year))
    .y((d) => y(d.rank));

  const path = rankingLine(fifaRankings) ?? '';

  // Verdier langs aksene
  const yTicks = [1, 20, 40, 60, 80, 100];
  const xTicks = [1998, 2005, 2010, 2015, 2020, lastYear];

  // Oppdater aktivt år ved musebevegelse eller berøring
  function handlePointer(event: PointerEvent) {
    const svg = event.currentTarget as SVGSVGElement;
    const matrix = svg.getScreenCTM();

    if (!matrix) return;

    const point = svg.createSVGPoint();

    point.x = event.clientX;
    point.y = event.clientY;

    const position = point.matrixTransform(matrix.inverse());
    const selectedYear = Math.round(x.invert(position.x));

    activeIndex = Math.max(
      0,
      Math.min(
        fifaRankings.length - 1,
        selectedYear - firstYear
      )
    );
  }
</script>

<section class="ranking-section">
  <div class="content">

    <!-- Introduksjon -->
    <p class="eyebrow">03 / Utviklingen</p>

    <h2>
      Fra toppen til bunnen.<br />
      Og tilbake igjen.
    </h2>

    <p class="intro">
      Mens mesterskapene uteble, endret også Norges
      posisjon i verdensfotballen seg. Fra en plass
      blant verdens beste til flere år langt nede
      på FIFA-rankingen.
    </p>

    <!-- Valgt år og ranking -->
    <div class="chart-header">
      <div>
        <p class="selected-year">
          {activeRanking.year}
        </p>

        <p class="selected-rank">
          {activeRanking.rank}<span>. plass</span>
        </p>
      </div>

      <p class="chart-label">
        FIFA verdensranking
      </p>
    </div>

    <!-- Interaktiv SVG-graf -->
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Norges historiske FIFA-ranking"
      onpointermove={handlePointer}
      onpointerdown={handlePointer}
    >

      <!-- Horisontale hjelpelinjer -->
      {#each yTicks as tick (tick)}
        <line
          x1={margin.left}
          x2={width - margin.right}
          y1={y(tick)}
          y2={y(tick)}
          class="grid-line"
        />

        <text
          x={margin.left - 12}
          y={y(tick) + 5}
          text-anchor="end"
          class="axis-label"
        >
          {tick}
        </text>
      {/each}

      <!-- Årstall langs X-aksen -->
      {#each xTicks as tick (tick)}
        <text
          x={x(tick)}
          y={height - 10}
          text-anchor="middle"
          class="axis-label"
        >
          {tick}
        </text>
      {/each}

      <!-- Rankinglinjen -->
      <path
        d={path}
        class="ranking-line"
        fill="none"
      />

      <!-- Aktiv vertikal hjelpelinje -->
      <line
        x1={x(activeRanking.year)}
        x2={x(activeRanking.year)}
        y1={margin.top}
        y2={height - margin.bottom}
        class="active-line"
      />

      <!-- Aktivt datapunkt -->
      <circle
        cx={x(activeRanking.year)}
        cy={y(activeRanking.rank)}
        r="7"
        class="active-point"
      />

    </svg>

    <!-- Kontroll for tastatur og mobil -->
    <div class="year-selector">
      <label for="ranking-year">
        Utforsk årstall
      </label>

      <input
        id="ranking-year"
        type="range"
        min="0"
        max={fifaRankings.length - 1}
        step="1"
        bind:value={activeIndex}
        aria-valuetext={`${activeRanking.year}: ${activeRanking.rank}. plass`}
      />
    </div>

    <!-- Kilder og metode -->
    <div class="source">
      <p>
        Grafen viser foreløpige årsdata.
        Årsverdiene skal kontrolleres mot FIFAs
        offisielle historiske ranking før publisering.
      </p>

      <a
        href="https://inside.fifa.com/fifa-rankings/world-ranking/NOR"
        target="_blank"
        rel="noopener noreferrer"
      >
        Kildegrunnlag: FIFA
      </a>
    </div>

  </div>
</section>

<style>
  /* Seksjon og layout */

  .ranking-section {
    background: #e6dfd0;
    color: #171b21;
    padding: clamp(5rem, 10vw, 10rem) 2rem;
  }

  .content {
    max-width: 1200px;
    margin: 0 auto;
  }

  .eyebrow {
    text-transform: uppercase;
    letter-spacing: 0.2em;
    font-size: 0.75rem;
    color: #66615a;
  }

  /* Introduksjon */

  h2 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(3rem, 7vw, 7rem);
    font-weight: 400;
    line-height: 0.95;
    margin: 2rem 0;
  }

  .intro {
    max-width: 650px;
    font-size: 1.15rem;
    line-height: 1.8;
    color: #494949;
  }

  /* Aktiv statistikk */

  .chart-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    margin-top: 5rem;
    margin-bottom: 1.5rem;
  }

  .selected-year {
    color: #66615a;
    font-size: 0.9rem;
    letter-spacing: 0.15em;
    margin: 0;
  }

  .selected-rank {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(4rem, 9vw, 8rem);
    color: #ba1735;
    line-height: 1;
    margin: 0.5rem 0 0;
    font-variant-numeric: tabular-nums;
  }

  .selected-rank span {
    font-size: 0.4em;
  }

  .chart-label {
    color: #66615a;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    font-size: 0.75rem;
  }

  /* Grafens utseende */

  svg {
    display: block;
    width: 100%;
    height: auto;
    cursor: crosshair;
    overflow: visible;
    touch-action: pan-y;
  }

  .grid-line {
    stroke: #c4bdb1;
    stroke-width: 1;
  }

  .axis-label {
    fill: #66615a;
    font-size: 13px;
    font-family: Arial, sans-serif;
  }

  .ranking-line {
    stroke: #ba1735;
    stroke-width: 3;
    stroke-linejoin: round;
    stroke-linecap: round;
  }

  .active-line {
    stroke: #77716a;
    stroke-width: 1;
    stroke-dasharray: 4 5;
  }

  .active-point {
    fill: #ba1735;
    stroke: #e6dfd0;
    stroke-width: 3;
  }

  /* Årstallvelger */

  .year-selector {
    margin: 2rem 0;
  }

  .year-selector label {
    display: block;
    font-size: 0.75rem;
    color: #66615a;
    margin-bottom: 0.75rem;
  }

  .year-selector input {
    width: 100%;
    accent-color: #ba1735;
    cursor: pointer;
    margin: 0;
  }

  /* Kilder */

  .source {
    border-top: 1px solid #c4bdb1;
    padding-top: 1rem;
    margin-top: 2rem;
    font-size: 0.75rem;
    line-height: 1.6;
    color: #66615a;
  }

  .source a {
    color: inherit;
    text-underline-offset: 3px;
  }

  /* Mobiltilpasning */

  @media (max-width: 768px) {
    .ranking-section {
      padding: 5rem 1.25rem;
    }

    .intro {
      font-size: 1rem;
    }

    .chart-header {
      margin-top: 3rem;
    }

    .chart-label {
      font-size: 0.6rem;
    }

    .axis-label {
      font-size: 22px;
    }

    .ranking-line {
      stroke-width: 4;
    }
  }
</style>
