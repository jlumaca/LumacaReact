import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { Link } from "react-router-dom";

function CartWidget() {

  const { totalQuantity } = useContext(CartContext);

  return (
    <Link 
      to="/cart"
      className="text-decoration-none"
    >
      <div className="text-white fs-5">

        🛒 

        <span className="badge bg-danger">
          {totalQuantity() > 0 && (
              <span className="badge bg-danger">
                  {totalQuantity()}
              </span>
          )}
        </span>

      </div>
    </Link>
  )
}

export default CartWidget;