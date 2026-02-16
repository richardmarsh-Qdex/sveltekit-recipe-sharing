<script lang="ts">
  export let recipe;
</script>

<div class="recipe-card">
  <h2>{recipe.title}</h2>
  <p>{recipe.description}</p>
  <div class="meta">
    <span>By {recipe.author.name}</span>
    <span>{recipe.ingredients.length} ingredients</span>
  </div>
</div>

<style>
  .recipe-card {
    border: 1px solid #ddd;
    border-radius: 8px;
    padding: 1.5rem;
    background: white;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  }
  
  .meta {
    display: flex;
    justify-content: space-between;
    margin-top: 1rem;
    font-size: 0.9rem;
    color: #666;
  }
</style>
