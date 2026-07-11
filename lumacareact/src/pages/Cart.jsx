import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
function Cart() {

    const { 
        cart, 
        removeItem, 
        addOneItem, 
        removeOneItem, 
        clearCart, 
        totalPrice 
    } = useContext(CartContext);


    if (cart.length === 0) {

        return (
            <div className="container mt-5">
                <h2>El carrito está vacío</h2>
            </div>
        );

    }


    return (

        <div className="container mt-5">

            <h2 className="mb-4">
                Carrito de compras
            </h2>


            {
                cart.map(producto => (

                    <div 
                        key={producto.id}
                        className="card mb-3 p-3"
                    >

                        <div className="row align-items-center">

                            <div className="col-md-3">

                                <img
                                    src={producto.imagen}
                                    alt={producto.nombre}
                                    className="img-fluid"
                                />

                            </div>


                            <div className="col-md-6">

                                <h4>
                                    {producto.nombre}
                                </h4>


                                <p>
                                    Precio unitario:
                                    ${producto.precio}
                                </p>


                                <div>

                                    <button
                                        className="btn btn-secondary"
                                        onClick={() => removeOneItem(producto.id)}
                                    >
                                        -
                                    </button>


                                    <span className="mx-3">
                                        {producto.cantidad}
                                    </span>


                                    <button
                                        className="btn btn-secondary"
                                        onClick={() => addOneItem(producto.id)}
                                    >
                                        +
                                    </button>

                                </div>


                                <p className="mt-3">
                                    Subtotal:
                                    ${producto.precio * producto.cantidad}
                                </p>

                            </div>


                            <div className="col-md-3">

                                <button
                                    className="btn btn-danger"
                                    onClick={() => removeItem(producto.id)}
                                >
                                    Eliminar
                                </button>

                            </div>


                        </div>

                    </div>

                ))
            }


            <hr />


            <h3>
                Total: ${totalPrice()}
            </h3>


            <button
                className="btn btn-warning me-3"
                onClick={clearCart}
            >
                Vaciar carrito
            </button>


            <Link
                to="/checkout"
                className="btn btn-success"
            >
                Finalizar compra
            </Link>


        </div>

    );

}

export default Cart;