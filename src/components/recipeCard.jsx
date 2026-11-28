
function RecipeCard ({ recipes, favoriteIds, toggleFavorite }) {
  return(
    <div className="recipe-list">
        {recipes.map(recipe => (
          <div key={recipe.id} className={favoriteIds.includes(recipe.id) ? "RecipeCard favorite" : "RecipeCard"}>
            <div className="recipe-emoji">{recipe.emoji}</div>
            <h3>{recipe.name}</h3>
            <p>Tiempo de preparación: <strong>{recipe.minutes}</strong> mins.</p>
            <button onClick={() => toggleFavorite(recipe.id)}>{favoriteIds.includes(recipe.id) ? "★ Quitar de favoritas": "☆ Añadir a favoritas"}</button>
          </div>
        ))}
      </div>
  )
}

export default RecipeCard