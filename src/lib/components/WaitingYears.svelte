
<script lang="ts">
  import { onMount } from 'svelte';
  import { milestones } from '../data/footballHistory';

  // Scrollposisjon og årstall
  let section: HTMLElement;
  let progress = $state(0);

  let year = $derived(
    Math.round(1998 + progress * 28)
  );

  let yearsPassed = $derived(year - 1998);

  // Finn den aktive historiske hendelsen
  let activeMilestone = $derived(
    [...milestones].reverse().find(
      (milestone) => year >= milestone.year
    ) ?? milestones[0]
  );

  // Oppdater fremdriften når brukeren scroller
  onMount(() => {
    function handleScroll() {
      const rect = section.getBoundingClientRect();
      const distance = section.offsetHeight - window.innerHeight;

      progress = Math.min(
        1,
        Math.max(0, -rect.top / Math.max(1, distance))
      );
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  });
</script>

<section class="waiting-section" bind:this={section}>
  <div class="sticky-content">

    <!-- Historisk fortelling -->
    <div class="story-layout">

      <!-- Årsteller -->
      <div class="year-column">
        <p class="eyebrow">En generasjon ventet</p>

        <h2>{year}</h2>

        <p class="years">{yearsPassed} år</p>

        <p class="description">
          Siden VM i 1998
        </p>
      </div>

      <!-- Aktiv historisk hendelse -->
      {#key activeMilestone.year}
        <div class="story-column">

          <p class="period">
            {activeMilestone.period}
          </p>

          <h3>{activeMilestone.title}</h3>

          <p class="coach-label">Landslagssjef</p>

          <p class="coach">
            {activeMilestone.coach}
          </p>

          <p class="story-description">
            {activeMilestone.description}
          </p>

          <p class="highlight">
            {activeMilestone.highlight}
          </p>

        </div>
      {/key}

    </div>

    <!-- Tidslinje -->
    <div class="timeline-container">

      <!-- Fremdriftslinje -->
      <div class="timeline">
        <div
          class="timeline-progress"
          style:width={`${progress * 100}%`}
        ></div>
      </div>

      <!-- Historiske markører -->
      <div class="timeline-markers">
        {#each milestones as milestone (milestone.year)}
          <div
            class="milestone-marker"
            class:active={activeMilestone.year === milestone.year}
            style:left={`${((milestone.year - 1998) / 28) * 100}%`}
          >
            <span class="dot"></span>

            {#if activeMilestone.year === milestone.year
              && milestone.year !== 1998
              && milestone.year !== 2026}
              <span class="marker-year">
                {milestone.year}
              </span>
            {/if}
          </div>
        {/each}
      </div>

      <!-- Start- og sluttår -->
      <div class="timeline-labels">
        <span>1998</span>
        <span>2026</span>
      </div>

    </div>

  </div>
</section>

<style>
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap');

  /* Scrollseksjon */

  .waiting-section {
    height: 700vh;
    background: #0b1018;
    color: #f9f8f5;
  }

  .sticky-content {
    position: sticky;
    top: 0;
    height: 100svh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 2rem;
    box-sizing: border-box;
  }

  /* Layout */

  .story-layout {
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    gap: clamp(2rem, 6vw, 6rem);
    width: 100%;
    max-width: 1200px;
    text-align: left;
    margin-bottom: 3rem;
  }

  .year-column,
  .story-column {
    min-width: 0;
  }

  /* Årsteller */

  .eyebrow {
    text-transform: uppercase;
    letter-spacing: 0.25em;
    font-size: 0.75rem;
    color: #a0a7b2;
  }

  h2 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(6rem, 17vw, 16rem);
    font-variant-numeric: tabular-nums;
    font-weight: 400;
    line-height: 1;
    margin: 0;
  }

  .years {
    color: #e43a50;
    font-size: 2rem;
    font-weight: 700;
    margin: 0;
  }

  .description {
    color: #a0a7b2;
    margin-bottom: 3rem;
  }

  /* Historisk fortelling */

  .story-column {
    animation: reveal 0.6s ease both;
  }

  .period {
    color: #e43a50;
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.2em;
    font-weight: 600;
  }

  h3 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(2rem, 4vw, 4rem);
    line-height: 1;
    margin: 1rem 0 2rem;
    font-weight: 400;
  }

  .coach-label {
    color: #a0a7b2;
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    margin-bottom: 0.4rem;
  }

  .coach {
    font-size: 1.2rem;
    font-weight: 600;
    margin-top: 0;
  }

  .story-description {
    color: #c4c8ce;
    font-size: 1.1rem;
    line-height: 1.7;
  }

  .highlight {
    border-top: 1px solid #303744;
    padding-top: 1.5rem;
    font-size: 1.3rem;
    font-weight: 700;
  }

  /* Tidslinje */

  .timeline-container {
    width: 100%;
    max-width: 1200px;
    flex-shrink: 0;
  }

  .timeline {
    width: 100%;
    height: 3px;
    background: #303744;
  }

  .timeline-progress {
    height: 100%;
    background: #ba1735;
  }

  /* Markører under tidslinjen */

  .timeline-markers {
    position: relative;
    width: 100%;
    height: 8px;
    margin-top: 10px;
  }

  .milestone-marker {
    position: absolute;
    top: 0;
    transform: translateX(-50%);
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .dot {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: #59616c;
    transition: background-color 0.3s ease;
  }

  .milestone-marker.active .dot {
    background: #f9f8f5;
  }

  .marker-year {
    position: absolute;
    top: 21px;
    color: #f9f8f5;
    font-size: 0.8rem;
    white-space: nowrap;
  }

  .timeline-labels {
    display: flex;
    justify-content: space-between;
    margin-top: 13px;
    color: #a0a7b2;
    font-size: 0.8rem;
  }

  /* Animasjoner */

  @keyframes reveal {
    from {
      opacity: 0;
      transform: translateY(15px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* Mobiltilpasning */

  @media (max-width: 768px) {
    .sticky-content {
      padding: 1.25rem;
    }

    .story-layout {
      grid-template-columns: 1fr;
      gap: 0.5rem;
      margin-bottom: 1rem;
    }

    h2 {
      font-size: clamp(4rem, 22vw, 8rem);
    }

    .years {
      font-size: 1.5rem;
    }

    .description {
      margin-bottom: 0;
    }

    .story-description {
      font-size: 0.9rem;
      line-height: 1.5;
    }

    h3 {
      margin: 0.5rem 0 1rem;
    }

    .highlight {
      font-size: 1rem;
      padding-top: 0.75rem;
    }

    .marker-year {
      display: none;
    }

    .dot {
      width: 4px;
      height: 4px;
    }
  }

  /* Redusert bevegelse */

  @media (prefers-reduced-motion: reduce) {
    .story-column {
      animation: none;
    }

    .dot {
      transition: none;
    }
  }
</style>
