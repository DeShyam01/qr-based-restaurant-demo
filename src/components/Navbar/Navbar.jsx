import useCart from "../../hooks/useCart.js";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

export default function Navbar() {
  const cartCount = useCart().myCart.reduce((sum, item) => sum + item.quantity, 0);

  const Navigate = useNavigate();


  return(
      <header className='siteHeader'>
        <section className="navbar__container">
          <div className="container">
            <nav className="navbar">
              <div className="navbar__left">
                <a className="brand" href="#home" aria-label="The Foodplex home">
                  {/* <span className="brandMark">TFP</span> */}
                  <figure className="brandLogo"><img src="/logoH.jpeg" alt="" /></figure>
                  <span>
                    <strong>THE FOODPLEX</strong>
                    <small>EDEN PAVILION · BONHOOGHLY</small>
                  </span>
                </a>
              </div>
              <div className="navbar__right">
                <label className="menuToggle" htmlFor="menuToggleBtn" aria-label="Open navigation">
                  ☰
                  <input type="checkbox" name="menuToggleBtn" id="menuToggleBtn" />
                </label>
                <ul className="navbar__links">
                  <li className="navbar__link"><Link to="/">Home</Link></li>
                  <li className="navbar__link"><Link to="#about">About</Link></li>
                  <li className="navbar__link"><Link to="/menu">Menu</Link></li>
                  <li className="navbar__link"><Link to="/">Reviews</Link></li>
                  <li className="navbar__link"><Link to="/" className="navbar__cta">Book a Table</Link></li>
                  <li className="navbar__link">
                    <button
                        className="menu__cart"
                        onClick={() => Navigate("/cart")}
                        aria-label="Open shopping cart"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            width="25"
                            height="25"
                        >
                            <path d="M2 3h2l2.5 12h12l3-9H5" />
                            <circle cx="9" cy="20" r="1.5" />
                            <circle cx="18" cy="20" r="1.5" />
                        </svg>

                        {cartCount > 0 && (
                            <span className="menu__cartCount">
                                {cartCount}
                            </span>
                        )}
                    </button>
                  </li>
                </ul>
              </div>
            </nav>
          </div>
        </section>
      </header>
  );
}