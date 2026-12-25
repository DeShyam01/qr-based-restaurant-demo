export default function Hero() {
  return(
    <section className="hero" id="home">
      <div className="container">
        
      <div className="hero__image"></div>
      <div className="hero__overlay"></div>
      <div className="hero__content">
        <h1 className="hero__title">
          Come hungry.<br />
          <em>Leave delighted.</em>
        </h1>

        <p className="hero__description">
          A lively dining destination in Bonhooghly bringing together North Indian,
          Bengali, Mughlai, Chinese and more.
        </p>

        <div className="hero__actions">
          <a className="button button__light" href="#menu">
            Explore the menu
          </a>

          <a className="text__link" href="#reserve">
            Book a table <span>→</span>
          </a>
        </div>
      </div>

      <p className="hero__note">
        EDEN PAVILION · 561/D LAKE VIEW PARK ROAD
      </p>
      </div>
    </section>

  );
}