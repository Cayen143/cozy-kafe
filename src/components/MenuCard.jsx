import React from "react";

export default function MenuCard({ item, onAdd, stock }) {
  return (
    <article className="menu-card">
      <div className="menu-image-wrap">
        <img src={item.image} alt={`${item.name} served at Cozy Kafe`} loading="lazy" />
        <span className="item-tag">{item.tag}</span>
      </div>
      <div className="menu-card-body">
        <div className="menu-card-heading">
          <h3>{item.name}</h3>
          <strong>₱{item.price}</strong>
        </div>
        <p>{item.description}</p>
        <p className="stock-label">Stock: <strong>{stock}</strong></p>
        <button className="add-button" onClick={() => onAdd(item)} disabled={stock <= 0}>
          {stock <= 0 ? "Out of stock" : "Add to bag"} <span>{stock <= 0 ? "×" : "＋"}</span>
        </button>
      </div>
    </article>
  );
}
