import React from "react";

export default function Header({ cartCount, darkMode, onToggleTheme }) {
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Cozy Kafe home">
        <span className="brand-icon">☕</span>
        <span>cozy <b>kafe</b><small>coffee & comfort</small></span>
      </a>
      <nav className="main-nav" aria-label="Main navigation">
        <a href="#home">Home</a>
        <a href="#menu">Our menu</a>
        <a href="#story">Our story</a>
        <a href="#visit">Visit us</a>
      </nav>
      <div className="header-actions">
        <button className="icon-button theme-button" onClick={onToggleTheme} aria-label="Toggle color theme">
          {darkMode ? "☀️" : "☾"}
        </button>
        <a
  className="cart-pill"
  href="#bag"
  aria-label={`Go to your bag, ${cartCount} items selected`}
>
  <span>Bag</span>
  <b>{cartCount}</b>
</a>
      </div>
    </header>
  );
}
