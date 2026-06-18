import Item from '../Item/Item';

function ItemList({ productos }) {
    console.log("Productos recibidos:", productos);
  return (
    <div className="container mt-5">
      <div className="row">

        {productos.map(producto => (

          <div
            className="col-md-4 mb-4"
            key={producto.id}
          >
            <Item producto={producto} />
          </div>

        ))}

      </div>
    </div>
  );
}

export default ItemList;