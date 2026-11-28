import { Link } from "react-router"

function Home () {
  return (
    <div>
      <h1>Bienvenido/a a nuestra web de recetas!</h1>
      <Link to="/recetas">Miralas todas aquí</Link>
    </div>
  )
}

export default Home