import { useState } from 'react';

function ItemCount({ stock, initial = 1, onAdd }) {

  const [cantidad, setCantidad] = useState(initial);

  return (
    <div>

      <button
        onClick={() => setCantidad(cantidad - 1)}
        disabled={cantidad === 1}
      >
        -
      </button>

      <span className="mx-3">
        {cantidad}
      </span>

      <button
        onClick={() => setCantidad(cantidad + 1)}
        disabled={cantidad === stock}
      >
        +
      </button>


      <button
        className="btn btn-success ms-3"
        onClick={() => onAdd(cantidad)}
      >
        Agregar al carrito
      </button>

    </div>
  );
}

export default ItemCount;