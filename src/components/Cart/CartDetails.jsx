import { useState } from "react";

export default function CartDetails({
    deliveryMethod,
    cart,
    table,
    onBack,
    onSubmit,
    loading,
}) {
    const [name, setName] = useState("");
    const [cookingInstructions, setNotes] = useState("");
    const [address, setAddress] = useState("");
    const [pickupTime, setPickupTime] = useState("");

    function handleSubmit(e) {
        e.preventDefault();

        onSubmit({
            name,
            cart,
            deliveryMethod,
            ...(table ? { tableToken: table.token, cookingInstructions } : deliveryMethod === "delivery" ? { address } : { pickupTime }),
        });
    }

    return (
        <form className="cartDetails" onSubmit={handleSubmit}>
            <h3>Your Details</h3>

            <label htmlFor="customerName">{table ? "Name (optional)" : "Full Name"}</label>
            <input
                id="customerName"
                maxLength={100}
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                disabled={loading}
                required={!table}
            />

            {table ? (
                <>
                    <label htmlFor="notes">Cooking instructions (optional)</label>
                    <textarea id="notes" value={cookingInstructions} maxLength={500}
                        placeholder="Less spicy, no onions…" disabled={loading}
                        onChange={e => setNotes(e.target.value)} />
                    <p>Table {table.tableNumber} · ₹{cart.reduce((sum, i) => sum + i.price * i.quantity, 0)} · Pay at the restaurant</p>
                </>
            ) : deliveryMethod === "delivery" ? (
                <>
                    <label htmlFor="deliveryAddress">Delivery Address</label>
                    <textarea
                        id="deliveryAddress"
                        maxLength={500}
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="House number, street, area, landmark..."
                        disabled={loading}
                        required
                    />
                </>
            ) : (
                <>
                    <label htmlFor="pickupTime">Preferred Pick Up Time</label>
                    <input
                        id="pickupTime"
                        type="time"
                        value={pickupTime}
                        onChange={(e) => setPickupTime(e.target.value)}
                        disabled={loading}
                        required
                    />
                </>
            )}

            <div className="cartDetails__actions">
                <button type="button" onClick={onBack} disabled={loading}>
                    ← Back
                </button>

                <button type="submit" disabled={loading}>
                    {loading ? "Placing Order..." : "Place Order →"}
                </button>
            </div>
        </form>
    );
}
