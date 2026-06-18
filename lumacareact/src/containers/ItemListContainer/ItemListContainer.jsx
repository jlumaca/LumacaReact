import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

import ItemList from '../../components/ItemList/ItemList';

import { getProductos } from '../../data/mockApi';



function ItemListContainer() {

  const [productos, setProductos] = useState([]);

  const { categoriaId } = useParams();

  useEffect(() => {

    getProductos()
      .then((respuesta) => {
        
        console.log("Respuesta:", respuesta);
        if (categoriaId) {

          const filtrados = respuesta.filter(
            p => p.categoria === categoriaId
          );

          setProductos(filtrados);

        } else {

          setProductos(respuesta);

        }

      });

  }, [categoriaId]);

  return (
    <ItemList productos={productos} />
  );
}

export default ItemListContainer;