import { useNavigate } from "react-router-dom";
import useCart from "../../hooks/useCart.js";
import QuantityControls from "./QuantityControls.jsx";

function MenuItemSection({ type, items = [], isActive }) {

    const { createMyCart, existInCart } = useCart();

    const navigate = useNavigate();

    const handleSelectCategory = (foodCategory) => {
        navigate(`/menu/${foodCategory}`);
    };

    if (!items.length) return null;

    return (
        <section className="menuSection">

            {/* Category Header */}
            <div className="menuSection__header">
                <h2>{type}</h2>
                {!isActive && (
                    <button
                    className="menuSection__seeAll"
                    onClick={() => {
                        handleSelectCategory(type.trim().toLowerCase().replace(/\s+/g, ""))
                    }}
                >
                    See All
                </button>
                )}
            </div>

            {/* Food Items */}
            <div className="menuSection__list">

                {items.map(item => (
                    <article className="menuItem" key={item.id}>
                        <div className="menuItem__imageWrapper">
                            <img
                                src={item.image}
                                alt={item.name}
                                className="menuItem__image"
                            />
                            {item.diet && (
                                <span
                                    className={`menuItem__diet menuItem__diet--${item.diet}`}
                                    style={{
                                        color: item.diet === "veg" ? "green" : "red",
                                        borderColor: item.diet === "veg" ? "green" : "red"
                                    }}
                                >
                                    ●
                                </span>
                            )}
                        </div>

                        <div className="menuItem__details">
                            <h3>{item.name}</h3>
                            {item.rating && (
                                <div className="menuItem__rating">
                                    <span>★</span>
                                    {item.rating}
                                    {item.reviews && ` (${item.reviews})`}
                                </div>
                            )}
                            <p>{item.description}</p>
                        </div>

                        <div className="menuItem__actions">
                            <span className="menuItem__price">
                                ₹{item.price}
                            </span>

                            {existInCart(item.id) ? (
                                <QuantityControls itemId={item.id} />
                            ) : (
                                <button
                                    className="menuItem__add"
                                    onClick={() => createMyCart?.(item)}
                                >
                                    <span>+</span> ADD
                                </button> 
                            )}


                        </div>
                    </article>
                ))}

            </div>

        </section>
    );
}

export default MenuItemSection;