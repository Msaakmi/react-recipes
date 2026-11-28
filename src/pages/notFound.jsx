import { Link } from "react-router"

function NotFound () {
  return (
    <div>
      <h1>404 - Esta página no existe</h1>
      <Link to="/">Volver a inicio</Link>
    </div>
  )
}

export default NotFound