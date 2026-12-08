
<script lang="ts">
  import { onMount } from 'svelte';
  import { players, playerSources } from '../data/players';

  let section: HTMLElement;
  let visible = $state(false);

  // Tre profiler fremheves i den fotografiske fortellingen.
  // Alle seks spillere blir tilgjengelige i kartseksjonen.
  const featuredPlayers = players.filter((player) =>
    ['haaland', 'odegaard', 'nusa'].includes(player.id)
  );

  /**
   * Lagfoto:
   * Fotograf, kilde og bruksrettigheter må avklares
   * før et fotografi legges inn.
   */
  const teamPhoto: {
    image: string | null;
    credit: string | null;
    source: string | null;
  } = {
    image: null,
    credit: null,
    source: null
  };

  // Aktiver animasjonen når seksjonen kommer inn på skjermen.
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
  class="generation-section"
  class:visible
  bind:this={section}
>

  <!-- Introduksjon -->
  <div class="content introduction">

    <p class="eyebrow">05 / En ny generasjon</p>

    <h2>
      En ny generasjon.<br />
      <span>En ny historie.</span>
    </h2>

    <p class="intro">
      Mens en hel generasjon supportere ventet,
      vokste en ny generasjon fotballspillere frem.
      Fra lokale fotballbaner til Europas største arenaer.
    </p>

  </div>

  <!-- Stort fotografisk avbrekk -->
  <figure class="team-figure">

    {#if teamPhoto.image}

      <img
        src={teamPhoto.image}
        alt="Det norske herrelandslaget i fotball"
        loading="lazy"
      />

    {:else}

      <!-- Midlertidig plassholder for lagfoto -->
      <div class="team-placeholder">
        <span>NORGE</span>
        <p>Lagfoto kommer</p>
      </div>

    {/if}

    {#if teamPhoto.credit}
      <figcaption>
        Foto: {teamPhoto.credit}
      </figcaption>
    {/if}

  </figure>

  <div class="content">

    <!-- Fotografiske spillerprofiler -->
    <div class="player-editorial">

      {#each featuredPlayers as player, index (player.id)}

        <article
          class="player-story"
          style:--delay={`${index * 150}ms`}
        >

          <figure class="player-figure">

            <div class="player-image">

              {#if player.image}

                <img
                  src={player.image}
                  alt={player.name}
                  loading="lazy"
                />

              {:else}

                <div class="player-placeholder">
                  <span>{player.shortName}</span>
                </div>

              {/if}

            </div>

            {#if player.image && player.imageCredit}
              <figcaption>
                Foto: {player.imageCredit}
              </figcaption>
            {/if}

          </figure>

          <div class="player-text">

            <p class="player-role">
              {player.role}
            </p>

            <h3>{player.name}</h3>

            <p class="player-description">
              {player.description}
            </p>

          </div>

        </article>

      {/each}

    </div>

    <!-- Kilder -->
    <div class="source">

      <p>
        Tre spillerprofiler er fremhevet som et
        redaksjonelt utvalg. Beskrivelsene er egen tekst.
      </p>

      <p>
        Kilder:

        {#each playerSources as source, index (source.url)}

          {#if index > 0}
            <span> / </span>
          {/if}

          <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
          <a href={source.url} target="_blank" rel="noopener noreferrer">
            {source.name}
          </a>

        {/each}
      </p>

      {#if teamPhoto.image && teamPhoto.source}
        <p>
          <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
          <a href={teamPhoto.source} target="_blank" rel="noopener noreferrer">
            Bildekilde: Lagfoto
          </a>
        </p>
      {/if}

      {#each featuredPlayers as player (player.id)}
        {#if player.image && player.imageSource}
          <p>
            <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
            <a href={player.imageSource} target="_blank" rel="noopener noreferrer">
              Bildekilde: {player.name}
            </a>
          </p>
        {/if}
      {/each}

    </div>

    <!-- Overgang til kartseksjonen -->
    <div class="transition">

      <p class="eyebrow">Fra breddefotball til landslaget</p>

      <h4>
        Alle startet<br />
        <span>et sted.</span>
      </h4>

      <span class="transition-arrow" aria-hidden="true">
        ↓
      </span>

    </div>

  </div>

</section>

<style>
  /* Seksjon */

  .generation-section {
    background: #0b1018;
    color: #f9f8f5;
    padding-top: clamp(5rem, 10vw, 10rem);
  }

  .content {
    max-width: 1200px;
    padding: 0 2rem;
    margin: 0 auto;
  }

  .eyebrow {
    color: #a0a7b2;
    text-transform: uppercase;
    letter-spacing: 0.2em;
    font-size: 0.75rem;
  }

  /* Introduksjon */

  h2 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(4rem, 10vw, 10rem);
    line-height: 0.9;
    font-weight: 400;
    margin: 3rem 0;
  }

  h2 span,
  h4 span {
    color: #e43a50;
  }

  .intro {
    color: #c4c8ce;
    font-size: 1.15rem;
    line-height: 1.8;
    max-width: 650px;
  }

  /* Lagfoto i full bredde */

  .team-figure {
    margin: 5rem 0;
  }

  .team-figure img {
    display: block;
    width: 100%;
    aspect-ratio: 21 / 9;
    object-fit: cover;
    object-position: center;
  }

  .team-placeholder {
    aspect-ratio: 21 / 9;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background: linear-gradient(
      145deg,
      #202b3a,
      #101722
    );
  }

  .team-placeholder span {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(5rem, 18vw, 18rem);
    color: #ba1735;
    line-height: 1;
  }

  .team-placeholder p {
    color: #a0a7b2;
    text-transform: uppercase;
    letter-spacing: 0.2em;
    font-size: 0.7rem;
  }

  figcaption {
    color: #a0a7b2;
    font-size: 0.7rem;
    margin-top: 0.75rem;
  }

  .team-figure figcaption {
    padding: 0 2rem;
  }

  /* Fotografiske spillerprofiler */

  .player-editorial {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: clamp(1.5rem, 4vw, 3rem);
    margin-top: 6rem;
  }

  .player-story {
    min-width: 0;
  }

  .visible .player-story {
    animation: reveal 0.8s ease both;
    animation-delay: var(--delay);
  }

  .player-figure {
    margin: 0;
  }

  .player-image {
    aspect-ratio: 3 / 4;
    background: #17212f;
    overflow: hidden;
  }

  .player-image img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
  }

  .player-placeholder {
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    background: linear-gradient(
      145deg,
      #202b3a,
      #101722
    );
  }

  .player-placeholder span {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(2rem, 4vw, 4.5rem);
    color: #ba1735;
    text-transform: uppercase;
  }

  .player-text {
    margin-top: 1.5rem;
  }

  .player-role {
    color: #e43a50;
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: 0.18em;
  }

  h3 {
    font-family: 'Bebas Neue', sans-serif;
    font-weight: 400;
    font-size: clamp(2rem, 3.5vw, 3.5rem);
    line-height: 1;
    margin: 1rem 0;
  }

  .player-description {
    color: #c4c8ce;
    font-size: 0.95rem;
    line-height: 1.8;
  }

  /* Kilder */

  .source {
    border-top: 1px solid #303744;
    margin-top: 4rem;
    padding-top: 1.5rem;
    color: #a0a7b2;
    font-size: 0.75rem;
    line-height: 1.7;
  }

  .source a {
    color: inherit;
    text-underline-offset: 3px;
  }

  .source a:hover {
    color: #f9f8f5;
  }

  /* Overgang til norgeskartet */

  .transition {
    text-align: center;
    padding: clamp(6rem, 15vw, 15rem) 0;
  }

  h4 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(4rem, 10vw, 10rem);
    font-weight: 400;
    line-height: 0.9;
    margin: 2rem 0;
  }

  .transition-arrow {
    display: inline-block;
    color: #a0a7b2;
    font-size: 2rem;
    margin-top: 2rem;
  }

  /* Animasjoner */

  @keyframes reveal {
    from {
      opacity: 0;
      transform: translateY(20px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* Mobiltilpasning */

  @media (max-width: 768px) {
    .generation-section {
      padding-top: 5rem;
    }

    .content {
      padding: 0 1.25rem;
    }

    h2 {
      font-size: clamp(3rem, 12vw, 6rem);
      margin: 2rem 0;
    }

    .intro {
      font-size: 1rem;
    }

    .team-figure {
      margin: 3rem 0;
    }

    .team-figure img,
    .team-placeholder {
      aspect-ratio: 4 / 3;
    }

    .player-editorial {
      grid-template-columns: 1fr;
      gap: 3rem;
      margin-top: 3rem;
    }

    .player-placeholder span {
      font-size: clamp(3rem, 12vw, 6rem);
    }

    .transition {
      padding: 6rem 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .visible .player-story {
      animation: none;
    }
  }
</style>
