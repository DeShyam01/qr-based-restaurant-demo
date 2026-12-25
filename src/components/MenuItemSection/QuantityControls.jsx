import useCart from "../../hooks/useCart.js";
import "../../styles/QuantityControls.css";

function QuantityControls({ itemId }) {
    const {
               myCart,
               increaseQuantity,
               decreaseQuantity,
           } = useCart();

    const cartItem = myCart.find((item) => item.id === itemId);

    // Guard in case the item was removed from the cart
    if (!cartItem) return null;

    return (
        <div className="qtyControls" role="group" aria-label="Item quantity">
            <button
                type="button"
                className="qtyControls__btn"
                onClick={() => decreaseQuantity(itemId)}
                aria-label="Decrease quantity"
            >
                −
            </button>

            <span className="qtyControls__count" aria-live="polite">
                {cartItem.quantity}
            </span>

            <button
                type="button"
                className="qtyControls__btn"
                onClick={() => increaseQuantity(itemId)}
                aria-label="Increase quantity"
            >
                +
            </button>
        </div>
    );
}

export default QuantityControls;