
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("project-grid");
  const count = document.getElementById("project-count");

  if (!grid || typeof projects === "undefined") {
    if (grid) {
      grid.textContent = "Projects could not be loaded. Please refresh.";
    }
    return;
  }

  grid.innerHTML = "";

  count.textContent =
    `${projects.length} ${projects.length === 1 ? "PROJECT" : "PROJECTS"}`;

  if (projects.length === 0) {
    grid.textContent = "New projects coming soon!";
    return;
  }

  projects.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const imageBox = document.createElement("div");
    imageBox.className = "project-image";

    const image = document.createElement("img");
    image.src = project.image || "";
    image.alt = project.name;
    image.loading = "lazy";

    const fallback = document.createElement("div");
    fallback.className = "image-fallback";
    fallback.textContent = project.emoji || "🤖";

    imageBox.appendChild(fallback);

    if (project.image) {
      image.onload = () => {
        fallback.style.display = "none";
      };

      image.onerror = () => {
        image.style.display = "none";
        fallback.style.display = "grid";
      };

      imageBox.appendChild(image);
    }

    const content = document.createElement("div");
    content.className = "project-content";

    const category = document.createElement("span");
    category.className = "category";
    category.textContent = project.category || "BUILD & EXPLORE";

    const title = document.createElement("h3");
    title.textContent = project.name;

    const description = document.createElement("p");
    description.textContent = project.description || "";

    const difficulty = document.createElement("span");
    difficulty.className = "difficulty";
    difficulty.textContent = "✦ " + (project.difficulty || "Beginner");

    const link = document.createElement("a");
    link.className = "tutorial-button";
    link.href = project.pdf;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Open Tutorial →";

    content.append(category, title, description, difficulty, link);
    card.append(imageBox, content);

    grid.appendChild(card);
  });
});
