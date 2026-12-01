const cakes = [
  {
    id: 1,
    name: "Magical Unicorn & Rainbow",
    image: "/cakes/unicorn-rainbow.jpg",
    category: "Birthday favourite",
    price500: 490,
    price1kg: 980,
    desc: "A playful pink celebration cake with plenty of party magic.",
  },
  {
    id: 2,
    name: "Chocolate Truffle Rosette",
    image: "/cakes/chocolate-truffle.jpg",
    category: "Rich & indulgent",
    price500: 490,
    price1kg: 980,
    desc: "Deep chocolate, silky ganache, and delicate rosettes.",
  },
  {
    id: 3,
    name: "Chocolate Birthday Cake",
    image: "/cakes/birthday-message.jpg",
    category: "A birthday classic",
    price500: 490,
    price1kg: 980,
    desc: "Rich chocolate finished with a personal birthday message.",
  },
  {
    id: 4,
    name: "Fresh Tropical Fruit Delight",
    image: "/cakes/tropical-fruit.jpg",
    category: "Fresh & fruity",
    price500: 490,
    price1kg: 980,
    desc: "Soft layers, fresh fruit, and a light cream finish.",
  },
  {
    id: 5,
    name: "Strawberry Cream Cupcakes",
    image: "/cakes/strawberry-cupcakes.jpg",
    category: "Pretty & pink",
    price500: 490,
    price1kg: 980,
    desc: "Fluffy vanilla cupcakes topped with strawberry cream.",
  },
  {
    id: 6,
    name: "Mint Sprinkle Cupcakes",
    image: "/cakes/mint-cupcakes.jpg",
    category: "A little pop of colour",
    price500: 490,
    price1kg: 980,
    desc: "Minty frosting and colourful sprinkles for sharing.",
  },
  {
    id: 7,
    name: "Raspberry Cream Cake",
    image: "/cakes/raspberry-cream.jpg",
    category: "Berry lovely",
    price500: 490,
    price1kg: 980,
    desc: "Delicate cream layers with a bright raspberry finish.",
  },
  {
    id: 8,
    name: "Coffee Cream Layer Cake",
    image: "/cakes/coffee-layer.jpg",
    category: "For the coffee lover",
    price500: 490,
    price1kg: 980,
    desc: "Soft sponge, smooth coffee cream, and chocolate curls.",
  },
  {
    id: 9,
    name: "Black Forest Slice Cake",
    image: "/cakes/black-forest.jpg",
    category: "Chocolate & cherries",
    price500: 490,
    price1kg: 980,
    desc: "Chocolate sponge, cherry filling, and clouds of cream.",
  },
  {
    id: 10,
    name: "Lemon Cream Cupcakes",
    image: "/cakes/lemon-cupcakes.jpg",
    category: "Bright & buttery",
    price500: 490,
    price1kg: 980,
    desc: "Light lemon cakes with a swirl of sweet citrus cream.",
  },
  {
    id: 11,
    name: "Chocolate Sprinkle Cake",
    image: "/cakes/chocolate-sprinkle.jpg",
    category: "Chocolate favourite",
    price500: 490,
    price1kg: 980,
    desc: "A soft chocolate sponge with a glossy sprinkle topping.",
  },
  {
    id: 12,
    name: "Fudgy Brownie Stack",
    image: "/cakes/brownie-stack.jpg",
    category: "A little extra indulgence",
    price500: 490,
    price1kg: 980,
    desc: "Dense, fudgy chocolate squares made for sharing.",
  },
];

function orderCake(cakeName) {
  const phone = "918766308478";
  const message = `Hello, I want to order ${cakeName}`;
  window.open(
    `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
    "_blank",
    "noopener,noreferrer"
  );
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
          <a href="#about">Our promise</a>
          <a
            href="https://instagram.com/apieceofcakedelhi"
            target="_blank"
            rel="noreferrer"
          >
            Instagram <span aria-hidden="true">↗</span>
          </a>
        </nav>
        <a className="nav-order" href="https://wa.me/918766308478" target="_blank" rel="noreferrer">
          <span aria-hidden="true">♡</span> Order a cake
        </a>
      </header>

      <main>
        <section className="hero" id="home">
          <img
            className="hero-background"
            src="/cakes/birthday-message.jpg"
            alt="Chocolate cake with Happy Birthday written in chocolate"
          />
          <img
            className="hero-cake-reveal"
            src="/cakes/birthday-message.jpg"
            alt=""
            aria-hidden="true"
          />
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
              <a className="button button-text" href="https://wa.me/918766308478" target="_blank" rel="noreferrer">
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

        <section className="cakes-section" id="cakes">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A CAKE FOR EVERY KIND OF HAPPY</p>
              <h2>Our little cake shop</h2>
            </div>
            <p className="section-intro">
              From a favourite classic to a cake made just for you, every slice
              starts with something lovely. Photos are inspiration; custom
              designs may vary.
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
                    <div className="price-list" aria-label="Available cake sizes">
                      <span>500 g <strong>₹{cake.price500}</strong></span>
                      <span>1 kg <strong>₹{cake.price1kg}</strong></span>
                    </div>
                    <button className="order-button" onClick={() => orderCake(cake.name)} aria-label={`Order ${cake.name} on WhatsApp`}>
                      <span aria-hidden="true">↗</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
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
          <a className="button button-light" href="https://wa.me/918766308478" target="_blank" rel="noreferrer">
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
          <a href="tel:+918766308478">+91 87663 08478</a>
        </div>
        <a className="footer-instagram" href="https://instagram.com/apieceofcakedelhi" target="_blank" rel="noreferrer">
          Follow our bakes on Instagram <span aria-hidden="true">↗</span>
        </a>
        <p className="footer-credit">© 2026 Vanshika Shukla · Baked with love in Delhi</p>
      </footer>

      <a
        href="https://wa.me/918766308478"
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
