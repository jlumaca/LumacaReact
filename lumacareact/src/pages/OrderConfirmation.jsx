import { useParams } from "react-router-dom";

function OrderConfirmation() {

    const { orderId } = useParams();


    return (

        <div className="container mt-5 text-center">

            <h2>
                ✅ Compra realizada correctamente
            </h2>


            <p className="mt-4">
                Gracias por tu compra.
            </p>


            <h4>
                Número de orden:
            </h4>


            <div className="alert alert-success">
                {orderId}
            </div>


        </div>

    );

}

export default OrderConfirmation;