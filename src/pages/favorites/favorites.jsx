import { Link } from "react-router"
import RecipeCard from "../../components/recipeCard"

function Favorites ({ recipes, favoriteIds, toggleFavorite }) {
  const favoriteRecipes = recipes.filter(recipe => (
    favoriteIds.includes(recipe.id)
  ))

  if(favoriteIds.length === 0){
    return (
      <div>
        <h1>Recetas Favoritas</h1>
        <p>Aún no hay recetas favoritas, vuelve a <Link to="/recetas">Recetas</Link> para escoger alguna.</p>
      </div>
    )
  }
  return (
    <div>
      <h1>Recetas Favoritas</h1>
      <div>
        <RecipeCard
        recipes={favoriteRecipes} 
        favoriteIds={favoriteIds} 
        toggleFavorite={toggleFavorite}/>
      </div>
    </div>
  )
}

export default Favorites