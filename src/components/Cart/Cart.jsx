import { useState, useRef } from "react";
import useCart from "../../hooks/useCart.js";
import TableBar from "../TableBar";
import CartItems from "./CartItems";
import CartDelivery from "./CartDelivery";
import CartDetails from "./CartDetails";
import "../../styles/Cart.css";
import { useNavigate } from "react-router-dom";
import { placeOrder } from "../../pages/dashboard/api.js";

export default function Cart() {
    const { table, resolving, tableError, myCart, clearCart, increaseQuantity, decreaseQuantity, removeItemFromCart } =
        useCart();

    const navigate = useNavigate();
    const onAddMore = () => navigate("/menu");

    const [step, setStep] = useState(1);
    const [deliveryMethod, setDeliveryMethod] = useState("");

    const total = myCart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0,
    );

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [orderId, setOrderId] = useState(null);

    const pendingOrder = useRef(null);

    async function handleSubmit(details) {
        if (loading || orderId) return;

        setLoading(true);
        setError("");

        try {
            const key = JSON.stringify(details);

            if (pendingOrder.current?.key !== key) {
                pendingOrder.current = {
                    key,
                    requestId: crypto.randomUUID?.() ?? "10000000-1000-4000-8000-100000000000".replace(/[018]/g, c =>
                        (+c ^ crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (+c / 4))).toString(16)
                    ),
                };
            }

            const response = await placeOrder(
                details,
                pendingOrder.current.requestId,
            );

            if (!Number.isInteger(response.id)) throw new Error("Missing order receipt. Please retry.");
            setOrderId(response.id);

            pendingOrder.current = null;

            // Remove items only after the API confirms the order.
            clearCart();
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    if (orderId) {
        return (
            <section className="cart__container">
                <div className="container">
                    <div className="cart__empty" role="status">
                        <h3>Order #{orderId} received</h3>
                        <p>{table ? "Table " + table.tableNumber + " · Please pay at the restaurant." : "Your order has been sent to the restaurant."}</p>
                        <button onClick={onAddMore}>Explore Menu</button>
                    </div>
                </div>
            </section>
        );
    }
    return (
        <section className="cart__container">
            <div className="container">
                <section className="cart">
                    <div className="cart__header">
                        <h2>Your Cart</h2>
                        <p>{table ? "Dine-in · Table " + table.tableNumber : "Complete your order in three simple steps."}</p>
                    </div>

                    {step === 1 && <TableBar />}
                    {!resolving && !tableError && <>
                    <div className="cart__progress">
                        {(table ? [1, 3] : [1, 2, 3]).map((number, index) => (
                            <div
                                key={number}
                                className={`cart__progressStep ${
                                    step >= number
                                        ? "cart__progressStep--active"
                                        : ""
                                }`}
                            >
                                <span>{index + 1}</span>
                                <small>
                                    {number === 1
                                        ? "My Cart"
                                        : number === 2
                                          ? "Delivery"
                                          : "Details"}
                                </small>
                            </div>
                        ))}
                    </div>

                    {step === 1 && (
                        <CartItems
                            items={myCart}
                            total={total}
                            onQuantityIncrease={increaseQuantity}
                            onQuantityDecrease={decreaseQuantity}
                            onRemoveItem={removeItemFromCart}
                            onAddMore={onAddMore}
                            onConfirm={() => setStep(table ? 3 : 2)}
                        />
                    )}

                    {step === 2 && (
                        <CartDelivery
                            deliveryMethod={deliveryMethod}
                            setDeliveryMethod={setDeliveryMethod}
                            onBack={() => setStep(1)}
                            onContinue={() => setStep(3)}
                        />
                    )}

                    {step === 3 && error && <p role="alert">{error}</p>}
                    {step === 3 && (
                        <CartDetails
                            table={table}
                            deliveryMethod={table ? "dinein" : deliveryMethod}
                            cart={myCart}
                            onBack={() => { setError(""); setStep(table ? 1 : 2); }}
                            onSubmit={handleSubmit}
                            loading={loading}
                        />
                    )}
                    </>}
                </section>
            </div>
        </section>
    );
}
