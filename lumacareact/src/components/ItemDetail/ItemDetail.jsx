import ItemCount from '../ItemCount/ItemCount';

function ItemDetail({ producto }) {

  return (
    <div className="container mt-5">

      <div className="card p-4">

        <img
          src={producto.imagen}
          alt={producto.nombre}
          width="300"
        />

        <h2>{producto.nombre}</h2>

        <p>{producto.descripcion}</p>

        <h3>${producto.precio}</h3>

        <ItemCount />

      </div>

    </div>
  );
}

export default ItemDetail;
