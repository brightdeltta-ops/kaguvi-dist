import { useMemo, useState } from 'react';
import './App.css';

const products = [
  {
    id: 1,
    name: 'Diesel Engines',
    detail: 'Find engines from competing suppliers.',
    category: 'Engines',
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=900'
  },
  {
    id: 2,
    name: 'Gearboxes',
    detail: 'Compare transmission options.',
    category: 'Gearboxes',
    image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=900'
  },
  {
    id: 3,
    name: 'Vehicle Parts',
    detail: 'Discover parts and components.',
    category: 'Parts',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=900'
  }
];

function App() {
  const [search, setSearch] = useState('');

  const results = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return products;

    return products.filter((item) =>
      `${item.name} ${item.detail} ${item.category}`
        .toLowerCase()
        .includes(term)
    );
  }, [search]);

  return (
    <div className="site">
      <header className="topbar">
        <a className="wordmark" href="#" aria-label="KAGUVI DIST home">
          KAGUVI <span>DIST</span>
        </a>

        <nav className="nav-links">
          <a href="#discover">Discover</a>
          <a href="#buyers">Buyers</a>
          <a href="#suppliers">Suppliers</a>
        </nav>

        <a className="top-action" href="#join">Get started</a>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot" />
              THE SOURCING MARKETPLACE
            </div>

            <h1>Source smarter.<br /><span>Buy with confidence.</span></h1>

            <p>
              Find products, connect with suppliers and compare competing
              offers in one marketplace.
            </p>

            <div className="hero-buttons">
              <a className="primary-button" href="#discover">Explore marketplace</a>
              <a className="secondary-link" href="#how-it-works">How it works <span>→</span></a>
            </div>

            <div className="hero-promise">
              <span>✓</span> More supplier choice. Better-informed decisions.
            </div>
          </div>

          <div className="hero-photo">
            <img
              src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1400"
              alt="Automotive engine sourcing"
            />
            <div className="photo-label">
              <span>ONE MARKETPLACE</span>
              <strong>Many ways to source.</strong>
            </div>
          </div>
        </section>

        <section className="search-area" aria-label="Marketplace search">
          <div className="search-intro">
            <span>MARKETPLACE SEARCH</span>
            <strong>What do you need?</strong>
          </div>
          <div className="search-box">
            <span className="search-symbol">⌕</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Try engines, gearboxes or parts"
              aria-label="Search products"
            />
            <a href="#discover">Search</a>
          </div>
        </section>

        <section className="discover-section" id="discover">
          <div className="section-top">
            <div>
              <span className="section-kicker">EXPLORE</span>
              <h2>Discover the marketplace</h2>
              <p>Explore product categories and sourcing opportunities.</p>
            </div>
            <span className="section-count">PRODUCT CATEGORIES</span>
          </div>

          <div className="product-grid">
            {results.map((item) => (
              <article className="product-card" key={item.id}>
                <a href="#join" className="product-photo">
                  <img src={item.image} alt={item.name} loading="lazy" />
                  <span className="photo-arrow">↗</span>
                </a>
                <div className="product-copy">
                  <span>{item.category}</span>
                  <h3>{item.name}</h3>
                  <p>{item.detail}</p>
                </div>
              </article>
            ))}
            {results.length === 0 && (
              <p className="no-results">No matching categories. Try another search.</p>
            )}
          </div>
          <p className="sample-note">
            Category previews are illustrative. Live supplier listings will
            appear as businesses join KAGUVI DIST.
          </p>
        </section>

        <section className="how-section" id="how-it-works">
          <div className="how-heading">
            <span className="section-kicker">HOW IT WORKS</span>
            <h2>One marketplace.<br />Two ways to connect.</h2>
          </div>

          <div className="how-cards">
            <article className="how-card buyer-card" id="buyers">
              <span className="card-number">01 / BUYERS</span>
              <h3>Tell suppliers what you need.</h3>
              <p>
                Submit a product request and receive competing offers from
                suppliers. Compare your options and choose.
              </p>
              <a href="#join">Source a product <span>→</span></a>
            </article>

            <article className="how-card supplier-card" id="suppliers">
              <span className="card-number">02 / SUPPLIERS</span>
              <h3>Put your products in the market.</h3>
              <p>
                Showcase available products, respond to buyer requests and
                connect with customers looking for what you sell.
              </p>
              <a href="#join">Reach buyers <span>→</span></a>
            </article>
          </div>
        </section>

        <section className="market-desk">
          <div>
            <span className="section-kicker">THE KAGUVI MARKET DESK</span>
            <h2>Stay connected<br />to the market.</h2>
            <p>
              A daily destination for new products, sourcing opportunities,
              supplier activity and market updates.
            </p>
          </div>
          <div className="desk-words">
            <span>DISCOVER</span>
            <span>COMPARE</span>
            <span>CONNECT</span>
          </div>
        </section>

        <section className="join-section" id="join">
          <span className="section-kicker">KAGUVI DIST</span>
          <h2>Better sourcing<br />starts with a connection.</h2>
          <p>Bringing buyers and suppliers closer together.</p>
          <a href="#discover" className="primary-button">Explore the marketplace</a>
        </section>
      </main>

      <footer className="footer">
        <a className="wordmark footer-wordmark" href="#">KAGUVI <span>DIST</span></a>
        <p>The sourcing marketplace.</p>
        <small>© 2026 KAGUVI DIST</small>
      </footer>
    </div>
  );
}

export default App;
