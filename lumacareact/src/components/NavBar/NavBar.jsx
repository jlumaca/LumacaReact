import CartWidget from '../CartWidget/CartWidget'
import logo from '../../assets/logo.png'

function NavBar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <div className="container-fluid">

        {}
        <img src={logo} alt="logo" width="200" />

        {}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto">

            <li className="nav-item">
              <a className="nav-link" href="#">
                Inicio
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">
                Productos
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">
                Ofertas
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">
                Contacto
              </a>
            </li>

          </ul>

          {}
          <CartWidget />
        </div>

      </div>
    </nav>
  )
}

export default NavBar