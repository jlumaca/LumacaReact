function Item({ nombre, precio, imagen,descripcion }) {
  return (
    <div className="card shadow h-100">
      <img
        src={imagen}
        className="card-img-top"
        alt={nombre}
        style={{ height: '200px', objectFit: 'cover' }}
      />

      <div className="card-body text-center">
        <h5>{nombre}</h5>
        <p>{descripcion}</p>
        <p className="text-success fw-bold">${precio}</p>
        <button className="btn btn-dark">
          Ver producto
        </button>
      </div>
    </div>
  )
}

export default Item