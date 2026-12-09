// Palette de commandes (Ctrl + K / ⌘ + K) : aller à une section ou à un projet,
// copier l'email, télécharger le CV, changer de langue…
// Préparée quand le navigateur est libre : elle ne s'ouvre qu'à la demande
const initPalette = (() => {
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  const onHome = document.getElementById("projets") !== null;
  const home = (hash) => (onHome ? hash : `index.html${hash}`);
  const lang = () => (document.documentElement.lang === "en" ? "en" : "fr");

  const T = {
    fr: {
      placeholder: "Rechercher une page, un projet, une action…",
      empty: "Aucun résultat. Essayez « projet », « CV » ou « contact ».",
      nav: "Navigation", projects: "Projets", actions: "Actions", links: "Liens",
      home: "Accueil", projectsSec: "Projets phares", experience: "Parcours et formation", skills: "Compétences",
      github: "Activité GitHub", contact: "Contact",
      cvFr: "Télécharger mon CV en français", cvEn: "Télécharger mon CV en anglais", copy: "Copier mon adresse email", mail: "Écrire un email",
      call: "Appeler", book15: "Réserver un appel de 15 min", book30: "Réserver un entretien de 30 min", book45: "Réserver un échange technique de 45 min", book60: "Réserver un entretien d'une heure", toLight: "Passer en mode clair", toDark: "Passer en mode sombre", lang: "Switch to English", demo: "Essayer la démo BG Remover",
      copied: "Adresse email copiée", copyFail: "Copie impossible, l'email est contact@devwithshanny.com",
      hintNav: "naviguer", hintOpen: "ouvrir", hintClose: "fermer", label: "Palette de commandes", open: "Ouvrir la palette de commandes",
      suggest: "Suggestions", search: "Rechercher", results: (n) => `${n} résultat${n > 1 ? "s" : ""}`
    },
    en: {
      placeholder: "Search a page, a project, an action…",
      empty: "No results. Try “project”, “resume” or “contact”.",
      nav: "Navigation", projects: "Projects", actions: "Actions", links: "Links",
      home: "Home", projectsSec: "Featured projects", experience: "Experience and education", skills: "Skills",
      github: "GitHub activity", contact: "Contact",
      cvFr: "Download my resume in French", cvEn: "Download my resume in English", copy: "Copy my email address", mail: "Send an email",
      call: "Call", book15: "Book a 15-min call", book30: "Book a 30-min interview", book45: "Book a 45-min technical discussion", book60: "Book a 1-hour interview", toLight: "Switch to light mode", toDark: "Switch to dark mode", lang: "Passer en français", demo: "Try the BG Remover demo",
      copied: "Email address copied", copyFail: "Couldn't copy, the email is contact@devwithshanny.com",
      hintNav: "navigate", hintOpen: "open", hintClose: "close", label: "Command palette", open: "Open the command palette",
      suggest: "Suggestions", search: "Search", results: (n) => `${n} result${n > 1 ? "s" : ""}`
    }
  };

  const PROJECTS = [
    ["ketsanova", "Ketsanova", "agritech flutter iot esp32 ia gemini plantnet agriculture vftm stage"],
    ["e-collecte", "E-Collecte", "flutter node mobile iserp stage"],
    ["bg-remover", "BG Remover Pro", "ia ai flask python image"],
    ["autoplan", "AutoPlan ENI", "csp emploi du temps timetable flutter fastapi"],
    ["gke-mern", "MERN sur Kubernetes (GKE)", "cloud docker kubernetes devops"],
    ["hotel-bpm", "Hotel & Restaurant SOA", "bonita bpmn n8n microservices"],
    ["churn", "Prédiction du churn télécom", "knime data machine learning random forest"],
    ["multi-agent", "Plateforme multi-agents IA", "gpt-4 python agents notion"],
    ["irrigation", "Irrigation intelligente multi-agents", "netlogo iot sma"],
    ["gestion-produits", "Gestion de produits", "react native stock mobile"]
  ];

  // Noms anglais des projets (les autres sont identiques dans les deux langues)
  const PROJECTS_EN = {"gke-mern": "MERN on Kubernetes (GKE)", "churn": "Telecom churn prediction", "multi-agent": "AI multi-agent platform", "irrigation": "Smart irrigation multi-agent system", "gestion-produits": "Product management"};

  const icons = {
    nav: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    project: '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 9h18"/>',
    cv: '<path d="M12 3v12m0 0l-5-5m5 5l5-5M5 21h14"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 00-1-1H5a1 1 0 00-1 1v10a1 1 0 001 1h3"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    chat: '<path d="M21 12a8.5 8.5 0 01-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1121 12z"/>',
    theme: '<path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/>',
    lang: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',
    link: '<path d="M10 14a5 5 0 007 0l3-3a5 5 0 00-7-7l-1 1M14 10a5 5 0 00-7 0l-3 3a5 5 0 007 7l1-1"/>',
    demo: '<path d="M8 5v14l11-7z"/>'
  };
  const svg = (name) => `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;

  // ── Commandes ───────────────────────────────────────────────
  function commands() {
    const t = T[lang()];
    const go = (href) => () => { location.href = href; };
    return [
      { group: t.nav, icon: "nav", label: t.home, keys: "home accueil haut top", run: go(home("#top")) },
      { group: t.nav, icon: "nav", label: t.projectsSec, keys: "projects projets portfolio", run: go(home("#projets")) },
      { group: t.nav, icon: "nav", label: t.experience, keys: "experience parcours formation education stage diplome", run: go(home("#parcours")) },
      { group: t.nav, icon: "nav", label: t.skills, keys: "skills competences stack technologies", run: go(home("#competences")) },
      { group: t.nav, icon: "nav", label: t.github, keys: "github code depots repositories", run: go(home("#github")) },
      { group: t.nav, icon: "nav", label: t.contact, keys: "contact formulaire message", run: go(home("#contact")) },
      ...PROJECTS.map(([id, title, keys]) => ({
        group: t.projects, icon: "project", label: (lang() === "en" && PROJECTS_EN[id]) || title,
        keys: `${keys} ${title} ${PROJECTS_EN[id] || ""}`, run: go(`projets/${id}`)
      })),
      { group: t.actions, icon: "cv", label: t.cvFr, keys: "cv resume pdf telecharger download francais french", run: () => downloadCv("fr") },
      { group: t.actions, icon: "cv", label: t.cvEn, keys: "cv resume pdf telecharger download anglais english", run: () => downloadCv("en") },
      { group: t.actions, icon: "cal", label: t.book15, keys: "appel call rendez-vous meeting reserver book calendly cal 15", run: () => window.open("https://cal.com/shanny-rahajarasony-dcefkg/15min", "_blank", "noopener") },
      { group: t.actions, icon: "cal", label: t.book30, keys: "appel call rendez-vous meeting entretien interview reserver book cal 30", run: () => window.open("https://cal.com/shanny-rahajarasony-dcefkg/30min", "_blank", "noopener") },
      { group: t.actions, icon: "cal", label: t.book45, keys: "appel call rendez-vous meeting technique demo reserver book cal 45", run: () => window.open("https://cal.com/shanny-rahajarasony-dcefkg/rendez-vous-de-45-min", "_blank", "noopener") },
      { group: t.actions, icon: "cal", label: t.book60, keys: "appel call rendez-vous meeting entretien interview test heure hour reserver book cal 60", run: () => window.open("https://cal.com/shanny-rahajarasony-dcefkg/rendez-vous-de-1-heure", "_blank", "noopener") },
      { group: t.actions, icon: "copy", label: t.copy, keys: "email mail copier copy", hint: "contact@devwithshanny.com", run: copyEmail },
      { group: t.actions, icon: "mail", label: t.mail, keys: "email mail ecrire write", run: go("mailto:contact@devwithshanny.com") },
      { group: t.actions, icon: "chat", label: "WhatsApp", keys: "whatsapp message chat ecrire telephone", hint: "+261 33 61 744 83", run: () => window.open(waLink(), "_blank", "noopener") },
      { group: t.actions, icon: "phone", label: t.call, keys: "telephone phone appeler call", hint: "+261 34 63 851 12", run: go("tel:+261346385112") },
      { group: t.actions, icon: "theme", label: (window.portfolioTheme && portfolioTheme.current() === "light") ? t.toDark : t.toLight,
        keys: "theme mode clair sombre light dark nuit jour", run: () => window.portfolioTheme && portfolioTheme.toggle() },
      { group: t.actions, icon: "lang", label: t.lang, keys: "langue language english francais", run: () => {
          if (typeof setLanguage === "function") setLanguage(lang() === "en" ? "fr" : "en");
        } },
      { group: t.links, icon: "demo", label: t.demo, keys: "demo bg remover hugging face", run: () => window.open("https://shanny01-bg-remover-api.hf.space", "_blank", "noopener") },
      { group: t.links, icon: "link", label: "GitHub", keys: "github code", hint: "shanny-lala", run: () => window.open("https://github.com/shanny-lala", "_blank", "noopener") },
      { group: t.links, icon: "link", label: "LinkedIn", keys: "linkedin profil", hint: "shanny-rahajarasony", run: () => window.open("https://linkedin.com/in/shanny-rahajarasony", "_blank", "noopener") }
    ];
  }

  // Les actions les plus utiles à un recruteur, affichées en premier quand rien n'est tapé
  const SUGGESTED = ["projectsSec", "cvFr", "book15", "copy"];
  function suggestions() {
    const t = T[lang()];
    const all = commands();
    return SUGGESTED.map((k) => all.find((c) => c.label === t[k])).filter(Boolean)
      .map((c) => ({ ...c, group: t.suggest, star: true }));
  }

  const waLink = () => "https://wa.me/261336174483?text=" + encodeURIComponent(lang() === "en"
    ? "Hello Shanny, I'm reaching out from your portfolio."
    : "Bonjour Shanny, je vous contacte depuis votre portfolio.");

  function downloadCv(l) {
    const a = document.createElement("a");
    a.href = l === "en" ? "./assets/cv/CV_Shanny_Rahajarasony_EN.pdf" : "./assets/cv/CV_Shanny_Rahajarasony.pdf";
    a.download = ""; document.body.appendChild(a); a.click(); a.remove();
  }

  // ── Notification ────────────────────────────────────────────
  const toast = document.createElement("div");
  toast.className = "toast"; toast.setAttribute("role", "status"); toast.setAttribute("aria-live", "polite");
  document.body.appendChild(toast);
  let toastTimer;
  function notify(msg) {
    toast.textContent = msg; toast.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }
  async function copyEmail() {
    try { await navigator.clipboard.writeText("contact@devwithshanny.com"); notify(T[lang()].copied); }
    catch (e) { notify(T[lang()].copyFail); }
  }

  // ── Fenêtre ─────────────────────────────────────────────────
  const el = document.createElement("div");
  el.className = "cmdk"; el.hidden = true;
  el.innerHTML = `
    <div class="cmdk-backdrop" data-cmdk-close></div>
    <div class="cmdk-panel" role="dialog" aria-modal="true">
      <div class="cmdk-search">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
        <input type="text" role="combobox" aria-expanded="true" aria-controls="cmdk-list" aria-autocomplete="list" autocomplete="off" spellcheck="false">
        <span class="cmdk-count" aria-live="polite"></span>
        <kbd>Esc</kbd>
      </div>
      <ul class="cmdk-list" id="cmdk-list" role="listbox"></ul>
      <div class="cmdk-foot" aria-hidden="true"></div>
    </div>`;
  document.body.appendChild(el);

  const panel = el.querySelector(".cmdk-panel");
  const input = el.querySelector("input");
  const list = el.querySelector(".cmdk-list");
  const foot = el.querySelector(".cmdk-foot");
  const count = el.querySelector(".cmdk-count");
  let items = [], active = 0, lastFocus = null;

  const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  function score(cmd, q) {
    if (!q) return 1;
    const label = norm(cmd.label), hay = norm(`${cmd.label} ${cmd.keys} ${cmd.group}`);
    const words = q.split(/\s+/).filter(Boolean);
    if (!words.every((w) => hay.includes(w))) return 0;
    return label.startsWith(q) ? 3 : label.includes(q) ? 2 : 1;
  }

  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  // met en évidence le passage du libellé qui correspond à la recherche
  function highlight(label, q) {
    if (!q) return esc(label);
    const n = norm(label);
    const word = q.split(/\s+/).filter(Boolean).sort((a, b) => b.length - a.length)[0];
    const i = word ? n.indexOf(word) : -1;
    if (i < 0) return esc(label);
    return esc(label.slice(0, i)) + "<mark>" + esc(label.slice(i, i + word.length)) + "</mark>" + esc(label.slice(i + word.length));
  }

  function render() {
    const t = T[lang()];
    const q = norm(input.value.trim());
    items = commands().map((c) => ({ ...c, s: score(c, q) })).filter((c) => c.s > 0);
    if (q) items.sort((a, b) => b.s - a.s);
    else items = [...suggestions(), ...items];
    count.textContent = q ? t.results(items.length) : "";
    active = Math.min(active, Math.max(items.length - 1, 0));

    if (!items.length) {
      list.innerHTML = `<li class="cmdk-empty">${t.empty}</li>`;
      input.removeAttribute("aria-activedescendant");
      return;
    }
    let html = "", group = null;
    items.forEach((c, i) => {
      if (!q && c.group !== group) { group = c.group; html += `<li class="cmdk-group" role="presentation">${group}</li>`; }
      html += `<li id="cmdk-${i}" role="option" class="cmdk-item${i === active ? " active" : ""}" aria-selected="${i === active}" data-i="${i}">
        <span class="cmdk-icon">${svg(c.icon)}</span>
        <span class="cmdk-label">${highlight(c.label, q)}</span>
        ${c.hint ? `<span class="cmdk-hint">${c.hint}</span>` : ""}
        <span class="cmdk-enter" aria-hidden="true">↵</span>
      </li>`;
    });
    list.innerHTML = html;
    input.setAttribute("aria-activedescendant", `cmdk-${active}`);
    list.querySelector(".active")?.scrollIntoView({ block: "nearest" });
  }

  function setActive(i) {
    if (!items.length) return;
    active = (i + items.length) % items.length;
    list.querySelectorAll(".cmdk-item").forEach((li) => {
      const on = +li.dataset.i === active;
      li.classList.toggle("active", on); li.setAttribute("aria-selected", on);
    });
    input.setAttribute("aria-activedescendant", `cmdk-${active}`);
    list.querySelector(".active")?.scrollIntoView({ block: "nearest" });
  }

  function run(i) {
    const c = items[i]; if (!c) return;
    close(false); c.run();
  }

  function open() {
    if (!el.hidden) return;
    const t = T[lang()];
    lastFocus = document.activeElement;
    panel.setAttribute("aria-label", t.label);
    input.placeholder = t.placeholder; input.setAttribute("aria-label", t.placeholder);
    foot.innerHTML = `<span><kbd>↑</kbd><kbd>↓</kbd> ${t.hintNav}</span><span><kbd>Entrée</kbd> ${t.hintOpen}</span><span><kbd>Esc</kbd> ${t.hintClose}</span><span class="cmdk-sign">Shanny<em>.</em></span>`
      .replace("Entrée", lang() === "en" ? "Enter" : "Entrée");
    input.value = ""; active = 0; render();
    el.hidden = false; document.documentElement.classList.add("cmdk-open");
    requestAnimationFrame(() => el.classList.add("visible"));
    input.focus();
  }

  function close(restore = true) {
    if (el.hidden) return;
    el.classList.remove("visible"); el.hidden = true;
    document.documentElement.classList.remove("cmdk-open");
    if (restore && lastFocus) lastFocus.focus();
  }

  input.addEventListener("input", () => { active = 0; render(); });
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setActive(active + 1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive(active - 1); }
    else if (e.key === "Enter") { e.preventDefault(); run(active); }
    else if (e.key === "Escape") { e.preventDefault(); close(); }
    else if (e.key === "Tab") e.preventDefault(); // le focus reste dans la palette
  });
  list.addEventListener("mousemove", (e) => {
    const li = e.target.closest(".cmdk-item"); if (li && +li.dataset.i !== active) setActive(+li.dataset.i);
  });
  list.addEventListener("click", (e) => { const li = e.target.closest(".cmdk-item"); if (li) run(+li.dataset.i); });
  el.querySelector("[data-cmdk-close]").addEventListener("click", () => close());

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); el.hidden ? open() : close(); }
  });

  // Boutons d'ouverture dans l'en-tête
  document.querySelectorAll("[data-cmdk-open]").forEach((b) => {
    b.addEventListener("click", open);
    if (!b.classList.contains("cmdk-trigger")) {             // ex. le raccourci cité dans la page 404
      const k = b.querySelector("kbd"); if (k) k.textContent = isMac ? "⌘K" : "Ctrl K";
      return;
    }
    b.querySelectorAll("kbd").forEach((k) => k.remove());
    if (!b.querySelector(".cmdk-keys")) {
      b.insertAdjacentHTML("beforeend", `<span class="cmdk-trigger-label"></span><span class="cmdk-keys" aria-hidden="true"><kbd>${isMac ? "⌘" : "Ctrl"}</kbd><kbd>K</kbd></span>`);
    }
  });
  const labelTrigger = () => document.querySelectorAll("[data-cmdk-open]").forEach((b) => {
    b.setAttribute("aria-label", T[lang()].open);
    const l = b.querySelector(".cmdk-trigger-label"); if (l) l.textContent = T[lang()].search;
  });
  labelTrigger();
  document.addEventListener("languagechange", labelTrigger);
});
if ("requestIdleCallback" in window) requestIdleCallback(initPalette, { timeout: 2000 });
else setTimeout(initPalette, 300);
