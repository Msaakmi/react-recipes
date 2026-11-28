
function RecipeCard ({ recipies, onToggle, favorite }) {
  return(
    <div className="recipie-list">
        {recipies.map(recipie => (
          <div key={recipie.id} className="RecipeCard">
            <div className="recipe-emoji">{recipie.emoji}</div>
            <h3>{recipie.name}</h3>
            <p>Tiempo de preparación: <strong>{recipie.minutes}</strong> mins.</p>
            <button onClick={onToggle}>{favorite ? "★ Quitar de favoritas": "☆ Añadir a favoritas"}</button>
          </div>
        ))}
      </div>
  )
}

export default RecipeCard