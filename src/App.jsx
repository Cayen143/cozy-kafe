import React, { useMemo, useState } from "react";
import Header from "./components/Header.jsx";
import MenuSection from "./components/MenuSection.jsx";
import ContactForm from "./components/ContactForm.jsx";
import Footer from "./components/Footer.jsx";
import { menuItems, cafeHours } from "./data.js";

const categories = ["All", "Coffee", "Cold Drinks", "Pastries"];

function Hero({ onExplore }) {
  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-line" /> YOUR EVERYDAY LITTLE ESCAPE</p>
        <h1>Good coffee.<br /><em>Warm moments.</em></h1>
        <p className="hero-description">A cozy corner for your slow mornings, heartfelt catch-ups, and everything in between.</p>
        <div className="hero-actions">
          <button className="button button-dark" onClick={onExplore}>Explore our menu <span>↗</span></button>
          <a className="text-link" href="#story">Get to know us <span>→</span></a>
        </div>
        <div className="hero-note"><span className="note-star">✳</span><span><b>Made with care</b><small>One cup at a time</small></span></div>
      </div>
      <div className="hero-visual">
        <img className="hero-photo" src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1200&q=90" alt="Warm and inviting café interior with wooden tables" />
        <div className="photo-sticker"><span>TAKE A</span><b>coffee<br />break</b><span>YOU DESERVE IT ✳</span></div>
        <div className="hero-caption">A warm seat is waiting for you.</div>
      </div>
    </section>
  );
}

function StorySection() {
  return (
    <section className="story-section" id="story">
      <div className="story-image">
        <img src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=85" alt="Barista preparing a fresh cup of coffee" loading="lazy" />
        <span className="image-caption">A little comfort in every cup.</span>
      </div>
      <div className="story-copy">
        <p className="eyebrow">OUR LITTLE STORY</p>
        <h2>More than coffee,<br /><em>it's a feeling.</em></h2>
        <p>Cozy Kafe was imagined as a welcoming neighborhood hideaway — a place where the coffee is thoughtful, the pastries are comforting, and nobody has to rush.</p>
        <p>Whether you're catching up with a friend or enjoying a quiet moment on your own, there's always room for you here.</p>
        <a className="text-link" href="#visit">Come say hello <span>→</span></a>
      </div>
    </section>
  );
}

