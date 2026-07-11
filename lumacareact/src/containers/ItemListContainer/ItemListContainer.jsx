import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

import { collection, getDocs, query, where } from 'firebase/firestore';

import { db } from '../../firebase/firebaseConfig';

import ItemList from '../../components/ItemList/ItemList';

function ItemListContainer() {

    const [productos, setProductos] = useState([]);

    const { categoriaId } = useParams();

    useEffect(() => {

        const obtenerProductos = async () => {

            try {

                let consulta;

                if (categoriaId) {

                    consulta = query(
                        collection(db, "productos"),
                        where("categoria", "==", categoriaId)
                    );

                } else {

                    consulta = collection(db, "productos");

                }

                const respuesta = await getDocs(consulta);

                const listaProductos = respuesta.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));

                setProductos(listaProductos);

            } catch (error) {

                console.error(error);

            }

        };

        obtenerProductos();

    }, [categoriaId]);

    if (productos.length === 0) {

        return (
            <div className="container mt-5 text-center">
                <h3>Cargando productos...</h3>
            </div>
        );

    }

    return <ItemList productos={productos} />;

}

export default ItemListContainer;