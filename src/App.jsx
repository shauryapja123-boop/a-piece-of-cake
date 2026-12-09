const cakes = [
  {
    id: 1,
    name: "Muffins Bites",
    image: "/cakes/muffin-bites.jpg",
    category: "Muffins",
    priceRange: "₹30–₹50",
    desc: "Little chocolate and tutti frutti muffin bites, freshly baked.",
  },
  {
    id: 2,
    name: "Muffins in Tulip",
    image: "/cakes/muffins-in-tulip.jpg",
    category: "Muffins",
    priceRange: "₹80–₹100",
    desc: "Freshly baked muffins served in pretty tulip wrappers.",
  },
  {
    id: 3,
    name: "Cup Cake",
    image: "/cakes/cup-cake.jpg",
    category: "Cupcakes",
    priceRange: "₹60–₹80",
    desc: "Soft chocolate and tutti frutti cupcakes, baked fresh.",
  },
  {
    id: 15,
    name: "Assorted Muffin Box",
    image: "/cakes/assorted-muffin-box.jpg",
    category: "Muffin boxes",
    prices: [],
    desc: "A gift-ready box of assorted freshly baked muffins.",
  },
  {
    id: 16,
    name: "Choco-Chip Muffins",
    image: "/cakes/choco-chip-muffins-box.jpg",
    category: "Muffins",
    prices: [],
    desc: "Soft, gooey chocolate muffins topped with chocolate chips.",
  },
  {
    id: 4,
    name: "Chocolate Chip Muffins",
    image: "/cakes/chocolate-chip-muffins.jpg",
    category: "Muffins",
    prices: [{ size: "50 g", amount: 30 }, { size: "100 g", amount: 60 }],
    desc: "Soft chocolate chip muffins, freshly baked for a little treat.",
  },
  {
    id: 5,
    name: "Tutti Frutti Muffins",
    image: "/cakes/tutti-frutti-muffins.jpg",
    category: "Muffins",
    prices: [{ size: "50 g", amount: 30 }, { size: "100 g", amount: 60 }],
    desc: "Fluffy vanilla muffins dotted with colourful tutti frutti.",
  },
  {
    id: 7,
    name: "Double Chocolate Muffin",
    image: "/cakes/double-chocolate-muffin.jpg",
    category: "Muffins",
    prices: [{ size: "50 g", amount: 30 }, { size: "100 g", amount: 60 }],
    desc: "A rich, moist chocolate muffin for serious chocolate lovers.",
  },
  {
    id: 14,
    name: "Fudgy Chocolate Brownies",
    image: "/cakes/fudgy-brownies.jpg",
    category: "Brownies",
    prices: [{ size: "100 g", amount: 50 }],
    desc: "Rich, fudgy chocolate brownies, perfect for sharing.",
  },
  {
    id: 6,
    name: "Dry Fruit Plum Cake",
    image: "/cakes/dry-fruit-plum-cake.jpg",
    category: "Plum cakes",
    prices: [{ size: "200 g", amount: 250 }, { size: "300 g", amount: 270 }, { size: "500 g", amount: 380 }],
    desc: "A rich plum cake loaded with premium dry fruits.",
  },
  {
    id: 8,
    name: "Choco Chips Plum Cake",
    image: "/cakes/choco-chips-plum-cake.jpg",
    category: "Plum cakes",
    prices: [{ size: "500 g", amount: 490 }, { size: "1 kg", amount: 980 }],
    desc: "Rich plum cake studded with chocolate chips.",
  },
  {
    id: 9,
    name: "Blue Rosette Birthday Cake",
    image: "/cakes/blue-rosette-birthday-cake.jpg",
    category: "Custom celebration cakes",
    prices: [{ size: "500 g", amount: 490 }, { size: "1 kg", amount: 980 }],
    desc: "A blue-and-white rosette cake, made to brighten a birthday.",
  },
  {
    id: 10,
    name: "Celebration Brownie Cake",
    image: "/cakes/celebration-brownie-cake.jpg",
    category: "Made to order",
    prices: [],
    desc: "A brownie celebration cake with candles and festive toppings. Ask us for size and price.",
  },
  {
    id: 11,
    name: "Personalized Chocolate Cake",
    image: "/cakes/chocolate-birthday-cake.jpg",
    category: "Custom celebration cakes",
    prices: [{ size: "500 g", amount: 490 }, { size: "1 kg", amount: 980 }],
    desc: "A chocolate birthday cake finished with your own personal message.",
  },
  {
    id: 12,
    name: "Pastel Blue Birthday Cake",
    image: "/cakes/pastel-blue-birthday-cake.jpg",
    category: "Custom celebration cakes",
    prices: [{ size: "500 g", amount: 490 }, { size: "1 kg", amount: 980 }],
    desc: "A soft pastel design with blue-and-white frosting and birthday details.",
  },
  {
    id: 13,
    name: "Cherry Cream Celebration Cake",
    image: "/cakes/cherry-cream-celebration-cake.jpg",
    category: "Custom celebration cakes",
    prices: [{ size: "500 g", amount: 490 }, { size: "1 kg", amount: 980 }],
    desc: "A pink cream cake topped with cherries and festive sprinkles.",
  },
  {
    id: 17,
    name: "Magical Unicorn & Rainbow",
    image: "/cakes/magical-unicorn-rainbow.jpg",
    category: "Custom celebration cakes",
    prices: [{ size: "500 g", amount: 490 }, { size: "1 kg", amount: 980 }],
    desc: "Whimsical pastel design with a custom rainbow topper.",
  },
  {
    id: 18,
    name: "Chocolate Truffle Rosette",
    image: "/cakes/chocolate-truffle-rosette.jpg",
    category: "Custom celebration cakes",
    prices: [{ size: "500 g", amount: 490 }, { size: "1 kg", amount: 980 }],
    desc: "Decadent chocolate cake with elegant piped rosettes.",
  },
  {
    id: 19,
    name: "BMW Sports Edition",
    image: "/cakes/bmw-sports-edition.jpg",
    category: "Custom celebration cakes",
    prices: [{ size: "500 g", amount: 490 }, { size: "1 kg", amount: 980 }],
    desc: "A custom luxury car-themed cake with fondant accents.",
  },
  {
    id: 20,
    name: "Fresh Tropical Fruit Delight",
    image: "/cakes/fresh-tropical-fruit-delight.jpg",
    category: "Custom celebration cakes",
    prices: [{ size: "500 g", amount: 490 }, { size: "1 kg", amount: 980 }],
    desc: "Topped with kiwi, pineapple, pomegranate, and golden accents.",
  },
  {
    id: 21,
    name: "Cherry Blossom Square",
    image: "/cakes/cherry-blossom-square.jpg",
    category: "Custom celebration cakes",
    prices: [{ size: "500 g", amount: 490 }, { size: "1 kg", amount: 980 }],
    desc: "A classic vanilla-berry cake decorated with fresh cherries.",
  },
  {
    id: 22,
    name: "Pastel Layered Superhero",
    image: "/cakes/pastel-layered-superhero.jpg",
    category: "Custom celebration cakes",
    prices: [{ size: "500 g", amount: 490 }, { size: "1 kg", amount: 980 }],
    desc: "A textured, multi-colour frosted cake with custom lettering.",
  },
];

