
<script lang="ts">
  interface EditorialImage {
    src: string | null;
    credit: string | null;
    source: string | null;
  }

  // Fotografier legges inn etter avklaring av bruksrettigheter.
  const supporters: EditorialImage = {
    src: null,
    credit: null,
    source: null
  };

  const sources = [
    {
      name: 'UEFA – Norway at the World Cup 2026',
      url: 'https://www.uefa.com/european-qualifiers/news/02a6-20d1592b3f90-2ef16e2c5255-1000--norway-at-the-world-cup-2026-squad-fixtures-group-and-hi/'
    },
    {
      name: 'Reuters – Norges VM-eventyr',
      url: 'https://www.reuters.com/sports/soccer/tearful-solbakken-proud-norway-after-world-cup-odyssey-ended-by-england-2026-07-12/'
    },
    {
      name: 'AP – Kvartfinalen mot England',
      url: 'https://apnews.com/article/f246f138c3a8563cb5a0e3f4037e930a'
    }
  ];
</script>

<section class="epilogue">

  <!-- Sommeren 2026 -->
  <div class="content">

    <p class="eyebrow">09 / Epilog</p>

    <h2>
      Tilbake på<br />
      <span>verdensscenen.</span>
    </h2>

    <p class="intro">
      Sommeren 2026 fikk en ny generasjon
      nordmenn oppleve herrelandslaget i et VM.
      For første gang på 28 år.
    </p>

    <p class="body-text">
      Norge nådde helt frem til kvartfinalen,
      der England satte punktum for mesterskapet.
      Aldri før hadde det norske herrelandslaget
      kommet så langt i et verdensmesterskap.
    </p>

    <div class="sources">

      <p>Kilder:</p>

      {#each sources as source (source.url)}

        <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
        <a href={source.url} target="_blank" rel="noopener noreferrer">
          {source.name}
        </a>

      {/each}

    </div>

  </div>

  <!-- Fotografisk avbrekk -->
  <figure class="supporters">

    {#if supporters.src}

      <img
        src={supporters.src}
        alt="Norske fotballsupportere under VM 2026"
        loading="lazy"
      />

    {:else}

      <div class="placeholder">
        <span>2026</span>
        <p>Supporterfotografi kommer</p>
      </div>

    {/if}

    {#if supporters.credit}

      <figcaption>
        Foto: {supporters.credit}
      </figcaption>

    {/if}

    {#if supporters.source}

      <figcaption>
        <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
        <a href={supporters.source} target="_blank" rel="noopener noreferrer">
          Bildekilde
        </a>
      </figcaption>

    {/if}

  </figure>

  <!-- Reportasjens siste ord -->
  <div class="finale">

    <p class="eyebrow">1998 – 2026</p>

    <h3>
      En generasjon<br />
      ventet.
    </h3>

    <p class="final-accent">
      En ny generasjon<br />
      får drømme.
    </p>

  </div>

  <!-- Prosjektinformasjon -->
  <footer>

    <p class="project-title">
      En generasjon ventet
    </p>

    <p>
      Et uavhengig digitalt fortellerprosjekt.
    </p>

    <p>
      Design og utvikling:
      Silje Veronica Følsvik.
    </p>

    <p class="technology">
      SvelteKit · TypeScript · D3
    </p>

    <button
      type="button"
      onclick={() => window.scrollTo({
        top: 0,
        behavior: window.matchMedia(
          '(prefers-reduced-motion: reduce)'
        ).matches ? 'auto' : 'smooth'
      })}
    >
      Tilbake til starten ↑
    </button>

  </footer>

</section>

<style>
  .epilogue {
    background: #e6dfd0;
    color: #171b21;
  }

  .content {
    max-width: 1200px;
    margin: 0 auto;
    padding: clamp(5rem, 10vw, 10rem) 2rem;
  }

  .eyebrow {
    color: #66615a;
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.2em;
  }

  h2 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(4rem, 10vw, 10rem);
    font-weight: 400;
    line-height: 0.9;
    margin: 2rem 0 3rem;
  }

  h2 span {
    color: #ba1735;
  }

  .intro {
    font-size: clamp(1.2rem, 2vw, 1.6rem);
    line-height: 1.7;
    max-width: 650px;
  }

  .body-text {
    color: #494949;
    font-size: 1.1rem;
    line-height: 1.8;
    max-width: 650px;
    margin-top: 2rem;
  }

  /* Kilder */

  .sources {
    margin-top: 3rem;
    color: #66615a;
    font-size: 0.75rem;
    line-height: 1.8;
  }

  .sources a {
    display: block;
    color: inherit;
    text-underline-offset: 3px;
  }

  /* Supporterfotografi */

  .supporters {
    margin: 0;
  }

  .supporters img {
    display: block;
    width: 100%;
    aspect-ratio: 21 / 9;
    object-fit: cover;
  }

  .placeholder {
    aspect-ratio: 21 / 9;
    background: #c8c3b6;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  .placeholder span {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(6rem, 22vw, 20rem);
    color: #ba1735;
    line-height: 0.9;
  }

  .placeholder p {
    color: #66615a;
    font-size: 0.7rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
  }

  figcaption {
    padding: 0.5rem 2rem;
    color: #66615a;
    font-size: 0.75rem;
  }

  figcaption a {
    color: inherit;
  }

  /* Filmisk avslutning */

  .finale {
    background: #0b1018;
    color: #f9f8f5;
    min-height: 100svh;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 5rem 1.25rem;
  }

  .finale .eyebrow {
    color: #a0a7b2;
  }

  h3 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(4rem, 12vw, 12rem);
    font-weight: 400;
    line-height: 0.9;
    margin: 2rem 0;
  }

  .final-accent {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(3rem, 8vw, 8rem);
    color: #e43a50;
    line-height: 0.95;
    margin: 1rem 0;
  }

  /* Footer */

  footer {
    background: #0b1018;
    color: #a0a7b2;
    border-top: 1px solid #303744;
    padding: 4rem 1.25rem;
    text-align: center;
    font-size: 0.8rem;
    line-height: 1.8;
  }

  .project-title {
    color: #f9f8f5;
    font-family: 'Bebas Neue', sans-serif;
    font-size: 2rem;
  }

  .technology {
    margin-top: 2rem;
  }

  button {
    background: transparent;
    color: #f9f8f5;
    border: 1px solid #666e79;
    font-family: inherit;
    padding: 1rem 1.5rem;
    margin-top: 2rem;
    cursor: pointer;
    transition: border-color 0.2s ease;
  }

  button:hover {
    border-color: #f9f8f5;
  }

  button:focus-visible {
    outline: 2px solid #f9f8f5;
    outline-offset: 4px;
  }

  /* Mobil */

  @media (max-width: 768px) {
    .content {
      padding: 5rem 1.25rem;
    }

    h2 {
      font-size: clamp(3rem, 12vw, 6rem);
    }

    .intro {
      font-size: 1.2rem;
    }

    .body-text {
      font-size: 1rem;
    }

    .supporters img,
    .placeholder {
      aspect-ratio: 4 / 3;
    }

    h3 {
      font-size: clamp(3.5rem, 13vw, 7rem);
    }

    .final-accent {
      font-size: clamp(2.5rem, 10vw, 5rem);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    button {
      transition: none;
    }
  }
</style>
