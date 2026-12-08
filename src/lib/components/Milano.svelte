
<script lang="ts">
  import { onMount } from 'svelte';

  import {
    matchMoments,
    milanoSources
  } from '../data/milano';

  import {
    matchStats
  } from '../data/qualifyingMatches';

  let activeIndex = $state(0);
  let storyContainer: HTMLElement;

  let activeMoment = $derived(
    matchMoments[activeIndex]
  );

  const summary =
    matchStats[matchStats.length - 1].cumulative;

  // Fotografier legges inn senere.
  const images: {
    stadium: string | null;
    celebration: string | null;
  } = {
    stadium: null,
    celebration: null
  };

  // Oppdater resultatet etter scrollposisjon.
  onMount(() => {
    const steps = Array.from(
      storyContainer.querySelectorAll<HTMLElement>(
        '[data-step]'
      )
    );

    let frame = 0;

    function updateScore() {
      const trigger = window.innerHeight * 0.6;

      let current = 0;

      steps.forEach((step, index) => {
        if (step.getBoundingClientRect().top <= trigger) {
          current = index;
        }
      });

      activeIndex = current;
      frame = 0;
    }

    function handleScroll() {
      if (!frame) {
        frame = requestAnimationFrame(updateScore);
      }
    }

    window.addEventListener('scroll', handleScroll, {
      passive: true
    });

    window.addEventListener('resize', handleScroll);

    updateScore();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      cancelAnimationFrame(frame);
    };
  });
</script>

