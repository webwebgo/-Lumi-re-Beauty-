
import React, { useState } from "react";
import {
  Search,
  ShoppingBag,
  Heart,
  Menu,
  X,
  Star,
  Plus,
  Minus,
  Trash2,
 Camera,
  ArrowRight,
  Sparkles
} from "lucide-react";

const products = [
  {
    id: 1,
    name: "Radiant Glow Foundation",
    category: "Face",
    price: 28,
    rating: 4.9,
    best: true,
    image: "https://joocyee.com/cdn/shop/files/AiryWearLong-LastingFoundation4.jpg?v=1766643698"
  },
  {
    id: 2,
    name: "Velvet Matte Lipstick",
    category: "Lips",
    price: 18,
    rating: 4.8,
    best: true,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600"
  },
  {
    id: 3,
    name: "Blush Crush Palette",
    category: "Face",
    price: 24,
    rating: 4.7,
    best: true,
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600"
  },
  {
    id: 4,
    name: "Lash Volume Mascara",
    category: "Eyes",
    price: 16,
    rating: 4.8,
    best: true,
    image: "https://radiant-professional.com/media/images/products/2026/02/Magna-01_Black_SIiBymi.jpg"
  },
  {
    id: 5,
    name: "Rose Gold Highlighter",
    category: "Face",
    price: 22,
    rating: 4.6,
    best: false,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600"
  },
  {
    id: 6,
    name: "Nude Eyeshadow Palette",
    category: "Eyes",
    price: 32,
    rating: 4.9,
    best: false,
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600"
  },
  {
    id: 7,
    name: "Glossy Lip Oil",
    category: "Lips",
    price: 15,
    rating: 4.7,
    best: false,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600"
  },
  {
    id: 8,
    name: "Beauty Brush Set",
    category: "Tools",
    price: 26,
    rating: 4.8,
    best: false,
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600"
  }
];

