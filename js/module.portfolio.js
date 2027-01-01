const jkPortfolio = {
  root: "https://api.github.com",
  includedRepositoryNames: [
    "photocollage",
    "family-games",
    "tip-calc",
    "fontviewer",
    "presentations",
    "JK.Common",
    "scripts"
  ],
  displayNames: {
    photocollage: "Photo Collage Screensaver",
    "family-games": "Family Games",
    "tip-calc": "Tip Calculator",
    fontviewer: "Font Viewer"
  },
  init: async function() {
    const app = document.querySelector("#github-repos");
    if (!app) return;
    app.setAttribute("aria-busy", "true");

    try {
      const response = await fetch(`${this.root}/users/jeremyknight-me/repos`);
      if (!response.ok) throw new Error("Could not load repositories");
      const repos = await response.json();
      const projects = repos.filter(repo => !repo.archived && this.includedRepositoryNames.includes(repo.name));

      app.innerHTML = projects.length
        ? `<div class="row row-cols-1 row-cols-md-2 g-4">${projects.map(repo => this.getCardHtml(repo)).join("")}</div>`
        : '<p>No projects are available right now. <a href="https://github.com/jeremyknight-me">Browse my projects on GitHub.</a></p>';
    } catch {
      app.innerHTML = '<p role="status">Projects could not be loaded. <a href="https://github.com/jeremyknight-me">Browse my projects on GitHub.</a></p>';
    } finally {
      app.setAttribute("aria-busy", "false");
    }
  },
  getCardHtml: function(repo) {
    const title = this.escapeHtml(this.displayNames[repo.name] || repo.name);
    const description = repo.description
      ? `<p class="card-text text-body-secondary text-break mb-3">${this.escapeHtml(repo.description)}</p>`
      : "";
    const topics = repo.topics?.length
      ? `<div class="d-flex flex-wrap gap-2 mb-4">${this.getTopicHtml(repo.topics)}</div>`
      : "";
    const updated = this.getUpdatedTimeElapsed(repo.pushed_at);
    const updatedHtml = updated
      ? `<span><i class="bi bi-calendar3 me-1" aria-hidden="true"></i>Updated <time datetime="${this.escapeHtml(repo.pushed_at)}">${updated}</time></span>`
      : "";

    return `
      <div class="col">
        <article class="card h-100">
          <div class="card-body d-flex flex-column p-4">
            <h3 class="card-title text-break mb-3">${title}</h3>
            ${description}
            ${topics}
            <div class="mt-auto pt-3">
              <div class="d-flex flex-wrap gap-3 text-body-secondary small mb-3">
                <span><i class="bi bi-star me-1" aria-hidden="true"></i>${Number(repo.stargazers_count) || 0} stars</span>
                ${updatedHtml}
              </div>
              <a class="d-inline-flex align-items-center gap-2 small fw-bold link-underline-opacity-0 link-underline-opacity-100-hover" href="${this.escapeHtml(repo.html_url)}" target="_blank" rel="noopener noreferrer" aria-label="View ${title} on GitHub">
                <i class="bi bi-github" aria-hidden="true"></i>View on GitHub<i class="bi bi-arrow-up-right" aria-hidden="true"></i>
              </a>
            </div>
          </div>
        </article>
      </div>`;
  },
  getTopicHtml: function(topics) {
    return topics.map(topic => `<span class="badge text-wrap text-start text-break">${this.escapeHtml(topic)}</span>`).join("");
  },
  getUpdatedTimeElapsed: function(updated) {
    const timestamp = Date.parse(updated);
    if (!Number.isFinite(timestamp)) return "";
    const diff = Math.max(0, Date.now() - timestamp);
    if (diff < 86400000) return "today";
    return `${humanizeDuration(diff, { largest: 2, units: ["y", "mo", "d"], round: true })} ago`;
  },
  escapeHtml: function(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[character]);
  }
};

export { jkPortfolio as default };