<section class="milano-section">

  <!-- Filmisk introduksjon -->
  <div class="stadium-hero">

    {#if images.stadium}
      <img
        src={images.stadium}
        alt="San Siro stadion i Milano"
        class="stadium-image"
        loading="lazy"
      />
    {/if}

    <div class="overlay"></div>

    <div class="hero-content">

      <p class="eyebrow">
        08 / Gjennombruddet
      </p>

      <p class="eyebrow">
        16. november 2025 · San Siro
      </p>

      <h2>
        Natten Norge<br />
        hadde ventet på.
      </h2>

      <p class="location">
        Milano, Italia.
      </p>

    </div>

  </div>

  <!-- Scrollstyrt kamp -->
  <div
    class="match-story"
    bind:this={storyContainer}
  >

    <!-- Fast resultattavle -->
    <div class="score-sticky">

      <div class="scoreboard">

        <p class="eyebrow">
          Italia – Norge
        </p>

        {#key activeMoment.id}

          <div class="score-content">

            <p class="minute">
              {activeMoment.minute}
            </p>

            <div class="score-row">

              <div class="team">
                <span class="flag italy"></span>
                <span>ITA</span>
              </div>

              <div
                class="score"
                class:leading={
                  activeMoment.norway >
                  activeMoment.italy
                }
              >
                {activeMoment.italy}–{activeMoment.norway}
              </div>

              <div class="team">
                <span class="flag norway"></span>
                <span>NOR</span>
              </div>

            </div>

            <p class="scorer">
              {activeMoment.scorer ?? activeMoment.minute}
            </p>

          </div>

        {/key}

        <div class="progress" aria-hidden="true">

          {#each matchMoments as moment, index (moment.id)}

            <span
              class:completed={index <= activeIndex}
            ></span>

          {/each}

        </div>

      </div>

    </div>

    <!-- Kampens vendepunkter -->
    <div class="story-steps">

      {#each matchMoments as moment, index (moment.id)}

        <article
          class="story-step"
          class:active={activeIndex === index}
          data-step={index}
        >

          <p class="eyebrow">
            {moment.minute}
          </p>

          <p class="step-score">
            Italia {moment.italy}–{moment.norway} Norge
          </p>

          <h3>{moment.title}</h3>

          <p class="description">
            {moment.description}
          </p>

          {#if moment.image}

            <figure>

              <img
                src={moment.image}
                alt={moment.title}
                loading="lazy"
              />

              {#if moment.imageCredit}
                <figcaption>
                  Foto: {moment.imageCredit}
                </figcaption>
              {/if}

              {#if moment.imageSource}
                <figcaption>
                  <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
                  <a href={moment.imageSource} target="_blank" rel="noopener noreferrer">
                    Bildekilde
                  </a>
                </figcaption>
              {/if}

            </figure>

          {/if}

        </article>

      {/each}

    </div>

  </div>

  <!-- Klimaks -->
  <div class="final-result">

    <p class="eyebrow">
      Full tid · San Siro
    </p>

    <p class="final-score">1–4</p>

    <h3>
      Norge er klare<br />
      for VM.
    </h3>

  </div>

  {#if images.celebration}

    <img
      class="celebration-image"
      src={images.celebration}
      alt="Norge feirer VM-kvalifiseringen"
      loading="lazy"
    />

  {/if}

  <!-- Oppsummering -->
  <div class="content">

    <div class="final-summary">

      <p class="eyebrow">
        En perfekt kvalifisering
      </p>

      <div class="stats">

        <div class="stat">
          <strong>
            {summary.wins}/{summary.games}
          </strong>
          <span>Seire</span>
        </div>

        <div class="stat">
          <strong>{summary.goalsFor}</strong>
          <span>Scorede mål</span>
        </div>

        <div class="stat">
          <strong>{summary.points}</strong>
          <span>Poeng</span>
        </div>

      </div>

    </div>

    <!-- Avsluttende overgang -->
    <div class="ending">

      <p class="eyebrow">1998 – 2026</p>

      <h2>
        En generasjon<br />
        ventet.
      </h2>

      <p class="ending-accent">
        Ventetiden er over.
      </p>

    </div>

    <!-- Kilder -->
    <div class="sources">

      <p class="eyebrow">Kilder og metode</p>

      <p>
        Kampforløpet er basert på dokumenterte
        scoringer og kampresultater.
        Sluttstatistikken er beregnet fra
        Norges åtte kvalifiseringskamper.
      </p>

      {#each milanoSources as source (source.url)}

        <p>
          <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
          <a href={source.url} target="_blank" rel="noopener noreferrer">
            {source.name}
          </a>
        </p>

      {/each}

    </div>

  </div>

</section>

<style>
  .milano-section {
    background: #0b1018;
    color: #f9f8f5;
  }

  .content {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
  }

  .eyebrow {
    color: #a0a7b2;
    text-transform: uppercase;
    letter-spacing: 0.2em;
    font-size: 0.75rem;
  }

  /* Filmisk introduksjon */

  .stadium-hero {
    position: relative;
    min-height: 100svh;
    display: flex;
    align-items: flex-end;
    isolation: isolate;
    overflow: hidden;
    background: radial-gradient(
      ellipse at 50% 20%,
      #263343,
      #0b1018 75%
    );
  }

  .stadium-image {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    z-index: -2;
  }

  .overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      to bottom,
      transparent,
      rgba(11, 16, 24, 0.45),
      #0b1018
    );
    z-index: -1;
  }

  .hero-content {
    width: 100%;
    max-width: 1200px;
    box-sizing: border-box;
    margin: 0 auto;
    padding: 6rem 2rem;
  }

  h2 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(4rem, 10vw, 10rem);
    font-weight: 400;
    line-height: 0.9;
    margin: 2rem 0;
  }

  .location {
    color: #c4c8ce;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    font-size: 0.9rem;
  }

  /* Scrollstyrt resultattavle */

  .match-story {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
    display: grid;
    grid-template-columns: 1fr 0.85fr;
    gap: clamp(2rem, 6vw, 5rem);
    align-items: start;
  }

  .score-sticky {
    position: sticky;
    top: 0;
    height: 100svh;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .scoreboard {
    width: 100%;
    text-align: center;
  }

  .score-content {
    animation: reveal 0.4s ease both;
  }

  .minute {
    color: #a0a7b2;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    font-size: 0.85rem;
    margin-top: 2rem;
  }

  .score-row {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: clamp(0.75rem, 2vw, 2rem);
  }

  .score {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(5rem, 10vw, 10rem);
    line-height: 1.3;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  }

  .score.leading {
    color: #81b99b;
  }

  .team {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.75rem;
    color: #a0a7b2;
    font-size: 0.8rem;
  }

  /* Flagg */

  .flag {
    display: block;
    width: clamp(35px, 5vw, 60px);
    aspect-ratio: 3 / 2;
  }

  .italy {
    background: linear-gradient(
      to right,
      #009246 33.33%,
      white 33.33%,
      white 66.66%,
      #ce2b37 66.66%
    );
  }

  .norway {
    background:
      linear-gradient(
        to right,
        transparent 28%,
        #00205b 28% 38%,
        transparent 38%
      ),
      linear-gradient(
        to bottom,
        transparent 44%,
        #00205b 44% 56%,
        transparent 56%
      ),
      linear-gradient(
        to right,
        transparent 23%,
        white 23% 43%,
        transparent 43%
      ),
      linear-gradient(
        to bottom,
        transparent 38%,
        white 38% 62%,
        transparent 62%
      ),
      #ba0c2f;
  }

  .scorer {
    color: #c4c8ce;
    font-size: 0.9rem;
    min-height: 1.5rem;
  }

  .progress {
    display: flex;
    justify-content: center;
    gap: 6px;
    margin-top: 2rem;
  }

  .progress span {
    width: 25px;
    height: 2px;
    background: #303744;
    transition: background 0.3s ease;
  }

  .progress span.completed {
    background: #81b99b;
  }

  /* Kampøyeblikk */

  .story-step {
    min-height: 85svh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    opacity: 0.65;
    transition: opacity 0.5s ease;
  }

  .story-step.active {
    opacity: 1;
  }

  .story-step h3 {
    font-family: 'Bebas Neue', sans-serif;
    font-weight: 400;
    font-size: clamp(3rem, 5vw, 5rem);
    line-height: 1;
    margin: 1.5rem 0;
  }

  .step-score {
    color: #a0a7b2;
    font-size: 0.85rem;
  }

  .description {
    color: #c4c8ce;
    font-size: 1.1rem;
    line-height: 1.8;
    max-width: 420px;
  }

  figure {
    margin: 2rem 0;
  }

  figure img {
    display: block;
    width: 100%;
  }

  figcaption {
    color: #a0a7b2;
    font-size: 0.75rem;
    margin-top: 0.5rem;
  }

  figcaption a {
    color: inherit;
  }

  /* Klimaks */

  .final-result {
    min-height: 100svh;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    padding: 4rem 1.25rem;
  }

  .final-score {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(9rem, 28vw, 26rem);
    line-height: 0.9;
    color: #81b99b;
    margin: 3rem 0;
  }

  .final-result h3 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(4rem, 9vw, 9rem);
    font-weight: 400;
    line-height: 0.9;
    margin: 0;
  }

  .celebration-image {
    display: block;
    width: 100%;
    max-height: 100svh;
    object-fit: cover;
  }

  /* Oppsummering */

  .final-summary {
    padding: 8rem 0;
    border-bottom: 1px solid #303744;
  }

  .stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem;
    margin-top: 3rem;
  }

  .stat {
    display: flex;
    flex-direction: column;
  }

  .stat strong {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(4rem, 11vw, 10rem);
    font-weight: 400;
    line-height: 1;
    color: #81b99b;
  }

  .stat span {
    color: #a0a7b2;
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.12em;
  }

  /* Avslutning */

  .ending {
    min-height: 85svh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    padding: 5rem 0;
  }

  .ending-accent {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(2.5rem, 6vw, 6rem);
    color: #e43a50;
    line-height: 1;
    margin: 1rem 0;
  }

  /* Kilder */

  .sources {
    padding: 3rem 0;
    border-top: 1px solid #303744;
    color: #a0a7b2;
    font-size: 0.8rem;
    line-height: 1.8;
  }

  .sources p {
    max-width: 750px;
  }

  .sources a {
    color: inherit;
    text-underline-offset: 3px;
  }

  @keyframes reveal {
    from {
      opacity: 0;
      transform: translateY(8px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* Mobil */

  @media (max-width: 768px) {
    .hero-content,
    .content {
      padding-left: 1.25rem;
      padding-right: 1.25rem;
    }

    h2 {
      font-size: clamp(3.5rem, 12vw, 6rem);
    }

    .match-story {
      display: block;
      padding: 0 1.25rem;
    }

    .score-sticky {
      height: 38svh;
      z-index: 2;
      background: #0b1018;
      border-bottom: 1px solid #303744;
    }

    .score {
      font-size: clamp(4rem, 16vw, 7rem);
    }

    .minute {
      margin-top: 0.75rem;
    }

    .story-step {
      min-height: 65svh;
      padding-top: 3rem;
      box-sizing: border-box;
      justify-content: flex-start;
    }

    .story-step h3 {
      font-size: 3rem;
    }

    .description {
      font-size: 1rem;
    }

    .stats {
      gap: 1rem;
    }

    .stat strong {
      font-size: clamp(3rem, 12vw, 6rem);
    }

    .stat span {
      font-size: 0.65rem;
      letter-spacing: 0.05em;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .score-content {
      animation: none;
    }

    .story-step {
      opacity: 1;
      transition: none;
      min-height: auto;
      padding: 3rem 0;
    }

    .score-sticky {
      position: relative;
      height: auto;
      padding: 3rem 0;
    }

    .progress span {
      transition: none;
    }
  }
</style>
