import HotMenuItem from "../HotMenuItem/HotMenuItem.jsx";
import { DEFAULT_ITEMS } from "../../data/FoodItems.js"

export default function HotMenu({
  titleAccent = "Winter",
  title = "specials",
  subtitle = "Nolen gur, fresh peas and warm pithes. Seasonal dishes from our kitchen, here only while the cold lasts.",
  items = DEFAULT_ITEMS,
  currency = "₹",
  ctaLabel = "View full menu",
  ctaHref = "/menu",
}) {
  return (
    <section className="season" aria-labelledby="season-title">
      <div className="season__container">
        <header className="season__header">
          <h2 className="season__title" id="season-title">
            <em>{titleAccent}</em> {title}
          </h2>
          <p className="season__sub">{subtitle}</p>
        </header>

        <ul className="season__items">
          {items.map((item) => (
            <HotMenuItem key={item.id} item={item} currency={currency} />
          ))}
        </ul>

        <div className="season__cta">
          <a href={ctaHref} className="season-btn">
            {ctaLabel}
          </a>
        </div>
      </div>
    </section>
  );
}