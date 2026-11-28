import RecipeCard from "../../components/recipeCard"

function Recipies ({ recipes, favoriteIds, toggleFavorite }) {
  return (
    <div>
      <h1>Recetas</h1>
      <RecipeCard recipes={recipes} favoriteIds={favoriteIds} toggleFavorite={toggleFavorite}/>
    </div>
  )
}

export default Recipies