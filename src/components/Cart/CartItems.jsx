
export default function CartItems({
    items,
    total,
    // onUpdateQuantity,
    onQuantityIncrease,
    onQuantityDecrease,
    onRemoveItem,
    onAddMore,
    onConfirm
}) {
    if (items.length === 0) {
        return (
            <div className="cart__empty">
                <h3>Your cart is empty</h3>
                <p>Add something delicious to get started.</p>
                <button onClick={onAddMore}>Explore Menu</button>
            </div>
        );
    }

    return (
        <div className="cartItems">
            <div className="cartItems__list">
                {items.map((item) => (
                    <article className="cartItem" key={item.id}>
                        <img
                            className="cartItem__image"
                            src={item.image}
                            alt={item.name}
                        />

                        <div className="cartItem__info">
                            <h3>{item.name}</h3>
                            <p>₹{item.price}</p>

                            <div className="cartItem__quantity">
                                <button
                                    onClick={() =>
                                        // onUpdateQuantity(
                                        //     item.id,
                                        //     Math.max(1, item.quantity - 1)
                                        // )
                                        onQuantityDecrease(item.id)
                                    }
                                    aria-label={`Decrease ${item.name} quantity`}
                                >
                                    −
                                </button>

                                <span>{item.quantity}</span>

                                <button
                                    onClick={() =>
                                        // onUpdateQuantity(
                                        //     item.id,
                                        //     item.quantity + 1
                                        // )
                                        onQuantityIncrease(item.id)
                                    }
                                    aria-label={`Increase ${item.name} quantity`}
                                >
                                    +
                                </button>
                            </div>
                        </div>

                        <div className="cartItem__right">
                            <strong>₹{item.price * item.quantity}</strong>
                            <button
                                className="cartItem__remove"
                                onClick={() => onRemoveItem(item.id)}
                            >
                                Remove
                            </button>
                        </div>
                    </article>
                ))}
            </div>

            <div className="cartItems__total">
                <span>Subtotal</span>
                <strong>₹{total}</strong>
            </div>

            <div className="cartItems__actions">
                <button
                    className="cartItems__addMore"
                    onClick={onAddMore}
                >
                    + Add More Items
                </button>

                <button
                    className="cartItems__confirm"
                    onClick={onConfirm}
                >
                    Confirm Cart →
                </button>
            </div>
        </div>
    );
}
