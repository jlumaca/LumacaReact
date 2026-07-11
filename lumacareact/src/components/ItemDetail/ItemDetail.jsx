import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import ItemCount from '../ItemCount/ItemCount';

function ItemDetail({ producto }) {

  const { addItem } = useContext(CartContext);


  const onAdd = (cantidad) => {

    addItem(producto, cantidad);

  };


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


        <ItemCount
          stock={producto.stock}
          initial={1}
          onAdd={onAdd}
        />


      </div>

    </div>
  );
}

export default ItemDetail;
