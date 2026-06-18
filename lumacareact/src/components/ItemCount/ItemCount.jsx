import { useState } from 'react';

function ItemCount() {

  const [cantidad, setCantidad] = useState(1);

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
      >
        +
      </button>

      <button className="btn btn-success ms-3">
        Agregar al carrito
      </button>

    </div>
  );
}

export default ItemCount;