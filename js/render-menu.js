/**
 * Rendert Speisekarte, Getränkekarte, Mittagsmenü und Erlebnisse
 * aus den Datenquellen in js/menu-data.js. Preise/Texte ausschließlich
 * dort anpassen – die HTML-Seiten müssen dafür nicht verändert werden.
 */

const TAG_LABELS = {
  vegan: { label: "Vegan", class: "tag-vegan" },
  vegetarian: { label: "Vegetarisch", class: "tag-vegetarian" },
  gf: { label: "Glutenfrei", class: "tag-gf" },
  fish: { label: "Fisch", class: "tag-fish" },
  meat: { label: "Fleisch", class: "tag-meat" }
};

function renderTags(tags = []) {
  return tags
    .map((t) => TAG_LABELS[t])
    .filter(Boolean)
    .map((t) => `<span class="tag ${t.class}">${t.label}</span>`)
    .join("");
}

function renderMenuItem(item) {
  return `
    <li class="menu-item">
      <div class="menu-item-main">
        <div class="menu-item-name">${item.name} ${renderTags(item.tags)}</div>
        ${item.desc ? `<div class="menu-item-desc">${item.desc}</div>` : ""}
      </div>
      <div class="menu-item-price">${item.price} €</div>
    </li>`;
}

function renderCategorySection(category) {
  const items = category.items.map(renderMenuItem).join("");
  return `
    <div class="menu-panel" id="panel-${category.id}" role="tabpanel" aria-labelledby="tab-${category.id}">
      <h2 class="menu-panel-title">${category.title}</h2>
      ${category.description ? `<p class="menu-panel-desc">${category.description}</p>` : ""}
      <ul class="menu-list">${items}</ul>
    </div>`;
}

function renderTabs(categories, containerSelector, panelsSelector) {
  const tabContainer = document.querySelector(containerSelector);
  const panelContainer = document.querySelector(panelsSelector);
  if (!tabContainer || !panelContainer) return;

  tabContainer.innerHTML = categories
    .map(
      (cat, i) => `
      <button class="menu-tab" role="tab" id="tab-${cat.id}" aria-controls="panel-${cat.id}"
        aria-selected="${i === 0}" data-target="${cat.id}">
        ${cat.title}
      </button>`
    )
    .join("");

  panelContainer.innerHTML = categories.map(renderCategorySection).join("");

  const firstPanel = panelContainer.querySelector(".menu-panel");
  if (firstPanel) firstPanel.classList.add("is-active");

  tabContainer.querySelectorAll(".menu-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      tabContainer.querySelectorAll(".menu-tab").forEach((t) => t.setAttribute("aria-selected", "false"));
      panelContainer.querySelectorAll(".menu-panel").forEach((p) => p.classList.remove("is-active"));

      tab.setAttribute("aria-selected", "true");
      document.getElementById(`panel-${tab.dataset.target}`).classList.add("is-active");
    });
  });
}

function renderWeekPlan(days, containerSelector) {
  const container = document.querySelector(containerSelector);
  if (!container) return;

  container.innerHTML = days
    .map(
      (d) => `
      <div class="week-day">
        <h3>${d.day}</h3>
        <div class="dish-name">${d.name} ${renderTags(d.tags)}</div>
        <div class="dish-desc">${d.desc}</div>
        <div class="price">${d.price} €</div>
      </div>`
    )
    .join("");
}

function renderExperiences(list, containerSelector) {
  const container = document.querySelector(containerSelector);
  if (!container) return;

  container.innerHTML = list
    .map(
      (e) => `
      <div class="card">
        <div class="card-icon">${iconStar()}</div>
        <h3>${e.name}</h3>
        <p>${e.desc}</p>
        <p class="menu-item-price">${e.price}</p>
        ${e.cta ? `<a href="reservierung.html" class="btn btn-primary btn-sm">Jetzt reservieren</a>` : ""}
      </div>`
    )
    .join("");
}

function iconStar() {
  return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.7 7-6.3-3.9L5.7 21l1.7-7L2 9.2l7.1-.6L12 2z"/></svg>`;
}

document.addEventListener("DOMContentLoaded", () => {
  if (document.querySelector("#food-menu-tabs")) {
    renderTabs(FOOD_MENU, "#food-menu-tabs", "#food-menu-panels");
  }
  if (document.querySelector("#drinks-menu-tabs")) {
    renderTabs(DRINKS_MENU, "#drinks-menu-tabs", "#drinks-menu-panels");
  }
  if (document.querySelector("#lunch-week-plan")) {
    renderWeekPlan(LUNCH_MENU, "#lunch-week-plan");
  }
  if (document.querySelector("#experiences-grid")) {
    renderExperiences(EXPERIENCES, "#experiences-grid");
  }
});