function VisitSection() {
  return (
    <section className="visit-section section" id="visit">
      <div className="visit-copy">
        <p className="eyebrow">DROP BY WHENEVER</p>
        <h2>Your cozy corner<br /><em>is right here.</em></h2>
        <p>Bring a book, bring a friend, or just bring yourself. We'll save you a seat.</p>
        <div className="visit-details">
          <div><span className="detail-icon">⌖</span><p><b>Find us</b><br />Cozy Kafe, Your Neighborhood<br /><small>Fictional sample address for this project</small></p></div>
          <div><span className="detail-icon">♡</span><p><b>Good to know</b><br />Walk-ins are always welcome.</p></div>
        </div>
      </div>
      <div className="hours-card">
        <div className="hours-title"><span>☼</span><div><h3>Opening hours</h3><p>Come in, slow down.</p></div></div>
        <table>
          <thead><tr><th>Day</th><th>Hours</th></tr></thead>
          <tbody>{cafeHours.map(([day, hours]) => <tr key={day}><td>{day}</td><td>{hours}</td></tr>)}</tbody>
        </table>
        <p className="hours-footnote">Hours are sample information for the school project.</p>
      </div>
    </section>
  );
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [stock, setStock] = useState(() => Object.fromEntries(menuItems.map(item => [item.id, item.stock])));
  const [cart, setCart] = useState({});
  const cartCount = Object.values(cart).reduce((total, quantity) => total + quantity, 0);
  const [darkMode, setDarkMode] = useState(false);
  const [toast, setToast] = useState("");

  // var is included as a small learning example; let is used for a mutable local total.
  var cafeName = "Cozy Kafe";
  let menuCount = menuItems.length;
  const filteredItems = useMemo(() => {
    const normalizedSearch = search.toLowerCase().trim();
    return menuItems.filter(item => {
      const matchesCategory = activeCategory === "All" || item.category === activeCategory;
      const matchesSearch = item.name.toLowerCase().includes(normalizedSearch) ||
        item.description.toLowerCase().includes(normalizedSearch);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const showToast = message => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2200);
  };

  // Adding an item reduces its available stock by one.
  const addToBag = item => {
    if ((stock[item.id] ?? 0) <= 0) {
      showToast("Sorry, this item is out of stock.");
      return;
    }
    setStock(current => ({ ...current, [item.id]: current[item.id] - 1 }));
    setCart(current => ({ ...current, [item.id]: (current[item.id] || 0) + 1 }));
    showToast(`${item.name} added to your bag!`);
  };

  const decreaseQuantity = item => {
    if (!(cart[item.id] > 0)) return;
    setCart(current => {
      const updated = { ...current };
      if (updated[item.id] <= 1) delete updated[item.id];
      else updated[item.id] -= 1;
      return updated;
    });
    setStock(current => ({ ...current, [item.id]: current[item.id] + 1 }));
  };

  const removeFromBag = item => {
    const quantity = cart[item.id] || 0;
    if (quantity <= 0) return;
    setStock(current => ({ ...current, [item.id]: current[item.id] + quantity }));
    setCart(current => {
      const updated = { ...current };
      delete updated[item.id];
      return updated;
    });
    showToast(`${item.name} removed from your bag.`);
  };

  const exploreMenu = () => document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className={darkMode ? "app dark-theme" : "app"}>
      <Header cartCount={cartCount} darkMode={darkMode} onToggleTheme={() => setDarkMode(value => !value)} />
      <main id="main">
        <Hero onExplore={exploreMenu} />
        <div className="welcome-strip"><span>✳ FRESHLY BREWED</span><span>✳ MADE WITH LOVE</span><span>✳ ALWAYS COZY</span><span>✳ FRESHLY BREWED</span></div>
        <MenuSection items={filteredItems} categories={categories} activeCategory={activeCategory}
          onCategoryChange={setActiveCategory} search={search} onSearchChange={setSearch}
          onAdd={addToBag} stock={stock} />
        <section className="bag-summary" id="bag" aria-live="polite">
          <div className="bag-heading">
            <span>🛍 Your bag</span>
            <b>{cartCount} {cartCount === 1 ? "item" : "items"} selected</b>
          </div>
          {cartCount === 0 ? (
            <p className="empty-bag">Your bag is empty. Add something from our menu!</p>
          ) : (
            <div className="bag-items">
              {menuItems.filter(item => (cart[item.id] || 0) > 0).map(item => (
                <div className="bag-item" key={item.id}>
                  <img src={item.image} alt={item.name} />
                  <div className="bag-item-info">
                    <h3>{item.name}</h3>
                    <p>₱{item.price} each</p>
                    <p>Subtotal: ₱{item.price * cart[item.id]}</p>
                    <p>Available stock: {stock[item.id]}</p>
                  </div>
                  <div className="bag-item-actions">
                    <div className="quantity-control">
                      <button type="button" onClick={() => decreaseQuantity(item)} aria-label={`Decrease ${item.name} quantity`}>−</button>
                      <span>{cart[item.id]}</span>
                      <button type="button" onClick={() => addToBag(item)} disabled={stock[item.id] <= 0} aria-label={`Increase ${item.name} quantity`}>+</button>
                    </div>
                    <button type="button" className="remove-item" onClick={() => removeFromBag(item)}>Remove</button>
                  </div>
                </div>
              ))}
            </div>
          )}
          <div className="bag-total">
            <span>Total</span>
            <strong>₱{menuItems.reduce((total, item) => total + item.price * (cart[item.id] || 0), 0).toLocaleString("en-PH")}</strong>
          </div>
          <small>Demo bag only — no checkout or payment is connected.</small>
        </section>
        <StorySection />
        <VisitSection />
        <section className="contact-section section" id="contact">
          <div><p className="eyebrow">LET'S KEEP IN TOUCH</p><h2>Have a little<br /><em>something to say?</em></h2><p>Questions, kind words, or café suggestions? Leave us a note.</p></div>
          <ContactForm />
        </section>
      </main>
      <Footer />
      {toast && <div className="toast" role="status">{toast}</div>}
      <span className="sr-only">{cafeName} currently offers {menuCount} menu choices.</span>
    </div>
  );
}
