
const grid = document.getElementById("project-grid");

projects.forEach((p) => {
  const card = document.createElement("a");
  card.className = "card";
  card.href = p.pdf;
  card.target = "_blank";
  card.rel = "noopener noreferrer";

  const visual = document.createElement("div");
  visual.className = "card-visual";

  if (p.image) {
    const img = document.createElement("img");
    img.className = "thumb";
    img.src = p.image;
    img.alt = p.name;
    img.loading = "lazy";
    visual.appendChild(img);
  } else {
    visual.classList.add("emoji-visual");
    visual.textContent = p.emoji || "🤖";
  }

  const title = document.createElement("h2");
  title.textContent = p.name;

  const description = document.createElement("p");
  description.textContent = p.description || "";

  const button = document.createElement("span");
  button.className = "btn";
  button.textContent = "Open Tutorial →";

  card.append(visual, title, description, button);
  grid.appendChild(card);
});
