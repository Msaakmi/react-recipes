import { NavLink } from "react-router";

function Navbar ({favorites}) {
  return (
    <nav className="Navbar">
      <NavLink to="/">Home</NavLink>
      <NavLink to="/recetas">Recetas</NavLink>
      <NavLink to="/favoritas">⭐ Favoritas ({favorites.length})</NavLink>
    </nav>
  )
}

export default Navbar