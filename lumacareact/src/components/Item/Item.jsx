import { Link } from 'react-router-dom';

function Item({ producto }) {
  return (
    <div className="card shadow h-100">
      <img
        src={producto.imagen}
        className="card-img-top"
        alt={producto.nombre}
        style={{ height: '200px', objectFit: 'cover' }}
      />

      <div className="card-body text-center">
        <h5>{producto.nombre}</h5>
        <p>{producto.descripcion}</p>
        <p className="text-success fw-bold">
          ${producto.precio}
        </p>

        <Link className="btn btn-dark" to={`/producto/${producto.id}`}>
          Ver producto
        </Link>
      </div>
    </div>
  );
}

export default Item;