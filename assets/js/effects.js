// Mise en forme des chiffres clés selon la langue (« 85 % » en français,
// « 85% » en anglais, « 7 043 » / « 7,043 »). Aucun effet décoratif :
// le site garde une seule animation d'arrivée, en CSS, sur l'accueil.

(() => {
  const fmtNumber = (el, n) => {
    const dec = +(el.dataset.decimals || 0);
    const lang = document.documentElement.lang === "en" ? "en-US" : "fr-FR";
    const txt = n.toLocaleString(lang, { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: !!el.dataset.grouping || n >= 10000 });
    const suf = el.dataset.suffix || "";
    el.textContent = txt + (suf.trim() === "%" ? (lang === "en-US" ? "%" : " %") : suf);
  };

  function setupCounters(root = document) {
    root.querySelectorAll("[data-count]").forEach((el) => {
      el.dataset.countDone = "1";
      fmtNumber(el, +el.dataset.count);
    });
  }

  document.addEventListener("languagechange", () => {
    document.querySelectorAll("[data-count-done]").forEach((el) => fmtNumber(el, +el.dataset.count));
  });

  // Conservé pour les pages qui l'appellent après avoir ajouté du contenu
  window.portfolioFX = { refresh: setupCounters };
  setupCounters();
})();
