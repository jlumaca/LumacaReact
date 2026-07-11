import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

import { doc, getDoc } from 'firebase/firestore';

import { db } from '../../firebase/firebaseConfig';

import ItemDetail from '../../components/ItemDetail/ItemDetail';

function ItemDetailContainer() {

    const [producto, setProducto] = useState(null);
    const [loading, setLoading] = useState(true);

    const { productoId } = useParams();

    useEffect(() => {

        const obtenerProducto = async () => {

            try {

                const productoRef = doc(db, "productos", productoId);

                const respuesta = await getDoc(productoRef);

                if (respuesta.exists()) {

                    setProducto({
                        id: respuesta.id,
                        ...respuesta.data()
                    });

                } else {

                    setProducto(null);

                }

            } catch (error) {

                console.error(error);

            } finally {

                setLoading(false);

            }

        };

        obtenerProducto();

    }, [productoId]);

    if (loading) {

        return (
            <div className="container mt-5 text-center">
                <h2>Cargando producto...</h2>
            </div>
        );

    }

    if (!producto) {

        return (
            <div className="container mt-5 text-center">
                <h2>Producto no encontrado.</h2>
            </div>
        );

    }

    return <ItemDetail producto={producto} />;

}

export default ItemDetailContainer;