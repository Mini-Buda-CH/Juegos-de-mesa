// Muestra cada sección con su título y botones
export function renderSections(container, sections) {
  for (const section of sections) {
    const block = document.createElement("section");
    block.className = "group";

    const icon = document.createElement("img");
    icon.className = "group__icon";
    icon.src = section.thumb;
    icon.alt = "";
    icon.width = 28;
    icon.height = 28;

    const title = document.createElement("h2");
    title.className = "group__title";
    title.append(icon, section.title);

    const list = document.createElement("ul");
    list.className = "group__list";

    for (const item of section.items) {
      list.append(createButton(item, section.thumb));
    }

    block.append(title, list);
    container.append(block);
  }
}

// Crea un botón con miniatura
function createButton(item, thumb) {
  const li = document.createElement("li");
  const link = document.createElement("a");
  const img = document.createElement("img");
  const label = document.createElement("span");

  link.className = "card";
  link.href = item.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";

  img.className = "card__thumb";
  img.src = item.thumb ?? thumb;
  img.alt = "";
  img.width = 48;
  img.height = 48;
  img.loading = "lazy";

  label.className = "card__label";
  label.textContent = item.label;

  link.append(img, label);
  li.append(link);

  return li;
}
