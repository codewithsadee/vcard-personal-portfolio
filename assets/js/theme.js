// Thème sombre / clair. Chargé dans le <head> pour appliquer le thème
// avant le premier affichage (pas de flash). Sombre par défaut.
(() => {
  const KEY = "portfolio_theme";
  const root = document.documentElement;
  const META = { dark: "#0D1321", light: "#F5F7FB" };

  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) { /* stockage indisponible */ }
  const apply = (theme) => {
    root.dataset.theme = theme;
    const m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", META[theme]);
  };
  apply(saved === "light" ? "light" : "dark");

  const LABELS = {
    fr: { light: "Passer en mode clair", dark: "Passer en mode sombre" },
    en: { light: "Switch to light mode", dark: "Switch to dark mode" }
  };
  const lang = () => (root.lang === "en" ? "en" : "fr");
  const current = () => (root.dataset.theme === "light" ? "light" : "dark");

  function label() {
    const next = current() === "light" ? "dark" : "light";
    document.querySelectorAll("[data-theme-toggle]").forEach((b) => {
      b.setAttribute("aria-label", LABELS[lang()][next]);
      b.setAttribute("title", LABELS[lang()][next]);
    });
  }

  // Bascule, avec un cercle qui s'étend depuis le point d'origine (x, y)
  function toggle(x, y) {
    const next = current() === "light" ? "dark" : "light";
    const save = () => { apply(next); try { localStorage.setItem(KEY, next); } catch (e) { /* ignore */ } label(); };
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduce) return save();

    x = x ?? innerWidth - 40; y = y ?? 30;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.style.setProperty("--tx", `${x}px`);
    root.style.setProperty("--ty", `${y}px`);
    root.style.setProperty("--tr", `${r}px`);
    root.classList.add("theme-switching");
    const vt = document.startViewTransition(save);
    vt.finished.finally(() => root.classList.remove("theme-switching"));
  }

  window.portfolioTheme = { toggle, current };

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-theme-toggle]").forEach((b) => {
      b.addEventListener("click", (e) => {
        const r = b.getBoundingClientRect();
        toggle(e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height / 2);
      });
    });
    label();
  });
  document.addEventListener("languagechange", label);
})();
