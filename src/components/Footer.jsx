import React from "react";

export default function Footer() {
  return (
    <footer className="footer">
      <a className="footer-brand" href="#home">cozy kafe<span> ☕</span></a>
      <p>Slow down. Sip something lovely.</p>
      <div className="footer-links">
        <a href="#menu">Menu</a>
        <a href="#visit">Opening hours</a>
        <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram ↗</a>
      </div>
      <small>© {new Date().getFullYear()} Cozy Kafe. A fictional café project.</small>
    </footer>
  );
}
