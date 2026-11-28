import RecipeCard from "../../components/recipeCard"

function Favorites ({ recipes, favoriteIds, toggleFavorite }) {
  const favoriteRecipes = recipes.filter(recipe => (
    favoriteIds.includes(recipe.id)
  ))
  console.log(favoriteRecipes)
  return (
    <div>
      <h1>Recetas Favoritas</h1>
      <div>
        <RecipeCard recipes={favoriteRecipes} favoriteIds={favoriteIds} toggleFavorite={toggleFavorite}/>
      </div>
    </div>
  )
}

export default Favorites