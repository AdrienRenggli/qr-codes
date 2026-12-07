// Point d’entrée : enregistre les gestionnaires après parsing du DOM.
import "./navigation-content.js";
import "./error-correction.js";
import "./design.js";
import "./logo.js";
import "./settings.js";
import "./actions.js";

// Synchronise les contrôles de design et affiche le QR initial.
import { syncDesignInputs } from "./design.js";
import { renderQR } from "./render.js";
window.addEventListener("DOMContentLoaded", () => {
  syncDesignInputs();
  renderQR();
});
