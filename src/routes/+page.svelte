<script lang="ts">
  import Hero from '../lib/components/Hero.svelte';
  import WaitingYears from '../lib/components/WaitingYears.svelte';
  import Qualifications from '../lib/components/Qualifications.svelte';
  import FifaRanking from '../lib/components/FifaRanking.svelte';
</script>

<Hero />
<WaitingYears />
<Qualifications />
<FifaRanking />

<style>
  :global(body) {
    margin: 0;
    font-family: Arial, sans-serif;
    background: #0b1018;
  }
</style>