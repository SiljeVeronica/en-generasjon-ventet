
<script lang="ts">
  import { onMount } from 'svelte';

  import {
    matchStats,
    matchSources
  } from '../data/qualifyingMatches';

  // Den siste kampen spares til avslutningen.
  const matches = matchStats.slice(0, 7);
  const summary = matches[matches.length - 1].cumulative;

  let matchContainer: HTMLElement;
  let visible = $state(false);

  // Start animasjonen når kampoversikten blir synlig.
  onMount(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          visible = true;
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(matchContainer);

    return () => observer.disconnect();
  });

  function formatDate(date: string) {
    return new Intl.DateTimeFormat('nb-NO', {
      day: 'numeric',
      month: 'short',
      timeZone: 'UTC'
    }).format(new Date(date));
  }
</script>

<section class="road-section">

  <div class="content">

    <!-- Introduksjon -->
    <p class="eyebrow">07 / Veien tilbake</p>

    <h2>
      Kamp for kamp.<br />
      <span>Mål for mål.</span>
    </h2>

    <p class="intro">
      Mars 2025. En ny kvalifisering.
      Et nytt håp. Denne gangen skulle
      Norge få en helt annen start.
    </p>

    <!-- Målvisualisering -->
    <div
      class="match-container"
      class:visible
      bind:this={matchContainer}
    >

      <div class="chart-header">

        <p>VM-kvalifisering 2025</p>

        <div class="legend">
          <span>
            <i class="legend-dot norwegian"></i>
            Norske mål
          </span>

          <span>
            <i class="legend-dot opponent"></i>
            Innslupne mål
          </span>
        </div>

      </div>

      {#each matches as match, index (match.id)}

        <div class="match-row">

          <div class="match-info">

            <span class="match-date">
              {formatDate(match.date)}
            </span>

            <h3>{match.opponent}</h3>

            <span class="match-venue">
              {match.home ? 'Hjemme' : 'Borte'}
            </span>

          </div>

          <!-- Hver prikk representerer ett mål -->
          <div class="goals" aria-hidden="true">

            {#each Array.from({ length: match.goalsFor }, (_, i) => i) as goalIndex (goalIndex)}
              <span
                class="goal norwegian"
                style:--delay={`${index * 140 + goalIndex * 70}ms`}
              ></span>

            {/each}

            {#each Array.from({ length: match.goalsAgainst }, (_, i) => i) as goalIndex (goalIndex)}

              <span
                class="goal opponent"
                style:--delay={`${index * 140 + (match.goalsFor + goalIndex) * 70}ms`}
              ></span>

            {/each}

          </div>

          <div
            class="result"
            aria-label={`Norge ${match.goalsFor}, ${match.opponent} ${match.goalsAgainst}`}
          >
            {match.goalsFor}–{match.goalsAgainst}
          </div>

        </div>

      {/each}

    </div>

    <!-- Status før siste kamp -->
    <div class="summary">

      <p class="eyebrow">Før den siste kampen</p>

      <div class="summary-grid">

        <div class="stat">
          <strong>{summary.games}</strong>
          <span>Kamper</span>
        </div>

        <div class="stat">
          <strong>{summary.wins}</strong>
          <span>Seire</span>
        </div>

        <div class="stat">
          <strong>{summary.points}</strong>
          <span>Poeng</span>
        </div>

      </div>

      <p class="summary-text">
        Ikke ett eneste poengtap.
      </p>

    </div>

    <!-- Kilder -->
    <div class="source">

      <p>
        Resultatene viser Norges mål først,
        uavhengig av hjemme- eller bortekamp.
        Hver prikk representerer ett mål.
      </p>

      <p>
        Kilde:

        {#each matchSources as source (source.url)}
          <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
          <a href={source.url} target="_blank" rel="noopener noreferrer">
            {source.name}
          </a>
        {/each}
      </p>

    </div>

    <!-- Overgang til avslutningen -->
    <div class="transition">

      <p class="eyebrow">16. november 2025</p>

      <h4>
        Én kamp<br />
        gjensto.
      </h4>

      <p class="destination">Milano, Italia.</p>

      <span class="arrow" aria-hidden="true">
        ↓
      </span>

    </div>

  </div>

</section>

<style>
  .road-section {
    background: #0b1018;
    color: #f9f8f5;
    padding: clamp(5rem, 10vw, 10rem) 2rem 0;
  }

  .content {
    max-width: 1200px;
    margin: 0 auto;
  }

  .eyebrow {
    color: #a0a7b2;
    text-transform: uppercase;
    letter-spacing: 0.2em;
    font-size: 0.75rem;
  }

  h2 {
    font-family: 'Bebas Neue', sans-serif;
    font-weight: 400;
    font-size: clamp(4rem, 10vw, 10rem);
    line-height: 0.9;
    margin: 2rem 0;
  }

  h2 span {
    color: #81b99b;
  }

  .intro {
    font-size: 1.15rem;
    line-height: 1.8;
    color: #c4c8ce;
    max-width: 600px;
  }

  /* Målvisualisering */

  .match-container {
    margin: 5rem 0;
  }

  .chart-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 1rem;
    padding-bottom: 1.5rem;
    border-bottom: 1px solid #303744;
  }

  .chart-header > p {
    color: #a0a7b2;
    font-size: 0.8rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  .legend {
    display: flex;
    gap: 1.5rem;
  }

  .legend span {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: #a0a7b2;
    font-size: 0.75rem;
  }

  .legend-dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
  }

  .norwegian {
    background: #81b99b;
  }

  .opponent {
    background: #e43a50;
  }

  .match-row {
    display: grid;
    grid-template-columns: 160px 1fr 100px;
    align-items: center;
    gap: 2rem;
    padding: 1.75rem 0;
    border-bottom: 1px solid #252d38;
  }

  .match-date,
  .match-venue {
    color: #a0a7b2;
    font-size: 0.75rem;
  }

  h3 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 2rem;
    font-weight: 400;
    margin: 0.4rem 0;
    line-height: 1;
  }

  .goals {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    align-items: center;
    gap: clamp(4px, 1.2vw, 16px);
    max-width: 650px;
  }

  .goal {
    display: block;
    width: 100%;
    max-width: 32px;
    aspect-ratio: 1;
    border-radius: 50%;
    opacity: 0;
    transform: scale(0);
  }

  .visible .goal {
    animation: goalReveal 0.4s ease forwards;
    animation-delay: var(--delay);
  }

  .result {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 3rem;
    text-align: right;
    white-space: nowrap;
    color: #f9f8f5;
  }

  /* Oppsummering */

  .summary {
    padding: 3rem 0;
  }

  .summary-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem;
    margin: 2rem 0;
  }

  .stat {
    display: flex;
    flex-direction: column;
  }

  .stat strong {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(5rem, 13vw, 12rem);
    font-weight: 400;
    color: #81b99b;
    line-height: 1;
  }

  .stat span {
    color: #a0a7b2;
    font-size: 0.8rem;
    text-transform: uppercase;
    letter-spacing: 0.15em;
  }

  .summary-text {
    font-size: clamp(1.1rem, 2vw, 1.5rem);
    color: #c4c8ce;
    margin-top: 3rem;
  }

  /* Kilder */

  .source {
    color: #a0a7b2;
    font-size: 0.75rem;
    line-height: 1.7;
    border-top: 1px solid #303744;
    padding-top: 1rem;
    margin-top: 2rem;
  }

  .source a {
    color: inherit;
    text-underline-offset: 3px;
  }

  .source a:hover {
    color: #f9f8f5;
  }

  /* Filmisk overgang */

  .transition {
    min-height: 75vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 5rem 0;
  }

  h4 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(5rem, 14vw, 14rem);
    font-weight: 400;
    line-height: 0.85;
    margin: 2rem 0;
  }

  .destination {
    color: #a0a7b2;
    font-size: 1.1rem;
    letter-spacing: 0.15em;
  }

  .arrow {
    color: #a0a7b2;
    font-size: 2rem;
    margin-top: 3rem;
  }

  @keyframes goalReveal {
    from {
      opacity: 0;
      transform: scale(0);
    }

    to {
      opacity: 1;
      transform: scale(1);
    }
  }

  /* Mobil */

  @media (max-width: 768px) {
    .road-section {
      padding: 5rem 1.25rem 0;
    }

    h2 {
      font-size: clamp(3rem, 12vw, 6rem);
    }

    .intro {
      font-size: 1rem;
    }

    .match-container {
      margin: 3rem 0;
    }

    .match-row {
      grid-template-columns: 75px minmax(0, 1fr) 45px;
      gap: 0.75rem;
      padding: 1.25rem 0;
    }

    h3 {
      font-size: 1.4rem;
    }

    .match-date,
    .match-venue {
      font-size: 0.65rem;
    }

    .result {
      font-size: 1.8rem;
    }

    .goals {
      gap: 4px;
    }

    .legend {
      gap: 1rem;
    }

    .summary-grid {
      gap: 1rem;
    }

    .stat strong {
      font-size: clamp(4rem, 15vw, 7rem);
    }

    .stat span {
      font-size: 0.7rem;
    }

    .transition {
      min-height: 65vh;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .goal,
    .visible .goal {
      opacity: 1;
      transform: none;
      animation: none;
    }
  }
</style>
