<script lang="ts">
  import Hero from '../lib/components/Hero.svelte';
</script>

<Hero />

<style>
  :global(body) {
    margin: 0;
    font-family: Arial, sans-serif;
    background-image:
  linear-gradient(
    90deg,
    rgba(11, 16, 24, 0.85) 0%,
    rgba(11, 16, 24, 0.45) 60%,
    rgba(11, 16, 24, 0.15) 100%
  ),
  url('/images/supporters.jpg');

background-size: cover;
background-position: center;
background-repeat: no-repeat;
  }
</style>