function App() {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState("");

  const categories = ["All", "Face", "Eyes", "Lips", "Tools"];

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      category === "All" || product.category === category;

    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const addToCart = (product) => {
    setCart((previous) => {
      const existing = previous.find((item) => item.id === product.id);

      if (existing) {
        return previous.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previous, { ...product, quantity: 1 }];
    });
  };

  const changeQuantity = (id, amount) => {
    setCart((previous) =>
      previous
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const toggleWishlist = (id) => {
    setWishlist((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const subscribe = (event) => {
    event.preventDefault();
    if (email.trim()) {
      alert("Thank you for subscribing to Lumière Beauty!");
      setEmail("");
    }
  };

  return (
    <div className="app">
      <div className="announcement">
        ✨ FREE SHIPPING ON ORDERS OVER $50 ✨
      </div>

      <header className="header">
        <button
          className="icon-btn mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <a href="#home" className="logo">
          LUMIÈRE <span>BEAUTY</span>
        </a>

        <nav className={menuOpen ? "nav active" : "nav"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#products" onClick={() => setMenuOpen(false)}>Shop</a>
          <a href="#bestsellers" onClick={() => setMenuOpen(false)}>Best Sellers</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>

        <div className="header-actions">
          <div className="search-box">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <button className="icon-btn wishlist-header" onClick={() => {
            setCategory("All");
            document.getElementById("products")?.scrollIntoView();
          }}>
            <Heart />
            <span>{wishlist.length}</span>
          </button>

          <button className="icon-btn" onClick={() => setCartOpen(true)}>
            <ShoppingBag />
            <span>{cartCount}</span>
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="eyebrow">
              <Sparkles size={16} /> YOUR BEAUTY, YOUR WAY
            </span>

            <h1>
              Discover Your
              <br />
              <span>Everyday Glow.</span>
            </h1>

            <p>
              Beauty begins with confidence. Explore our collection
              of makeup essentials made to celebrate your unique glow.
            </p>

            <a href="#products" className="primary-btn">
              SHOP COLLECTION <ArrowRight size={18} />
            </a>

            <div className="hero-note">
              <span>✦</span> Beauty that makes you feel beautiful.
            </div>
          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1000"
              alt="Makeup beauty collection"
            />
            <div className="hero-tag">
              <span>NEW</span>
              <strong>Glow Collection</strong>
              <small>Made for you</small>
            </div>
          </div>
        </section>

        <section className="features">
          <div>✦ Premium Quality</div>
          <div>♡ Cruelty Free</div>
          <div>✧ Beauty Essentials</div>
          <div>♧ Made With Love</div>
        </section>

        <section className="products-section" id="products">
          <div className="section-heading">
            <span className="eyebrow">FIND YOUR FAVORITES</span>
            <h2>Our Beauty Collection</h2>
            <p>Everything you need to create your perfect look.</p>
          </div>

          <div className="product-controls">
            <div className="category-tabs">
              {categories.map((item) => (
                <button
                  key={item}
                  className={category === item ? "category active" : "category"}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  <img src={product.image} alt={product.name} />

                  {product.best && (
                    <span className="best-label">BEST SELLER</span>
                  )}

                  <button
                    className={
                      wishlist.includes(product.id)
                        ? "heart-btn liked"
                        : "heart-btn"
                    }
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Add to wishlist"
                  >
                    <Heart size={19} />
                  </button>

                  <button
                    className="quick-add"
                    onClick={() => addToCart(product)}
                  >
                    <Plus size={17} /> ADD TO BAG
                  </button>
                </div>

                <div className="product-info">
                  <span className="product-category">
                    {product.category}
                  </span>
                  <h3>{product.name}</h3>

                  <div className="product-bottom">
                    <strong>${product.price.toFixed(2)}</strong>
                    <span className="rating">
                      <Star size={14} fill="currentColor" />
                      {product.rating}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <p className="empty-message">No products found.</p>
          )}
        </section>

        <section className="bestsellers" id="bestsellers">
          <div className="best-text">
            <span className="eyebrow">CUSTOMER FAVORITES</span>
            <h2>Beauty Best Sellers</h2>
            <p>
              The products everyone is loving. Find your next
              favorite beauty essential.
            </p>
            <a href="#products" className="primary-btn">
              EXPLORE BEST SELLERS <ArrowRight size={18} />
            </a>
          </div>

          <div className="best-image">
            <img
              src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800"
              alt="Beauty products"
            />
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800"
              alt="Makeup products"
            />
          </div>

          <div className="about-text">
            <span className="eyebrow">A LITTLE ABOUT US</span>
            <h2>Beauty Is All About Being You.</h2>
            <p>
              At Lumière Beauty, we believe makeup is more than
              just products. It is a way to express yourself,
              explore your creativity and feel confident.
            </p>
            <p>
              Discover beauty essentials that make every day
              a little more special.
            </p>
            <a href="#products" className="text-link">
              DISCOVER MORE <ArrowRight size={16} />
            </a>
          </div>
        </section>

        <section className="newsletter" id="contact">
          <span className="eyebrow">STAY IN THE GLOW</span>
          <h2>A Little Beauty In Your Inbox.</h2>
          <p>
            Subscribe for beauty updates, new arrivals and special offers.
          </p>

          <form onSubmit={subscribe} className="newsletter-form">
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit">SUBSCRIBE</button>
          </form>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-brand">
          <a href="#home" className="logo">
            LUMIÈRE <span>BEAUTY</span>
          </a>
          <p>Learn. Love. Glow.</p>
        </div>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#products">Shop</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
        </div>

        <a
          href="https://www.instagram.com/"
          target="_blank"
          rel="noreferrer"
          className="social-link"
        >
          <camera size={20} /> camera
        </a>

        <div className="copyright">
          © 2026 Lumière Beauty. All rights reserved.
        </div>
      </footer>

      {cartOpen && (
        <div className="cart-overlay" onClick={() => setCartOpen(false)}>
          <aside className="cart-panel" onClick={(e) => e.stopPropagation()}>
            <div className="cart-header">
              <h2>Your Shopping Bag</h2>
              <button className="icon-btn" onClick={() => setCartOpen(false)}>
                <X />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <ShoppingBag size={45} />
                <h3>Your bag is empty</h3>
                <p>Discover something beautiful!</p>
                <button
                  className="primary-btn"
                  onClick={() => setCartOpen(false)}
                >
                  CONTINUE SHOPPING
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <img src={item.image} alt={item.name} />

                      <div className="cart-item-info">
                        <h4>{item.name}</h4>
                        <strong>${item.price.toFixed(2)}</strong>

                        <div className="quantity-control">
                          <button onClick={() => changeQuantity(item.id, -1)}>
                            <Minus size={14} />
                          </button>
                          <span>{item.quantity}</span>
                          <button onClick={() => changeQuantity(item.id, 1)}>
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>

                      <button
                        className="remove-btn"
                        onClick={() => changeQuantity(item.id, -item.quantity)}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="cart-total">
                  <div>
                    <span>Subtotal</span>
                    <strong>${total.toFixed(2)}</strong>
                  </div>
                  <p>Shipping and taxes calculated at checkout.</p>
                  <button
                    className="primary-btn checkout-btn"
                    onClick={() => alert("Thank you! Checkout is a demo feature.")}
                  >
                    CHECKOUT
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}

export default App;
