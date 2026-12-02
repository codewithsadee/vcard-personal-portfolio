// Page de détail d'un projet : lit ?id=... et affiche les données de projectsData.js
(() => {
  const root = document.querySelector("[data-project]");
  const id = new URLSearchParams(location.search).get("id");
  const project = typeof projectsData !== "undefined" ? projectsData[id] : null;

  const ui = {
    fr: { back: "Tous les projets", code: "Code source", demo: "Démo en ligne", video: "Vidéo", report: "Rapport complet (PDF)",
          shots: "Captures d'écran", notFound: "Projet introuvable", notFoundText: "Ce projet n'existe pas ou le lien est incorrect. Retrouvez tous les projets sur la page d'accueil.",
          open: "Agrandir la capture",
          prev: "Projet précédent", next: "Projet suivant", moreProjects: "Autres projets",
          problem: "Le problème", solution: "Ce que j'ai fait", role: "Mon rôle", result: "Le résultat", summary: "Le projet en bref", details: "Le projet en détail" },
    en: { back: "All projects", code: "Source code", demo: "Live demo", video: "Video", report: "Full report (PDF)",
          shots: "Screenshots", notFound: "Project not found", notFoundText: "This project doesn't exist or the link is wrong. You can find every project on the home page.",
          open: "Enlarge screenshot",
          prev: "Previous project", next: "Next project", moreProjects: "More projects",
          problem: "The problem", solution: "What I built", role: "My role", result: "The outcome", summary: "Project at a glance", details: "Project details" }
  };

  const icon = {
    github: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 .5a11.5 11.5 0 00-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 015.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0012 .5z"/></svg>',
    demo: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    video: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 9.5v5l4.5-2.5z" fill="currentColor"/></svg>',
    report: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 3h8l5 5v13H6z M14 3v5h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>'
  };

  // Même ordre que sur la page d'accueil
  const ORDER = ["e-collecte", "bg-remover", "autoplan", "gke-mern", "hotel-bpm", "churn", "multi-agent", "irrigation", "gestion-produits"];

  const lang = () => (document.documentElement.lang === "en" ? "en" : "fr");

  function render() {
    const t = ui[lang()];
    if (!project) {
      root.innerHTML = `
        <a href="index.html#projets" class="back-link">${t.back}</a>
        <h1 class="detail-title">${t.notFound}</h1>
        <p class="detail-lead">${t.notFoundText}</p>`;
      document.title = `${t.notFound} — Shanny RAHAJARASONY`;
      return;
    }

    document.title = `${project.title} — Shanny RAHAJARASONY`;

    const links = [`<a class="btn btn-ghost" href="${project.github}" target="_blank" rel="noopener">${icon.github}<span>${t.code}</span></a>`];
    if (project.demo) links.unshift(`<a class="btn btn-primary" href="${project.demo}" target="_blank" rel="noopener">${icon.demo}<span>${t.demo}</span></a>`);
    if (project.youtube) links.push(`<a class="btn btn-ghost" href="${project.youtube}" target="_blank" rel="noopener">${icon.video}<span>${t.video}</span></a>`);
    if (project.report) links.push(`<a class="btn btn-ghost" href="${project.report}" target="_blank" rel="noopener">${icon.report}<span>${t.report}</span></a>`);

    const shots = project.screenshots || [];
    const gallery = shots.length ? `
      <section class="shots" aria-labelledby="shots-title">
        <h2 id="shots-title">${t.shots}</h2>
        <ul class="shots-grid">
          ${shots.map((s, i) => `
            <li>
              <button class="shot" data-shot="${i}" aria-label="${t.open} : ${s.caption}">
                <img src="${s.src}" alt="" loading="lazy">
              </button>
              <p>${s.caption}</p>
            </li>`).join("")}
        </ul>
      </section>` : "";

    const cs = typeof caseStudies !== "undefined" && caseStudies[id] ? caseStudies[id][lang()] : null;
    const caseHtml = cs ? `
      <section class="case" aria-label="${t.summary}">
        <div class="case-cell"><h2>${t.problem}</h2><p>${cs.problem}</p></div>
        <div class="case-cell"><h2>${t.solution}</h2><p>${cs.solution}</p></div>
        <div class="case-cell"><h2>${t.role}</h2><p>${cs.role}</p></div>
        <div class="case-cell case-result"><h2>${t.result}</h2><p>${cs.result}</p></div>
      </section>` : "";

    const pos = ORDER.indexOf(id);
    let navHtml = "";
    if (pos !== -1) {
      const prevId = ORDER[(pos - 1 + ORDER.length) % ORDER.length];
      const nextId = ORDER[(pos + 1) % ORDER.length];
      const link = (pid, label, cls) => {
        const p = projectsData[pid];
        return `<a class="pn-link ${cls}" href="project-details.html?id=${pid}" rel="${cls === "pn-prev" ? "prev" : "next"}">
            <img src="${p.image}" alt="" loading="lazy">
            <span class="pn-text"><span class="pn-label">${label}</span><span class="pn-title">${p.title}</span></span>
          </a>`;
      };
      navHtml = `
      <nav class="project-nav" aria-label="${t.moreProjects}">
        ${link(prevId, t.prev, "pn-prev")}
        ${link(nextId, t.next, "pn-next")}
      </nav>`;
    }

    root.innerHTML = `
      <a href="index.html#projets" class="back-link">${t.back}</a>
      <header class="detail-head">
        <p class="feature-context">${project.category}</p>
        <h1 class="detail-title">${project.title}</h1>
        <div class="detail-links">${links.join("")}</div>
      </header>
      ${caseHtml}
      <figure class="detail-cover"><img src="${project.image}" alt="" fetchpriority="high"></figure>
      ${cs ? `<h2 class="details-title">${t.details}</h2>` : ""}
      <div class="prose">${lang() === "en" ? project.desc_en : project.desc_fr}</div>
      ${gallery}
      ${navHtml}`;

    if (window.portfolioFX) window.portfolioFX.refresh(root);
    root.querySelectorAll("[data-shot]").forEach((b) => b.addEventListener("click", () => openLb(+b.dataset.shot, b)));
  }

  // ── Visionneuse ─────────────────────────────────────────────
  const lb = document.querySelector("[data-lightbox]");
  const lbImg = lb.querySelector("[data-lb-img]");
  const lbCap = lb.querySelector("[data-lb-caption]");
  const lbCount = lb.querySelector("[data-lb-count]");
  let current = 0, opener = null;

  function show(i) {
    const shots = project.screenshots;
    current = (i + shots.length) % shots.length;
    lbImg.src = shots[current].src;
    lbImg.alt = shots[current].caption;
    lbCap.textContent = shots[current].caption;
    lbCount.textContent = `${current + 1} / ${shots.length}`;
  }
  function openLb(i, from) {
    opener = from; show(i);
    lb.hidden = false; document.body.style.overflow = "hidden";
    lb.querySelector("[data-lb-close]").focus();
  }
  function closeLb() {
    lb.hidden = true; document.body.style.overflow = "";
    if (opener) opener.focus();
  }
  lb.querySelector("[data-lb-close]").addEventListener("click", closeLb);
  lb.querySelector("[data-lb-prev]").addEventListener("click", () => show(current - 1));
  lb.querySelector("[data-lb-next]").addEventListener("click", () => show(current + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });

  // Rendu initial (après le choix de langue) puis à chaque changement de langue
  document.addEventListener("DOMContentLoaded", () => {
    render();
    document.querySelectorAll(".lang-btn").forEach((b) => b.addEventListener("click", render));
  });
})();
