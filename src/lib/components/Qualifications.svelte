
<script lang="ts">
  import { onMount } from 'svelte';
  import { qualifications } from '../data/qualifications';

  let section: HTMLElement;
  let visible = $state(false);

  // Mislykkede kvalifiseringer
  const failed = qualifications.filter(
    (qualification) => !qualification.qualified
  );

  // Resultater fra VM-kvalifiseringen i 2025
  const breakthroughStats = [
    { value: 8, label: 'Kamper' },
    { value: 8, label: 'Seire' },
    { value: 24, label: 'Poeng' }
  ];

  // Aktiver animasjoner når seksjonen blir synlig
  onMount(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          visible = true;
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  });
</script>

<section
  class="qualification-section"
  class:visible
  bind:this={section}
>
  <div class="content">

    <!-- Introduksjon -->
    <p class="eyebrow">02 / Veien til mesterskap</p>

    <div class="intro">
      <span class="big-number">{failed.length}</span>

      <div class="intro-text">
        <h2>Forsøk.<br />Ingen mesterskap.</h2>

        <p>
          Seks verdensmesterskap. Seks europamesterskap.
          Nye trenere, nye spillere og nye forhåpninger.
          Men hver gang måtte Norge vente litt lenger.
        </p>
      </div>
    </div>

    <!-- Mislykkede kvalifiseringer -->
    <div class="attempts">
      {#each failed as qualification, index (qualification.year)}
        <div
          class="attempt"
          style:--delay={`${index * 100}ms`}
        >
          <span class="result" aria-label="Ikke kvalifisert">
            ×
          </span>

          <span class="tournament">
            {qualification.tournament}
          </span>

          <span class="year">
            {qualification.year}
          </span>
        </div>
      {/each}
    </div>

    <!-- Gjennombruddet -->
    <div class="breakthrough">

      <p class="eyebrow breakthrough-label">
        VM 2026 / Gjennombruddet
      </p>

      <h3>Det trettende forsøket.</h3>

      <p class="breakthrough-description">
        Denne gangen var det ingen tvil.
      </p>

      <!-- Kvalifiseringsstatistikk -->
      <div class="stats">
        {#each breakthroughStats as stat, index (stat.label)}
          <div
            class="stat"
            style:--delay={`${1500 + index * 200}ms`}
          >
            <span class="stat-value">
              {stat.value}
            </span>

            <span class="stat-label">
              {stat.label}
            </span>
          </div>
        {/each}
      </div>

      <p class="closing-text">
        For første gang på 28 år skulle Norge
        igjen spille et verdensmesterskap.
      </p>

      <a
        class="source"
        href="https://www.uefa.com/european-qualifiers/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Kilde: UEFA – VM-kvalifiseringen 2025
      </a>

    </div>
  </div>
</section>

<style>
  /* Seksjon og layout */

  .qualification-section {
    background: #0b1018;
    color: #f9f8f5;
    padding: clamp(5rem, 10vw, 8rem) 2rem;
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

  /* Introduksjon */

  .intro {
    display: grid;
    grid-template-columns: 0.8fr 1.2fr;
    align-items: center;
    gap: clamp(2rem, 6vw, 6rem);
    margin: 3rem 0 2.5rem;
  }

  .big-number {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(10rem, 25vw, 23rem);
    color: #ba1735;
    line-height: 0.85;
  }

  h2 {
    font-family: 'Bebas Neue', sans-serif;
    font-weight: 400;
    font-size: clamp(3rem, 6vw, 6rem);
    line-height: 0.95;
    margin: 0 0 1.5rem;
  }

  .intro-text p {
    color: #c4c8ce;
    font-size: 1.1rem;
    line-height: 1.8;
    max-width: 540px;
  }

  /* Mislykkede kvalifiseringer */

  .attempts {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    gap: 1rem;
    padding: 1rem 0 2rem;
  }

  .attempt {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .visible .attempt {
    animation: reveal 0.5s ease both;
    animation-delay: var(--delay);
  }

  .result {
    color: #c34254;
    font-size: 3rem;
    font-weight: 300;
    line-height: 1;
    margin-bottom: 1rem;
  }

  .tournament {
    color: #a0a7b2;
    font-size: 0.7rem;
    letter-spacing: 0.12em;
  }

  .year {
    color: #f9f8f5;
    font-size: 1rem;
    margin-top: 0.4rem;
    font-variant-numeric: tabular-nums;
  }

  /* Gjennombruddet */

  .breakthrough {
    border-top: 1px solid #303744;
    margin-top: 3rem;
    padding-top: 4rem;
  }

  .breakthrough-label {
    color: #81b99b;
  }

  h3 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(3rem, 6vw, 6rem);
    font-weight: 400;
    line-height: 1;
    margin: 1.5rem 0;
  }

  .breakthrough-description {
    color: #c4c8ce;
    font-size: 1.2rem;
    line-height: 1.7;
  }

  /* Statistikk */

  .stats {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 2rem;
    margin: 3rem 0;
  }

  .stat {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }

  .visible .stat {
    animation: reveal 0.8s ease both;
    animation-delay: var(--delay);
  }

  .stat-value {
    font-family: 'Bebas Neue', sans-serif;
    color: #81b99b;
    font-size: clamp(6rem, 15vw, 12rem);
    line-height: 0.9;
    font-variant-numeric: tabular-nums;
  }

  .stat-label {
    color: #a0a7b2;
    font-size: 0.8rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    margin-top: 1rem;
  }

  .closing-text {
    border-top: 1px solid #303744;
    padding-top: 2rem;
    color: #c4c8ce;
    font-size: 1.1rem;
    line-height: 1.8;
    max-width: 600px;
  }

  .source {
    display: inline-block;
    color: #a0a7b2;
    font-size: 0.7rem;
    text-decoration: underline;
    text-underline-offset: 3px;
    margin-top: 1rem;
  }

  .source:hover {
    color: #f9f8f5;
  }

  /* Animasjoner */

  @keyframes reveal {
    from {
      opacity: 0;
      transform: translateY(12px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* Mobiltilpasning */

  @media (max-width: 768px) {
    .qualification-section {
      padding: 5rem 1.25rem;
    }

    .intro {
      grid-template-columns: 1fr;
      gap: 1.5rem;
      margin-bottom: 2rem;
    }

    .big-number {
      font-size: 10rem;
    }

    .attempts {
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 2rem 1rem;
    }

    .intro-text p {
      font-size: 1rem;
    }

    .result {
      font-size: 2.5rem;
    }

    .breakthrough {
      margin-top: 2rem;
      padding-top: 3rem;
    }

    .stats {
      gap: 1rem;
      margin: 2.5rem 0;
    }

    .stat-value {
      font-size: clamp(3.5rem, 18vw, 7rem);
    }

    .stat-label {
      font-size: 0.65rem;
    }
  }

  /* Redusert bevegelse */

  @media (prefers-reduced-motion: reduce) {
    .visible .attempt,
    .visible .stat {
      animation: none;
      opacity: 1;
      transform: none;
    }
  }
</style>
