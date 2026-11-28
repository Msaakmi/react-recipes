import { NavLink } from "react-router";

function Navbar ({favoriteIds}) {
  return (
    <nav className="Navbar">
      <NavLink to="/">Home</NavLink>
      <NavLink to="/recetas">Recetas</NavLink>
      <NavLink to="/favoritas">⭐ Favoritas ({favoriteIds.length})</NavLink>
    </nav>
  )
}

export default Navbar