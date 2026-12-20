import badgeData from "./badges.json";
import "./styles.css";
import {
  type BadgeCategory,
  type BadgeStyle,
  badgeToCssToken,
  filterBadges,
  summarizeRegistry,
  validateBadges
} from "./registry";

const badges = badgeData as BadgeStyle[];
const appRoot = document.querySelector<HTMLDivElement>("#app");
const categories: Array<BadgeCategory | "all"> = ["all", "marketing", "compliance", "feature", "system"];

if (!appRoot) {
  throw new Error("App root not found");
}

const app = appRoot;
let activeCategory: BadgeCategory | "all" = "all";
let searchQuery = "";

function render(): void {
  const errors = validateBadges(badges);
  const summary = summarizeRegistry(badges);
  const visibleBadges = filterBadges(badges, searchQuery, activeCategory);

  app.innerHTML = `
    <section class="shell">
      <header class="masthead">
        <div>
          <p class="eyebrow">Design system operations</p>
          <h1>Badge Style Registry</h1>
          <p class="lede">Approved badge treatments with usage rules, accessibility-ready color tokens, and searchable guidance.</p>
        </div>
        <div class="summary" aria-label="Registry summary">
          <span><strong>${summary.total}</strong> styles</span>
          <span><strong>${summary.approved}</strong> approved</span>
          <span><strong>${summary.deprecated}</strong> deprecated</span>
        </div>
      </header>

      <section class="toolbar" aria-label="Registry filters">
        <label class="search">
          <span>Search</span>
          <input id="search" type="search" value="${escapeHtml(searchQuery)}" placeholder="Find by label, id, tone, or usage" />
        </label>
        <div class="tabs" role="tablist" aria-label="Badge categories">
          ${categories
            .map(
              (category) => `
                <button class="tab ${activeCategory === category ? "active" : ""}" data-category="${category}" type="button">
                  ${category === "all" ? "All" : titleCase(category)}
                </button>
              `
            )
            .join("")}
        </div>
      </section>

      ${errors.length > 0 ? renderErrors(errors) : ""}

      <section class="grid" aria-label="Badge styles">
        ${visibleBadges.map(renderBadgeCard).join("")}
      </section>

      <section class="tokens" aria-label="CSS token export">
        <h2>Token Export</h2>
        <pre>${escapeHtml(visibleBadges.map(badgeToCssToken).join("\n\n"))}</pre>
      </section>
    </section>
  `;

  app.querySelector<HTMLInputElement>("#search")?.addEventListener("input", (event) => {
    searchQuery = (event.currentTarget as HTMLInputElement).value;
    render();
  });

  app.querySelectorAll<HTMLButtonElement>("[data-category]").forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category as BadgeCategory | "all";
      render();
    });
  });
}

function renderErrors(errors: string[]): string {
  return `
    <section class="errors" aria-label="Registry validation errors">
      <h2>Registry Issues</h2>
      <ul>${errors.map((error) => `<li>${escapeHtml(error)}</li>`).join("")}</ul>
    </section>
  `;
}

function renderBadgeCard(badge: BadgeStyle): string {
  return `
    <article class="badge-card">
      <div class="badge-preview" style="--fg:${badge.foreground};--bg:${badge.background};--bd:${badge.border}">
        <span>${escapeHtml(badge.label)}</span>
      </div>
      <div class="badge-meta">
        <p class="category">${titleCase(badge.category)} / ${titleCase(badge.status)}</p>
        <h2>${escapeHtml(badge.label)}</h2>
        <p>${escapeHtml(badge.usage)}</p>
      </div>
      <div class="guidelines">
        <div>
          <h3>Do</h3>
          <ul>${badge.do.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Do Not</h3>
          <ul>${badge.dont.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </div>
      </div>
    </article>
  `;
}

function titleCase(value: string): string {
  return value
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function escapeHtml(value: string): string {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

render();
