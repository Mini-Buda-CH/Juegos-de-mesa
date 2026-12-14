// Muestra avatar, nombre y descripción
export function renderProfile(container, profile) {
  const avatar = document.createElement("img");
  avatar.className = "profile__avatar";
  avatar.src = profile.avatar;
  avatar.alt = `Logo de ${profile.name}`;
  avatar.width = 150;
  avatar.height = 150;

  const name = document.createElement("h1");
  name.className = "profile__name";
  name.textContent = profile.name;

  const bio = document.createElement("p");
  bio.className = "profile__bio";
  bio.textContent = profile.bio;

  container.append(avatar, name, bio);
}
