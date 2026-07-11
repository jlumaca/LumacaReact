import { createContext, useState } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {

    const [cart, setCart] = useState([]);
    console.log(cart);
    // Agregar producto al carrito

    
    const addItem = (item, cantidad) => {

        const existe = cart.find(prod => prod.id === item.id);

        if (existe) {

            const carritoActualizado = cart.map(prod =>
                prod.id === item.id
                    ? { ...prod, cantidad: prod.cantidad + cantidad }
                    : prod
            );

            setCart(carritoActualizado);

        } else {

            setCart([
                ...cart,
                {
                    ...item,
                    cantidad
                }
            ]);

        }

    };

    // Eliminar un producto
    const removeItem = (id) => {
        setCart(cart.filter(prod => prod.id !== id));
    };

    // Aumentar cantidad de un producto
    const addOneItem = (id) => {

        setCart(
            cart.map(prod =>
                prod.id === id
                    ? {
                        ...prod,
                        cantidad: prod.cantidad + 1
                    }
                    : prod
            )
        );

    };

    // Disminuir cantidad de un producto
    const removeOneItem = (id) => {

        const producto = cart.find(prod => prod.id === id);


        if (producto.cantidad === 1) {

            removeItem(id);

        } else {

            setCart(
                cart.map(prod =>
                    prod.id === id
                        ? {
                            ...prod,
                            cantidad: prod.cantidad - 1
                        }
                        : prod
                )
            );

        }

    };

    // Vaciar carrito
    const clearCart = () => {
        setCart([]);
    };

    // Cantidad total de productos
    const totalQuantity = () => {

        return cart.reduce(
            (acc, prod) => acc + prod.cantidad,
            0
        );

    };

    // Total de la compra
    const totalPrice = () => {

        return cart.reduce(
            (acc, prod) => acc + (prod.precio * prod.cantidad),
            0
        );

    };

    return (

        <CartContext.Provider
            value={{
            cart,
            addItem,
            removeItem,
            addOneItem,
            removeOneItem,
            clearCart,
            totalQuantity,
            totalPrice
        }}
        >

            {children}

        </CartContext.Provider>

    );

}