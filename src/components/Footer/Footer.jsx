export default function Footer() {
  return(

    // <footer className='section'>
    <footer className=''>
      <div className="container">
        <div className="upperFooter">
          <div className='upperFooter__left'>
            <h2 className="upperFooter__title">Order in, or book a table for tonight</h2>
          </div>
          <div className="upperFooter__right">
            <a className="button button__light" href="#menu">
              Order Now
            </a>
            <a className="text__link" href="#reserve">
              Book a Table <span>→</span>
            </a>
          </div>
        </div>
        <div className="lowerFooter">

        {/* <footer className="site-footer">
              <div className="wrap">
                <div className="footer-grid">
                  <div>
                    <h4>{SITE.name}</h4>
                    <p style={{ fontSize: "0.92rem", maxWidth: 260 }}>{SITE.tagline}</p>
                    <p style={{ fontSize: "0.85rem", marginTop: 14 }}>{SITE.address}</p>
                  </div>        

                  <div>
                    <h4>Explore</h4>
                    <ul>
                      <li><Link href="/">Home</Link></li>
                      <li><Link href="/menu">Menu</Link></li>
                      <li><Link href="/cart">Cart</Link></li>
                    </ul>
                  </div>        

                  <div>
                    <h4>Hours</h4>
                    <ul>
                      {SITE.hours.map((h) => (
                        <li key={h.day} style={{ fontSize: "0.9rem" }}>
                          {h.day}: {h.time}
                        </li>
                      ))}
                    </ul>
                    <p style={{ marginTop: 14, fontSize: "0.9rem" }}>{SITE.phoneDisplay}</p>
                  </div>        

                  <div>
                    <h4>Find us</h4>
                    <div className="footer-map">
                      <iframe
                        src={SITE.mapsEmbedSrc}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="TFP - The Foodplex location"
                      />
                    </div>
                    <a
                      href={SITE.mapsShareUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ display: "inline-block", marginTop: 10, fontSize: "0.85rem", color: "#f0c98a" }}
                    >
                      Get directions →
                    </a>
                  </div>
                </div>        

                <div className="footer-bottom">
                  <span>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</span>
                  <span style={{ display: "flex", gap: 18 }}>
                    <Link href="/privacy-policy">Privacy Policy</Link>
                    <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
                  </span>
                </div>
              </div>
            </footer> */}

            <div className="lowerFooter__grid">
              <div className="lowerFooter__resDetails">
                <h4 className='lowerFooter__title'>The FoodPlex</h4>
                <p className='lowerFooter__tagline'>
                  Good food. Good company. Good times.
                </p>
                <p className='lowerFooter__address'>
                  Eden Pavilion, 561/D Lake View Park Road, Subhas Pally Park, Bonhooghly, Baranagar, West Bengal 700108
                </p>
              </div>      

              <div className='lowerFooter__resTiming'>
                    <h4 className='lowerFooter__title'>Hours</h4>
                    <ul className='lowerFooter__resTimings'>
                      <li className='lowerFooter__resTiming'>Mon – Fri: 12:00 PM – 11:00 PM</li>
                      <li className='lowerFooter__resTiming'>Sat – Sun: 12:00 PM – 11:30 PM</li>
                    </ul>
                    <p className='lowerFooter__phone'>+91 90000 00000</p>
              </div>        

              <div className='lowerFooter__resAddress'>
                    <h4 className='lowerFooter__title'>Find us</h4>
                    <div className="lowerFooter__resMap">
                      <iframe
                        src="https://www.google.com/maps?q=TFP+-+The+Foodplex,+Eden+Pavilion,+561%2FD,+Lake+View+Park+Rd,+Subhas+Pally+Park,+Bonhooghly,+Baranagar,+West+Bengal+700108&output=embed"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="TFP - The Foodplex location"
                      />
                    </div>
                    <a
                      href="https://maps.app.goo.gl/5QXK4Fwjmuh4mnTA7"
                      target="_blank"
                      rel="noopener noreferrer"
                      className='lowerFooter__resDirection'
                    >
                      Get directions →
                    </a>
              </div>
            </div>

            <div className="lowerFooter__bottom">
              <span className='lowerFooter__copyRight'>© {new Date().getFullYear()} The FoodPlex. All rights reserved.</span>
              <span className='lowerFooter__legalLinks'>
                <a href="/privacy-policy">Privacy Policy</a>
                <a href="/terms-and-conditions">Terms &amp; Conditions</a>
              </span>
            </div>
        </div>
      </div>
    </footer>
  )
}