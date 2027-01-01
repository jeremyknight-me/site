(() => {
  const storageKey = "jk-theme";
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  let preference = null;
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === "light" || saved === "dark") preference = saved;
  } catch { /* The theme also works when storage is unavailable. */ }

  function apply() {
    const theme = preference || (system.matches ? "dark" : "light");
    document.documentElement.dataset.bsTheme = theme;
    const toggle = document.getElementById("theme-toggle");
    if (!toggle) return;
    const next = theme === "dark" ? "light" : "dark";
    toggle.setAttribute("aria-label", `Switch to ${next} mode`);
    toggle.title = `Switch to ${next} mode`;
    document.getElementById("theme-label").textContent = `${next === "dark" ? "Dark" : "Light"} mode`;
    document.getElementById("theme-icon").className = `bi bi-${next === "dark" ? "moon" : "sun"}-fill`;
    toggle.hidden = false;
  }

  apply();
  system.addEventListener("change", apply);
  document.addEventListener("DOMContentLoaded", () => {
    apply();
    document.getElementById("theme-toggle")?.addEventListener("click", () => {
      preference = document.documentElement.dataset.bsTheme === "dark" ? "light" : "dark";
      try { localStorage.setItem(storageKey, preference); } catch { /* Keep the in-memory choice. */ }
      apply();
    });
  });
})();
