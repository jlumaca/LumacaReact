import CartWidget from '../CartWidget/CartWidget'
import logo from '../../assets/logo.png'
import { Link } from 'react-router-dom';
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
          <ul className="navbar-nav">

            <li className="nav-item">
              <Link className="nav-link" to="/">
                Todos
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/categoria/notebooks">
                Notebooks
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/categoria/audio">
                Audio
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/categoria/perifericos">
                Periféricos
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/categoria/impresoras">
                Impresoras
              </Link>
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