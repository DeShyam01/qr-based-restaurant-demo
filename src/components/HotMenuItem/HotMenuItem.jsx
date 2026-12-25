export default function SeasonalItem({ item, currency }) {
  const dietLabel = item.diet === "veg" ? "Vegetarian" : "Non-vegetarian";

  return (
    <li className="season-item" data-diet={item.diet}>
      <div className="season-item__media">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          onError={(e) => {
            // Hides a broken image so the gradient background shows instead
            e.currentTarget.style.display = "none";
          }}
        />
      </div>

      <div className="season-item__body">
        <div className="season-item__top">
          <h3 className="season-item__name">
            <a href={item.href}>{item.name}</a>
          </h3>
          <span className="season-item__price">
            {currency}
            {item.price}
          </span>
        </div>

        <p className="season-item__desc">{item.description}</p>

        <div className="season-item__meta">
          <span className="season-diet" role="img" aria-label={dietLabel} />
          {item.cuisine}
        </div>
      </div>
    </li>
  );
}