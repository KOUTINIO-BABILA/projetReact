import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";

/**
 * Point d'entrée de l'application.
 * StrictMode active les vérifications supplémentaires en développement
 * (double invocation des effets, détection des API dépréciées, etc.)
 */
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