const WHATSAPP_PHONE = "917838311108";
const ORDER_MESSAGE =
  "You can place your orders and complete your payment directly on 7838311108. Please share your order details there so we can confirm it right away!";

function getWhatsAppUrl(message = ORDER_MESSAGE) {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

function orderCake(cakeName) {
  const message = `Hello, I want to order ${cakeName}. ${ORDER_MESSAGE}`;
  window.open(getWhatsAppUrl(message), "_blank", "noopener,noreferrer");
}

export default function App() {
  return (
    <div className="page">
      <div className="announcement">
        <span>Freshly baked, thoughtfully made</span>
        <span className="announcement-divider" aria-hidden="true">✦</span>
        <span>100% pure veg cakes</span>
      </div>

      <header className="navbar">
        <a className="brand" href="#home" aria-label="A Piece Of Cake home">
          <span className="brand-mark" aria-hidden="true">✿</span>
          <span className="brand-copy">
            <strong>A Piece Of Cake</strong>
            <small>HANDCRAFTED WITH LOVE</small>
          </span>
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#cakes">Our cakes</a>
          <a href="#menu">Full menu</a>
          <a href="#about">Our promise</a>
          <a
            href="https://instagram.com/apieceofcakedelhi"
            target="_blank"
            rel="noreferrer"
          >
            Instagram <span aria-hidden="true">↗</span>
          </a>
        </nav>
        <a className="nav-order" href={getWhatsAppUrl()} target="_blank" rel="noreferrer">
          <span aria-hidden="true">♡</span> Order a cake
        </a>
      </header>

      <main>
        <section className="hero" id="home">
          <video
            className="hero-background"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster="/cakes/chocolate-birthday-cake.jpg"
            aria-hidden="true"
          >
            <source src="/videos/homepage-hero.mp4" type="video/mp4" />
          </video>
          <div className="hero-copy">
            <p className="eyebrow"><span aria-hidden="true">✦</span> PERSONALIZED CAKES · DELHI</p>
            <h1>A wish, written<br />in <em>chocolate.</em></h1>
            <p className="hero-description">
              Handcrafted cakes with a personal message, baked fresh for
              birthdays and every moment worth celebrating.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#cakes">
                Find your cake <span aria-hidden="true">↗</span>
              </a>
              <a className="button button-text" href={getWhatsAppUrl()} target="_blank" rel="noreferrer">
                Request a custom design
              </a>
            </div>
            <div className="hero-note">
              <span className="note-stars" aria-hidden="true">★★★★★</span>
              <span>Made fresh with love, just for you</span>
            </div>
          </div>
          <div className="hero-bake-status" aria-hidden="true">
            <div className="bake-status-heading">
              <span className="caption-dot" />
              <span>SELF-BAKING</span>
              <strong>180°</strong>
            </div>
            <div className="bake-status-label">
              <span className="status-rising">CAKE RISING</span>
              <span className="status-ready">FRESHLY BAKED</span>
            </div>
            <span className="hero-bake-progress"><i /></span>
          </div>
          <span className="hero-steam hero-steam-one" aria-hidden="true" />
          <span className="hero-steam hero-steam-two" aria-hidden="true" />
          <span className="hero-steam hero-steam-three" aria-hidden="true" />
        </section>

        <section className="promise-strip" aria-label="Our baking promises">
          <span><span aria-hidden="true">✿</span> 100% pure veg</span>
          <i />
          <span><span aria-hidden="true">♡</span> Baked fresh for you</span>
          <i />
          <span><span aria-hidden="true">✦</span> Tailored to your celebration</span>
        </section>

        <section className="quality-section" aria-labelledby="quality-heading">
          <div className="quality-heading">
            <p className="eyebrow">A LITTLE EXTRA PEACE OF MIND</p>
            <h2 id="quality-heading">Good food starts with <em>good care.</em></h2>
            <p>We care about what goes into every bake, from our kitchen to your celebrations.</p>
          </div>
          <div className="quality-badges">
            <article className="quality-card">
              <div className="fssai-logo-wrap">
                <img src="/trust/fssai-logo.png" alt="FSSAI logo" />
              </div>
              <div>
                <span className="quality-card-label">FOOD SAFETY</span>
                <h3>FSSAI Registered</h3>
                <p>Registered food business</p>
              </div>
              <span className="quality-check" aria-hidden="true">✓</span>
            </article>
            <article className="quality-card">
              <div className="lab-icon-wrap" aria-hidden="true">
                <svg viewBox="0 0 48 48" fill="none">
                  <path d="M18 7h12M21 7v14L11 38a3 3 0 0 0 2.6 4.5h20.8A3 3 0 0 0 37 38L27 21V7" />
                  <path d="M16 33h16M20 28h8" />
                  <circle cx="23" cy="24" r="1.5" />
                  <circle cx="29" cy="30" r="1.5" />
                </svg>
              </div>
              <div>
                <span className="quality-card-label">QUALITY CARE</span>
                <h3>Lab Tested</h3>
                <p>Quality checked with care</p>
              </div>
              <span className="quality-check" aria-hidden="true">✓</span>
            </article>
          </div>
        </section>

        <section className="cakes-section" id="cakes">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A CAKE FOR EVERY KIND OF HAPPY</p>
              <h2>Our little cake shop</h2>
            </div>
            <p className="section-intro">
              Freshly baked muffins, brownies, plum cakes, and celebration
              cakes. Browse our menu for sizes, flavours, and prices.
            </p>
          </div>
          <div className="cake-grid">
            {cakes.map((cake, index) => (
              <article
                className="cake-card"
                key={cake.id}
                style={{ "--card-index": index }}
              >
                <div className="cake-image-wrap">
                  <img
                    className="cake-image"
                    src={cake.image}
                    alt={cake.name}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="cake-category">{cake.category}</span>
                </div>
                <div className="cake-content">
                  <h3>{cake.name}</h3>
                  <p className="cake-description">{cake.desc}</p>
                  <div className="cake-card-bottom">
                    {cake.priceRange ? (
                      <div className="price-list" aria-label="Price range">
                        <span>Price range <strong>{cake.priceRange}</strong></span>
                      </div>
                    ) : cake.prices.length > 0 ? (
                      <div className="price-list" aria-label="Available sizes and prices">
                        {cake.prices.map((price) => (
                          <span key={price.size}>{price.size} <strong>₹{price.amount}</strong></span>
                        ))}
                      </div>
                    ) : (
                      <span className="custom-order-label">Ask for price</span>
                    )}
                    <button className="order-button" onClick={() => orderCake(cake.name)} aria-label={`Order ${cake.name} on WhatsApp`}>
                      <span aria-hidden="true">↗</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="full-menu-section" id="menu">
          <div className="section-heading">
            <div>
              <p className="eyebrow">MORE FROM OUR BAKERY</p>
              <h2>Our full menu</h2>
            </div>
            <p className="section-intro">
              See the complete bakery and café menus, or take a look at our
              latest bakes.
            </p>
          </div>
          <div className="menu-media-grid">
            <figure className="menu-board">
              <img src="/menu/cakes-menu.jpg" alt="A Piece Of Cake celebration cake menu with cake designs and prices" loading="lazy" decoding="async" />
              <figcaption>Celebration cakes menu</figcaption>
            </figure>
            <figure className="menu-board">
              <img src="/menu/bakery-cafe-menu.jpg" alt="Bakery and café menu with muffins, plum cakes, brownies, and café combos" loading="lazy" decoding="async" />
              <figcaption>Bakery &amp; café menu</figcaption>
            </figure>
            <div className="menu-video-card">
              <p className="eyebrow">FRESH FROM OUR KITCHEN</p>
              <h3>A little look behind the bakes</h3>
              <video controls playsInline preload="metadata" aria-label="Bakery video">
                <source src="/menu/bakery-menu-video.mp4" type="video/mp4" />
                Your browser does not support embedded videos.
              </video>
            </div>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="about-flower" aria-hidden="true">✿</div>
          <p className="eyebrow">A LITTLE LOVE IN EVERY LAYER</p>
          <h2>Celebrations taste better<br />with something <em>made for you.</em></h2>
          <p className="about-copy">
            We believe the best cakes bring people together. Tell us what
            you’re celebrating, and we’ll make something deliciously yours.
          </p>
          <a className="button button-light" href={getWhatsAppUrl()} target="_blank" rel="noreferrer">
            Let’s make it special <span aria-hidden="true">↗</span>
          </a>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark" aria-hidden="true">✿</span>
          <span className="brand-copy">
            <strong>A Piece Of Cake</strong>
            <small>HANDCRAFTED WITH LOVE</small>
          </span>
        </a>
        <div className="footer-contact">
          <span>Questions or custom orders?</span>
          <a href="tel:+917838311108">+91 78383 11108</a>
          <p className="footer-order-message">{ORDER_MESSAGE}</p>
        </div>
        <a className="footer-instagram" href="https://instagram.com/apieceofcakedelhi" target="_blank" rel="noreferrer">
          Follow our bakes on Instagram <span aria-hidden="true">↗</span>
        </a>
        <p className="footer-credit">© 2026 Vanshika Shukla · Baked with love in Delhi</p>
      </footer>

      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noreferrer"
        className="whatsapp"
        aria-label="Chat with us on WhatsApp"
      >
        <span aria-hidden="true">✆</span>
      </a>
    </div>
  );
}
