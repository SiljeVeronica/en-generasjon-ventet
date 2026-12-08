
<script lang="ts">
  import { players, playerSources } from '../data/players';

  // Aktiv spiller
  let activeIndex = $state(0);
  let activePlayer = $derived(players[activeIndex]);

  // Navigasjon mellom spillerne
  function nextPlayer() {
    activeIndex = (activeIndex + 1) % players.length;
  }

  function previousPlayer() {
    activeIndex =
      (activeIndex - 1 + players.length) % players.length;
  }

  function formatIndex(index: number) {
    return String(index).padStart(2, '0');
  }
</script>

<section class="generation-section">
  <div class="content">

    <!-- Introduksjon -->
    <p class="eyebrow">05 / En ny generasjon</p>

    <h2>
      En ny generasjon.<br />
      <span>En ny historie.</span>
    </h2>

    <p class="intro">
      Mens en hel generasjon supportere ventet,
      vokste en ny generasjon fotballspillere frem.
      Fra lokale fotballbaner til Europas største arenaer.
      De skulle bli en del av historien Norge hadde
      ventet på så lenge.
    </p>

    <!-- Aktiv spiller -->
    <div class="player-feature">

      {#key activePlayer.id}

        <!-- Fotografisk område -->
        <figure class="player-figure">
          <div class="player-visual">

            {#if activePlayer.image}
              <img
                src={activePlayer.image}
                alt={activePlayer.name}
                loading="lazy"
              />
            {:else}
              <!-- Midlertidig plassholder -->
              <div class="placeholder">
                <span class="placeholder-name">
                  {activePlayer.shortName}
                </span>

                <span class="placeholder-label">
                  Norge / {activePlayer.role}
                </span>
              </div>
            {/if}

          </div>

          {#if activePlayer.image && activePlayer.imageCredit}
            <figcaption>
              Foto: {activePlayer.imageCredit}
            </figcaption>
          {/if}
        </figure>

        <!-- Spillerinformasjon -->
        <div class="player-information">

          <p class="player-role">
            {activePlayer.role}
          </p>

          <h3>{activePlayer.name}</h3>

          <p class="player-description">
            {activePlayer.description}
          </p>

          <dl class="player-details">

            <div class="detail">
              <dt>Født</dt>
              <dd>{activePlayer.birthYear}</dd>
            </div>

            <div class="detail">
              <dt>Posisjon</dt>
              <dd>{activePlayer.position}</dd>
            </div>

            <div class="detail">
              <dt>Moderklubb</dt>
              <dd>{activePlayer.youthClub}</dd>
            </div>

            <div class="detail">
              <dt>Fotballkrets</dt>
              <dd>{activePlayer.region}</dd>
            </div>

          </dl>

        </div>

      {/key}

    </div>

    <!-- Spillervelger -->
    <div
      class="player-navigation"
      role="group"
      aria-label="Velg landslagsspiller"
    >
      {#each players as player, index (player.id)}
        <button
          type="button"
          class:active={activeIndex === index}
          aria-pressed={activeIndex === index}
          onclick={() => activeIndex = index}
        >
          {player.shortName}
        </button>
      {/each}
    </div>

    <!-- Navigasjon -->
    <div class="navigation-footer">

      <p class="player-count">
        <span>{formatIndex(activeIndex + 1)}</span>
        / {formatIndex(players.length)}
      </p>

      <div class="arrows">

        <button
          type="button"
          onclick={previousPlayer}
          aria-label="Forrige spiller"
        >
          ←
        </button>

        <button
          type="button"
          onclick={nextPlayer}
          aria-label="Neste spiller"
        >
          →
        </button>

      </div>

    </div>

    <!-- Kilder og metode -->
    <div class="source">

      <p>
        Spillerne er et redaksjonelt utvalg fra den
        norske landslagsgenerasjonen. Spillerbeskrivelsene
        er egen redaksjonell tekst. Spilleropplysningene
        kvalitetssikres før publisering.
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

      {#if activePlayer.image && activePlayer.imageSource}
        <p>
          <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
          <a href={activePlayer.imageSource} target="_blank" rel="noopener noreferrer">
            Bildekilde: {activePlayer.name}
          </a>
        </p>
      {/if}

    </div>

  </div>
</section>

<style>
  /* Seksjon og layout */

  .generation-section {
    background: #0b1018;
    color: #f9f8f5;
    padding: clamp(5rem, 10vw, 10rem) 2rem;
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

  h2 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(4rem, 10vw, 10rem);
    font-weight: 400;
    line-height: 0.9;
    margin: 3rem 0;
  }

  h2 span {
    color: #e43a50;
  }

  .intro {
    color: #c4c8ce;
    max-width: 650px;
    font-size: 1.15rem;
    line-height: 1.8;
  }

  /* Spillervisning */

  .player-feature {
    display: grid;
    grid-template-columns: 1.1fr 0.9fr;
    align-items: center;
    gap: clamp(2rem, 6vw, 6rem);
    margin-top: 5rem;
  }

  /* Fotografier */

  .player-figure {
    min-width: 0;
    margin: 0;
  }

  .player-visual {
    position: relative;
    aspect-ratio: 4 / 5;
    overflow: hidden;
    background: #131b26;
    animation: reveal 0.6s ease both;
  }

  .player-visual img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
    display: block;
  }

  figcaption {
    color: #a0a7b2;
    font-size: 0.7rem;
    margin-top: 0.75rem;
  }

  /* Midlertidig bildeplassholder */

  .placeholder {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      145deg,
      #202b3a,
      #0d131d
    );
  }

  .placeholder-name {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(2rem, 5vw, 6rem);
    font-weight: 400;
    color: #ba1735;
    text-transform: uppercase;
    text-align: center;
    overflow-wrap: anywhere;
    padding: 1rem;
  }

  .placeholder-label {
    position: absolute;
    bottom: 2rem;
    left: 2rem;
    color: #a0a7b2;
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: 0.2em;
  }

  /* Spillerinformasjon */

  .player-information {
    min-width: 0;
    animation: reveal 0.6s ease both;
  }

  .player-role {
    color: #e43a50;
    text-transform: uppercase;
    letter-spacing: 0.2em;
    font-size: 0.75rem;
    font-weight: 600;
  }

  h3 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(3rem, 6vw, 6rem);
    font-weight: 400;
    line-height: 0.95;
    margin: 1.5rem 0;
  }

  .player-description {
    color: #c4c8ce;
    font-size: 1.1rem;
    line-height: 1.8;
    min-height: 8rem;
  }

  /* Spilleropplysninger */

  .player-details {
    margin: 2rem 0 0;
  }

  .detail {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 1rem 0;
    border-top: 1px solid #303744;
  }

  dt {
    color: #a0a7b2;
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
  }

  dd {
    color: #f9f8f5;
    font-size: 0.95rem;
    margin: 0;
    text-align: right;
  }

  /* Spillernavigasjon */

  .player-navigation {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    border-bottom: 1px solid #303744;
    margin-top: 3rem;
  }

  button {
    font-family: inherit;
    cursor: pointer;
    transition:
      color 0.2s ease,
      background 0.2s ease;
  }

  .player-navigation button {
    background: transparent;
    color: #a0a7b2;
    border: none;
    border-bottom: 2px solid transparent;
    font-size: 0.9rem;
    padding: 1.25rem 0.5rem;
  }

  .player-navigation button:hover {
    color: #f9f8f5;
  }

  .player-navigation button.active {
    border-bottom-color: #e43a50;
    color: #f9f8f5;
  }

  button:focus-visible {
    outline: 2px solid #f9f8f5;
    outline-offset: 3px;
  }

  /* Navigasjonsfooter */

  .navigation-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 1.5rem;
  }

  .player-count {
    color: #a0a7b2;
    font-size: 0.85rem;
    letter-spacing: 0.15em;
    font-variant-numeric: tabular-nums;
  }

  .player-count span {
    color: #f9f8f5;
  }

  .arrows {
    display: flex;
    gap: 0.75rem;
  }

  .arrows button {
    background: transparent;
    color: #f9f8f5;
    border: 1px solid #303744;
    width: 48px;
    height: 48px;
    font-size: 1.3rem;
  }

  .arrows button:hover {
    background: #202b3a;
  }

  /* Kilder */

  .source {
    margin-top: 4rem;
    padding-top: 1.5rem;
    border-top: 1px solid #303744;
    color: #a0a7b2;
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
    color: #f9f8f5;
  }

  /* Animasjon */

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
    .generation-section {
      padding: 5rem 1.25rem;
    }

    h2 {
      font-size: clamp(3rem, 12vw, 6rem);
      margin: 2rem 0;
    }

    .intro {
      font-size: 1rem;
    }

    .player-feature {
      grid-template-columns: 1fr;
      gap: 2rem;
      margin-top: 3rem;
    }

    .player-visual {
      aspect-ratio: 4 / 4.5;
    }

    .placeholder-name {
      font-size: clamp(3rem, 14vw, 6rem);
    }

    .player-description {
      font-size: 1rem;
      min-height: 0;
    }

    .player-navigation {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      row-gap: 0.5rem;
    }

    .player-navigation button {
      font-size: 0.8rem;
      padding: 1rem 0.25rem;
    }

    .placeholder-label {
      bottom: 1.25rem;
      left: 1.25rem;
    }
  }

  /* Redusert bevegelse */

  @media (prefers-reduced-motion: reduce) {
    .player-visual,
    .player-information {
      animation: none;
    }

    button {
      transition: none;
    }
  }
</style>
