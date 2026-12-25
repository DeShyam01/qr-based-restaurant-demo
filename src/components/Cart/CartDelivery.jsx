
export default function CartDelivery({
    deliveryMethod,
    setDeliveryMethod,
    onBack,
    onContinue
}) {
    return (
        <div className="cartDelivery">
            <h3>How would you like to receive your order?</h3>

            <div className="cartDelivery__options">
                <button
                    className={`cartDelivery__option ${
                        deliveryMethod === "delivery"
                            ? "cartDelivery__option--active"
                            : ""
                    }`}
                    onClick={() => setDeliveryMethod("delivery")}
                >
                    <span className="cartDelivery__icon">🚚</span>
                    <strong>Home Delivery</strong>
                    <small>Get your food delivered to your doorstep.</small>
                </button>

                <button
                    className={`cartDelivery__option ${
                        deliveryMethod === "pickup"
                            ? "cartDelivery__option--active"
                            : ""
                    }`}
                    onClick={() => setDeliveryMethod("pickup")}
                >
                    <span className="cartDelivery__icon">🏃</span>
                    <strong>Pick Up</strong>
                    <small>Collect your order from our restaurant.</small>
                </button>
            </div>

            <div className="cartDelivery__actions">
                <button onClick={onBack}>← Back</button>
                <button
                    disabled={!deliveryMethod}
                    onClick={onContinue}
                >
                    Continue →
                </button>
            </div>
        </div>
    );
}
