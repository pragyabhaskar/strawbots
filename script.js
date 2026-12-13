
const grid = document.getElementById("project-grid");

projects.forEach((p) => {
  const card = document.createElement("a");
  card.className = "card";
  card.href = p.pdf;
  card.target = "_blank";
  card.rel = "noopener";

  const visual = p.image
    ? `<img class="thumb" src="${p.image}" alt="${p.name}">`
    : `<div class="emoji">${p.emoji || "🔧"}</div>`;

  card.innerHTML = `
    ${visual}
    <h2>${p.name}</h2>
    <p>${p.description || ""}</p>
    <span class="btn">Open Tutorial</span>
  `;

  grid.appendChild(card);
});
