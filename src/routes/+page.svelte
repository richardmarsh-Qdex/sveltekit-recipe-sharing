<script lang="ts">
  import { onMount } from 'svelte';
  import RecipeCard from '$lib/components/RecipeCard.svelte';
  
  let recipes = [];
  
  onMount(async () => {
    const response = await fetch('/api/recipes');
    recipes = await response.json();
  });
</script>

<svelte:head>
  <title>Recipe Sharing App</title>
</svelte:head>

<main>
  <h1>Recipe Sharing</h1>
  <div class="recipes-grid">
    {#each recipes as recipe}
      <RecipeCard {recipe} />
    {/each}
  </div>
</main>

<style>
  main {
    padding: 2rem;
  }
  
  .recipes-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 2rem;
  }
</style>
