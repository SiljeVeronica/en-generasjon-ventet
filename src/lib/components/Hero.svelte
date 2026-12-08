
<section class="hero">
  <div class="hero-content">
    <p class="eyebrow">Norsk landslagsfotball · 1998–2026</p>

    <h1>
      En generasjon
      <span>ventet.</span>
    </h1>

    <p class="subtitle">
      Historien om norsk fotballs vei tilbake
      til verdens største scene.
    </p>
  </div>

  <div class="scroll-indicator">
    <span>Utforsk historien</span>
    <span class="arrow">↓</span>
  </div>
</section>

<style>
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap');
 .hero {
  position: relative;
  min-height: 100svh;
  display: flex;
  align-items: center;
  justify-content: center;

  background-color: #0b1018;
  background-image:
    linear-gradient(
      90deg,
      rgba(11, 16, 24, 0.85) 0%,
      rgba(11, 16, 24, 0.45) 60%,
      rgba(11, 16, 24, 0.15) 100%
    ),
    url('/images/players.jpg');

  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  color: #f9f8f5;
  padding: 2rem;
  box-sizing: border-box;
}
  .hero-content {
  width: 100%;
  max-width: 1400px;
  }

  .eyebrow {
    color: #d54350;
    text-transform: uppercase;
    letter-spacing: 0.2em;
    font-size: 0.75rem;
    font-weight: 600;
  }

  h1 {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(3.5rem, 8vw, 9rem);
  line-height: 0.9;
  text-transform: uppercase;
  letter-spacing: 0.01em;
  margin: 1.5rem 0;
  font-weight: 400;
  }
  
  h1 span {
    display: block;
    color: #ba1735;
  }

  .subtitle {
    max-width: 500px;
    font-size: 1.2rem;
    line-height: 1.6;
    color: #a0a7b2;
  }

  .scroll-indicator {
    position: absolute;
    bottom: 2rem;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.75rem;
    color: #a0a7b2;
  }

  .arrow {
    font-size: 1.5rem;
  }


  @keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.eyebrow {
  animation: fadeUp 0.8s ease-out 0.1s both;
}

h1 {
  animation: fadeUp 1s ease-out 0.4s both;
}

h1 span {
  animation: fadeUp 1s ease-out 0.7s both;
}

.subtitle {
  animation: fadeUp 1s ease-out 1s both;
  color: #e5e7eb;
}

.scroll-indicator {
  animation: fadeUp 1s ease-out 1.5s both;
  translate: -50% 0;
  transform: none;
}
</style>
