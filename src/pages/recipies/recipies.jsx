import RecipeCard from "../../components/recipeCard"

function Recipies ({ recipies, onFavorite }) {
  return (
    <div>
      <h1>Recetas</h1>
      <RecipeCard recipies={recipies} onToggle={onFavorite}/>
    </div>
  )
}

export default Recipies