import React from "react";
import MenuCard from "./MenuCard.jsx";

export default function MenuSection({ items, categories, activeCategory, onCategoryChange, search, onSearchChange, onAdd, stock }) {
  return (
    <section className="section menu-section" id="menu">
      <div className="section-heading">
        <p className="eyebrow">A LITTLE SOMETHING FOR EVERY MOOD</p>
        <h2>Made to make<br /><em>your day.</em></h2>
        <p className="section-intro">From your first sip to your afternoon pick-me-up, find a new favorite.</p>
      </div>
      <div className="menu-tools">
        <div className="category-tabs" aria-label="Filter menu by category">
          {categories.map(category => (
            <button key={category} className={activeCategory === category ? "category-tab active" : "category-tab"}
              onClick={() => onCategoryChange(category)}>{category}</button>
          ))}
        </div>
        <label className="search-box">
          <span aria-hidden="true">⌕</span>
          <input value={search} onChange={e => onSearchChange(e.target.value)} placeholder="Find your favorite..." aria-label="Search menu" />
        </label>
      </div>
      {items.length > 0 ? (
        <div className="menu-grid">
          {items.map(item => <MenuCard key={item.id} item={item} onAdd={onAdd} stock={stock[item.id] ?? 0} />)}
        </div>
      ) : (
        <p className="empty-state">No menu items found. Try another search or category.</p>
      )}
    </section>
  );
}
