import { Link } from "react-router"

function Home({ favoriteIds} ) {
  return (
    <div>
      <h1>Bienvenido/a a nuestra web de recetas!</h1>
      {favoriteIds.length === 0 ? <p></p> : <p>Tienes {favoriteIds.length} recetas favoritas</p>}
      <Link to="/recetas">Miralas todas aquí</Link>
    </div>
  )
}

export default Home