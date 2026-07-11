import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";
import { useNavigate } from "react-router-dom";


function Checkout() {

    const { cart, totalPrice, clearCart } = useContext(CartContext);

    const navigate = useNavigate();


    const [buyer, setBuyer] = useState({
        nombre: "",
        email: "",
        telefono: ""
    });


    const handleChange = (e) => {

        setBuyer({
            ...buyer,
            [e.target.name]: e.target.value
        });

    };


    const handleSubmit = async (e) => {

        e.preventDefault();


        const order = {

            buyer,

            items: cart.map(producto => ({
                id: producto.id,
                nombre: producto.nombre,
                precio: producto.precio,
                cantidad: producto.cantidad
            })),

            total: totalPrice(),

            date: new Date()

        };


        const ordersCollection = collection(db, "orders");


        const response = await addDoc(
            ordersCollection,
            order
        );


        clearCart();

        navigate(`/order/${response.id}`);

    };


    return (

        <div className="container mt-5">

            <h2>
                Finalizar compra
            </h2>


            <form onSubmit={handleSubmit}>


                <input
                    className="form-control mb-3"
                    name="nombre"
                    placeholder="Nombre"
                    onChange={handleChange}
                />


                <input
                    className="form-control mb-3"
                    name="email"
                    placeholder="Email"
                    onChange={handleChange}
                />


                <input
                    className="form-control mb-3"
                    name="telefono"
                    placeholder="Teléfono"
                    onChange={handleChange}
                />


                <button
                    className="btn btn-success"
                >
                    Comprar
                </button>


            </form>

        </div>

    );

}

export default Checkout;