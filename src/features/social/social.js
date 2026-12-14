import { icons } from "./icons.js";

// Muestra la fila de redes
export function renderSocial(container, social) {
  const list = document.createElement("ul");
  list.className = "social";

  for (const net of social) {
    const item = document.createElement("li");
    const link = document.createElement("a");

    link.className = "social__link";
    link.href = net.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", net.label);
    link.innerHTML = icons[net.id] ?? "";

    item.append(link);
    list.append(item);
  }

  container.append(list);
}
