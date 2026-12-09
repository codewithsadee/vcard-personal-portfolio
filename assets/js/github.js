// Section « Sur GitHub » : données publiques lues en direct depuis l'API GitHub.
// Mise en cache 1 heure dans le navigateur. En cas d'échec, la section garde
// seulement le lien vers le profil.
(() => {
  const USER = "shanny-lala";
  const CACHE_KEY = "gh_cache_v1";
  const TTL = 60 * 60 * 1000;
  const root = document.querySelector("[data-github]");
  if (!root) return;

  // Une seule teinte, l'or du site, en nuances de la plus claire à la plus profonde
  const COLORS = ["#F4B942", "#FFDFA0", "#C98A1E", "#E9CB8A", "#8C6320", "#B8A27A", "#5E4A2A"];
  const text = {
    fr: { repos: "dépôts publics", last: "dernière activité", langsN: "langages", langs: "Langages", recent: "Derniers dépôts", updated: "mis à jour", other: "Autres", open: "Ouvrir sur GitHub" },
    en: { repos: "public repositories", last: "last activity", langsN: "languages", langs: "Languages", recent: "Latest repositories", updated: "updated", other: "Other", open: "Open on GitHub" }
  };
  const lang = () => (document.documentElement.lang === "en" ? "en" : "fr");

  function ago(iso) {
    const rtf = new Intl.RelativeTimeFormat(lang(), { numeric: "auto" });
    const s = (new Date(iso) - Date.now()) / 1000;
    const units = [["year", 31536000], ["month", 2592000], ["week", 604800], ["day", 86400], ["hour", 3600], ["minute", 60]];
    for (const [u, sec] of units) if (Math.abs(s) >= sec) return rtf.format(Math.round(s / sec), u);
    return rtf.format(0, "minute");
  }

  const esc = (s) => String(s || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  async function load() {
    try {
      const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || "null");
      if (cached && Date.now() - cached.t < TTL) return cached.d;
    } catch (e) { /* cache indisponible */ }
    const [user, repos] = await Promise.all([
      fetch(`https://api.github.com/users/${USER}`).then((r) => { if (!r.ok) throw r.status; return r.json(); }),
      fetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=pushed`).then((r) => { if (!r.ok) throw r.status; return r.json(); })
    ]);
    const d = {
      count: user.public_repos,
      lastPush: repos.reduce((m, r) => (r.pushed_at > m ? r.pushed_at : m), ""),
      repos: repos.map((r) => ({ name: r.name, url: r.html_url, desc: r.description, lang: r.language, pushed: r.pushed_at, fork: r.fork }))
    };
    try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), d })); } catch (e) { /* ignore */ }
    return d;
  }

  let data = null;

  function render() {
    if (!data) return;
    const t = text[lang()];
    const own = data.repos.filter((r) => !r.fork && r.name !== USER);

    // Répartition des langages (nombre de dépôts par langage principal)
    const counts = {};
    own.forEach((r) => { if (r.lang) counts[r.lang] = (counts[r.lang] || 0) + 1; });
    let langs = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    if (langs.length > 6) {
      const rest = langs.slice(5).reduce((s, [, n]) => s + n, 0);
      langs = [...langs.slice(0, 5), [t.other, rest]];
    }
    const total = langs.reduce((s, [, n]) => s + n, 0) || 1;
    const colorOf = (i) => COLORS[i % COLORS.length];

    const bar = langs.map(([l, n], i) => `<span style="flex:${n};background:${colorOf(i)}" title="${esc(l)}"></span>`).join("");
    const pct = (n) => Math.round((n / total) * 100);
    const legend = langs.map(([l, n], i) =>
      `<li><span class="gh-dot" style="background:${colorOf(i)}"></span><span class="gh-lang-name">${esc(l)}</span><span class="gh-pct">${pct(n)}<small>&nbsp;%</small></span></li>`).join("");

    const langColor = Object.fromEntries(langs.map(([l], i) => [l, colorOf(i)]));
    const arrow = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M8 7h9v9"/></svg>';
    const recent = own.slice(0, 4).map((r) => `
      <li>
        <a class="gh-repo" href="${esc(r.url)}" target="_blank" rel="noopener" aria-label="${esc(r.name)}, ${t.open}">
          <span class="gh-repo-text">
            <span class="gh-repo-name">${esc(r.name)}</span>
            ${r.desc ? `<span class="gh-repo-desc">${esc(r.desc)}</span>` : ""}
            <span class="gh-repo-meta">
              ${r.lang ? `<span><span class="gh-dot" style="background:${langColor[r.lang] || COLORS[6]}"></span>${esc(r.lang)}</span>` : ""}
              <span>${t.updated} ${ago(r.pushed)}</span>
            </span>
          </span>
          <span class="gh-arrow">${arrow}</span>
        </a>
      </li>`).join("");

    root.querySelector("[data-gh-stats]").innerHTML = `
      <div><strong data-count="${data.count}">${data.count}</strong><span>${t.repos}</span></div>
      <div><strong data-count="${Object.keys(counts).length}">${Object.keys(counts).length}</strong><span>${t.langsN}</span></div>
      <div><strong class="gh-ago">${ago(data.lastPush)}</strong><span>${t.last}</span></div>`;
    root.querySelector("[data-gh-langs]").innerHTML = `
      <h3 class="gh-title">${t.langs}</h3>
      <div class="gh-bar" role="img" aria-label="${langs.map(([l, n]) => `${l} ${Math.round((n / total) * 100)} %`).join(", ")}">${bar}</div>
      <ul class="gh-legend">${legend}</ul>`;
    root.querySelector("[data-gh-recent]").innerHTML = `<h3 class="gh-title">${t.recent}</h3><ul class="gh-repos">${recent}</ul>`;
    root.classList.add("is-loaded");
    if (window.portfolioFX) window.portfolioFX.refresh(root);
  }

  // Chargement seulement quand la section approche de l'écran
  const start = () => load().then((d) => { data = d; render(); }).catch(() => root.classList.add("is-failed"));
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { io.disconnect(); start(); }
    }, { rootMargin: "400px 0px" });
    io.observe(root);
  } else start();

  document.addEventListener("languagechange", render);
})();
