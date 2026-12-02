import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";

// Small intentional inline-style example for the project guideline.
// Reusable design rules are kept in the external stylesheet.
createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <div style={{ minHeight: "100vh" }}>
      <App />
    </div>
  </React.StrictMode>
);
