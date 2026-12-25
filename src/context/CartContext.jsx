import useTable from "../hooks/useTable";
import { useState } from "react";

import { CartContext } from "./cart";

export function CartProvider({ children }) {
    const dining = useTable();
    const [myCart, setMyCart] = useState([]);

    // Add item or increase existing item's quantity
    function createMyCart(item) {
        setMyCart(prev => {
            const exists = prev.find(i => i.id === item.id);

            if (exists) {
                return prev.map(i =>
                    i.id === item.id
                        ? { ...i, quantity: i.quantity + 1 }
                        : i
                );
            }

            return [...prev, { ...item, quantity: 1 }];
        });
    }

    // Increase quantity
    function increaseQuantity(id) {
        setMyCart(prev =>
            prev.map(i =>
                i.id === id
                    ? { ...i, quantity: i.quantity + 1 }
                    : i
            )
        );
    }

    // Decrease quantity
    function decreaseQuantity(id) {
        setMyCart(prev =>
            prev
                .map(i =>
                    i.id === id
                        ? { ...i, quantity: i.quantity - 1 }
                        : i
                )
                .filter(i => i.quantity > 0)
        );
    }

    function existInCart(id) {
        return Boolean(myCart.find(i => i.id === id))
    }

    function removeItemFromCart(id) {
        setMyCart(prev =>
            prev.filter(i => i.id !== id)
        )
    }

    return (
        <CartContext.Provider value={{
            ...dining,
            myCart,
            clearCart: () => setMyCart([]),
            createMyCart,
            increaseQuantity,
            decreaseQuantity,
            removeItemFromCart,
            existInCart,
        }}>
            {children}
        </CartContext.Provider>
    );
}
