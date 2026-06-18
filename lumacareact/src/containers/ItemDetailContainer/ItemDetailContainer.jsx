import { useEffect, useState } from 'react';

import { useParams } from 'react-router-dom';

import { getProductoById } from '../../data/mockApi';

import ItemDetail from '../../components/ItemDetail/ItemDetail';

function ItemDetailContainer() {

  const [producto, setProducto] = useState(null);

  const { productoId } = useParams();

  useEffect(() => {

    getProductoById(productoId)
      .then(setProducto);

  }, [productoId]);

  if (!producto)
    return <h2>Cargando...</h2>;

  return (
    <ItemDetail producto={producto} />
  );
}

export default ItemDetailContainer;