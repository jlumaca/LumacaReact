import Item from '../Item/Item'
import productos from '../../data/productos'
function ItemListContainer({ greeting }) {

  return (
    <div className="container mt-5">

      <h2 className="text-center mb-4">
        {greeting}
      </h2>

      <div className="row g-4">
        {productos.map(producto => (
          <div className="col-md-4" key={producto.id}>
            <Item
              nombre={producto.nombre}
              precio={producto.precio}
              descripcion={producto.descripcion}
              imagen={producto.imagen}
            />
          </div>
        ))}
      </div>

    </div>
  )
}

export default ItemListContainer