
<script lang="ts">
  import { onMount } from 'svelte';

  let section: HTMLElement;
  let progress = $state(0);

  let year = $derived(
    Math.round(1998 + progress * 28)
  );

  let yearsPassed = $derived(year - 1998);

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
    <p class="eyebrow">En generasjon uten VM</p>

    <h2>{year}</h2>

    <p class="years">{yearsPassed} år</p>

    <p class="description">
      Siden Norges VM-deltakelse i 1998.
    </p>

    <div class="timeline">
      <div
        class="timeline-progress"
        style:width={`${progress * 100}%`}
      ></div>
    </div>

    <div class="timeline-labels">
      <span>1998</span>
      <span>2026</span>
    </div>
  </div>
</section>

<style>
  .waiting-section {
    height: 350vh;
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
    text-align: center;
  }

  .eyebrow {
    text-transform: uppercase;
    letter-spacing: 0.25em;
    font-size: 0.75rem;
    color: #a0a7b2;
  }

  h2 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(7rem, 22vw, 20rem);
    font-variant-numeric: tabular-nums;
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

  .timeline {
    width: min(600px, 90%);
    height: 3px;
    background: #303744;
  }

  .timeline-progress {
    height: 100%;
    background: #ba1735;
  }

  .timeline-labels {
    width: min(600px, 90%);
    display: flex;
    justify-content: space-between;
    margin-top: 1rem;
    color: #a0a7b2;
    font-size: 0.8rem;
  }

  @media (prefers-reduced-motion: reduce) {
    .waiting-section {
      height: 100vh;
    }
  }
</style>
