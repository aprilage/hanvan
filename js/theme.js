/* ============================================================
   Light / dark mode, shared by every page.
   Loaded in <head> so a saved choice applies before the page
   paints. Colors for each mode live at the top of css/main.css.
   ============================================================ */
(() => {
  const THEME_KEY = "han_theme";
  const root = document.documentElement;

  let saved = null;
  try { saved = localStorage.getItem(THEME_KEY); } catch (_) { /* may be unavailable */ }
  root.dataset.theme = saved === "dark" ? "dark" : "light";

  document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("themeToggle");
    if (!btn) return;

    // The button names the mode you're in now.
    const updateLabel = () => {
      const current = root.dataset.theme;
      const next = current === "dark" ? "light" : "dark";
      btn.textContent = current;
      btn.setAttribute("aria-label", `${current} mode, switch to ${next} mode`);
    };

    btn.addEventListener("click", () => {
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
      try { localStorage.setItem(THEME_KEY, root.dataset.theme); } catch (_) {}
      updateLabel();
    });
    updateLabel();
  });
})();
