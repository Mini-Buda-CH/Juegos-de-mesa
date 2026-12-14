import { profile, social, sections } from "./data/links.js";
import { renderProfile } from "./features/profile/profile.js";
import { renderSocial } from "./features/social/social.js";
import { renderSections } from "./features/sections/sections.js";

const header = document.querySelector("#profile");
const main = document.querySelector("#sections");

// Errores
try {
  renderProfile(header, profile);
  renderSocial(header, social);
  renderSections(main, sections);
} catch (error) {
  main.classList.add("sections--error");
  main.textContent = "No se pudieron cargar los enlaces. Recarga la página.";
  console.error(error);
}
