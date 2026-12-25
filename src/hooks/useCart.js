import { useContext } from "react";
import { CartContext } from "../context/cart";

export default function useCart() {
    return useContext(CartContext);
}
