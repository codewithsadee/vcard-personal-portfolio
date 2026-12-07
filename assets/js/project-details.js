// Page de détail d'un projet : lit ?id=... et affiche les données de projectsData.js
(() => {
  // Avec <base href="/">, un lien « #section » viserait l'accueil : on fait défiler la page
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
    const target = document.getElementById(decodeURIComponent(a.getAttribute("href").slice(1)));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    history.replaceState(null, "", location.pathname + location.search + "#" + target.id);
    if (a.classList.contains("skip-link")) { target.setAttribute("tabindex", "-1"); target.focus(); }
  });

  const root = document.querySelector("[data-project]");
  // Adresse propre /projets/<id>, ou ancienne forme project-details.html?id=<id>
  const id = (location.pathname.match(/\/projets\/([a-z0-9-]+)\/?$/) || [])[1]
    || new URLSearchParams(location.search).get("id");
  // hasOwnProperty : « ?id=constructor » ou « ?id=toString » ne doivent pas trouver un faux projet
  const project = typeof projectsData !== "undefined" && id && Object.prototype.hasOwnProperty.call(projectsData, id)
    ? projectsData[id] : null;

  const ui = {
    fr: { back: "Tous les projets", code: "Code source", site: "Site de présentation", presentation: "Présentation sur GitHub", demo: "Démo en ligne", video: "Vidéo", report: "Rapport complet (PDF)",
          shots: "Captures d'écran", notFound: "Projet introuvable", notFoundText: "Ce projet n'existe pas ou le lien est incorrect. Retrouvez tous les projets sur la page d'accueil.",
          open: "Agrandir la capture",
          prev: "Projet précédent", next: "Projet suivant", moreProjects: "Autres projets",
          toc: "Sur cette page", figures: "Chiffres clés",
          problem: "Le problème", solution: "Ce que j'ai fait", role: "Mon rôle", result: "Le résultat", summary: "Le projet en bref", details: "Le projet en détail" },
    en: { back: "All projects", code: "Source code", site: "Showcase website", presentation: "Overview on GitHub", demo: "Live demo", video: "Video", report: "Full report (PDF)",
          shots: "Screenshots", notFound: "Project not found", notFoundText: "This project doesn't exist or the link is wrong. You can find every project on the home page.",
          open: "Enlarge screenshot",
          prev: "Previous project", next: "Next project", moreProjects: "More projects",
          toc: "On this page", figures: "Key figures",
          problem: "The problem", solution: "What I built", role: "My role", result: "The outcome", summary: "Project at a glance", details: "Project details" }
  };

  const icon = {
    github: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 .5a11.5 11.5 0 00-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 015.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0012 .5z"/></svg>',
    demo: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    video: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 9.5v5l4.5-2.5z" fill="currentColor"/></svg>',
    report: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 3h8l5 5v13H6z M14 3v5h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>'
  };

  // Projets dont le code appartient à un client : pas de bouton « Code source »
  // État réel de chaque projet (signature du site)
  const STATUS = {
    ketsanova: "delivered", "e-collecte": "delivered", "bg-remover": "live",
    autoplan: "done", "gke-mern": "done", "gestion-produits": "done", "multi-agent": "done",
    "hotel-bpm": "done", churn: "done", irrigation: "done"
  };
  const STATUS_LABEL = {
    fr: { live: "En ligne", delivered: "Livré", done: "Terminé" },
    en: { live: "Live", delivered: "Delivered", done: "Completed" }
  };
  const PROPRIETARY = {
    "e-collecte": { fr: "Code source propriétaire de l'ISERP, non publié.", en: "Proprietary source code owned by ISERP, not published." }
  };

  // Attributs srcset/sizes : le navigateur choisit la taille d'image adaptée à l'écran
  function imgAttrs(src, sizes) {
    const w = typeof IMAGE_WIDTHS !== "undefined" && IMAGE_WIDTHS[src];
    if (!w) return `src="${src}"`;
    const set = [480, 800].filter((t) => w > t * 1.15).map((t) => `${src.replace(/\.webp$/, `-${t}.webp`)} ${t}w`);
    if (!set.length) return `src="${src}"`;
    set.push(`${src} ${w}w`);
    return `src="${src}" srcset="${set.join(", ")}" sizes="${sizes}"`;
  }

  // Même ordre que sur la page d'accueil
  const ORDER = ["ketsanova", "e-collecte", "bg-remover", "autoplan", "gke-mern", "hotel-bpm", "churn", "multi-agent", "irrigation", "gestion-produits"];


  // ── Mise en forme de la description longue ─────────────────
  // Transforme le HTML de projectsData.js : sommaire, cartes, étapes,
  // tableau des technologies et chiffres remontés en haut.
  const TECH_RE = /technolog|architecture technique|technical architecture|stack/i;
  const STATS_RE = /récapitulatif|summary|key figures|en chiffres/i;
  const ARROW = /\s*(?:→|&rarr;)\s*/;

  // Coupe « a, b (c, d), e » en ["a", "b (c, d)", "e"]
  function splitList(text) {
    const out = []; let depth = 0, cur = "";
    for (const ch of text) {
      if (ch === "(") depth++;
      if (ch === ")") depth--;
      if ((ch === "," || ch === "+") && depth === 0) { if (cur.trim()) out.push(cur.trim()); cur = ""; }
      else cur += ch;
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  }

  // Sépare un <li><strong>Titre</strong> : texte</li> en { title, html }
  function splitItem(li) {
    const strong = li.querySelector(":scope > strong:first-child");
    if (!strong) return null;
    const clone = li.cloneNode(true);
    clone.querySelector(":scope > strong:first-child").remove();
    const html = clone.innerHTML.replace(/^\s*:?\s*/, "").trim()
      .replace(/^(\p{Ll})/u, (c) => c.toUpperCase()); // majuscule après « Titre : »
    return { title: strong.textContent.trim().replace(/\s*:$/, ""), html };
  }

  const steps = (parts) =>
    `<ol class="flow">${parts.map((p) => `<li>${p}</li>`).join("")}</ol>`;

  function enhanceProse(prose, caseEl, t) {
    // 1. Chiffres : on remonte la grille juste sous l'étude de cas
    const stats = prose.querySelector(".stats-grid");
    if (stats) {
      let prev = stats.previousElementSibling;
      if (prev && /^H[34]$/.test(prev.tagName) && STATS_RE.test(prev.textContent)) prev.remove();
      stats.setAttribute("aria-label", t.figures);
      stats.querySelectorAll(".stat-number").forEach((el) => {
        const m = el.textContent.trim().match(/^(\d[\d\s\u00a0\u202f.,]*?)\s*(%?)$/);
        if (!m) return;
        // « 7 043 » ou « 7,043 » : séparateur de milliers ; « 12.4 » ou « 10,85 » : décimales
        const grouped = /^\d{1,3}([\s\u00a0\u202f,]\d{3})+$/.test(m[1]);
        const num = grouped ? m[1].replace(/[^\d]/g, "") : m[1].replace(",", ".");
        if (!/^\d+(\.\d+)?$/.test(num)) return;
        const dec = num.includes(".") ? num.split(".")[1] : "";
        el.dataset.count = num;
        el.dataset.decimals = dec.length;
        el.dataset.grouping = grouped ? "1" : "";
        el.dataset.suffix = m[2] ? "%" : "";
      });
      (caseEl || prose).insertAdjacentElement(caseEl ? "afterend" : "beforebegin", stats);
    }

    // 2. Titres : sans numérotation, avec un identifiant pour le sommaire
    const heads = [...prose.querySelectorAll("h3")];
    heads.forEach((h, i) => {
      h.textContent = h.textContent.replace(/^\s*\d+\.\s*/, "");
      h.id = `section-${i + 1}`;
    });

    // 3. Listes : étapes, tableau des technologies ou cartes
    prose.querySelectorAll("ul").forEach((ul) => {
      const lis = [...ul.children].filter((n) => n.tagName === "LI");
      if (!lis.length) return;

      // Titre de contexte le plus proche (h3 ou h4 au-dessus)
      let ctx = ul.previousElementSibling;
      while (ctx && !/^H[34]$/.test(ctx.tagName)) ctx = ctx.previousElementSibling;
      const ctxText = ctx ? ctx.textContent : "";
      const items = lis.map(splitItem);
      const allLabelled = items.every(Boolean);

      // a) chaîne de processus « A → B → C » sans libellés
      if (!allLabelled && lis.some((li) => ARROW.test(li.innerHTML))) {
        const parts = lis.flatMap((li) => li.innerHTML.split(ARROW)).map((x) => x.trim()).filter(Boolean);
        ul.outerHTML = steps(parts);
        return;
      }
      if (!allLabelled) return;

      // b) technologies : tableau libellé + badges
      if (TECH_RE.test(ctxText)) {
        const rows = items.map((it) => {
          const text = it.html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
          const badges = splitList(text).map((b) => `<li>${b}</li>`).join("");
          return `<div class="tech-row"><dt>${it.title}</dt><dd><ul class="tags">${badges}</ul></dd></div>`;
        }).join("");
        ul.outerHTML = `<dl class="tech-table">${rows}</dl>`;
        return;
      }

      // c) cartes, avec étapes à l'intérieur si l'élément est une chaîne « A → B »
      const cards = items.map((it) => {
        const body = ARROW.test(it.html) && it.html.split(ARROW).length > 2
          ? steps(it.html.split(ARROW).map((x) => x.trim()).filter(Boolean))
          : `<p>${it.html}</p>`;
        return `<li class="info-card"><h4>${it.title}</h4>${body}</li>`;
      }).join("");
      ul.outerHTML = `<ul class="info-grid">${cards}</ul>`;
    });

    return heads;
  }

  // Sommaire fixe avec la section en cours surlignée
  let tocObserver = null;
  function buildToc(heads, t) {
    if (tocObserver) tocObserver.disconnect();
    if (heads.length < 2) return "";
    return `
      <aside class="toc" aria-label="${t.toc}">
        <p class="toc-title">${t.toc}</p>
        <ol>${heads.map((h) => `<li><a href="#${h.id}">${h.textContent}</a></li>`).join("")}</ol>
      </aside>`;
  }
  function watchToc() {
    const links = [...root.querySelectorAll(".toc a")];
    if (!links.length || !("IntersectionObserver" in window)) return;
    const byId = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
    tocObserver = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((a) => a.classList.remove("current"));
        byId.get(e.target.id)?.classList.add("current");
      });
    }, { rootMargin: "-20% 0px -70% 0px" });
    byId.forEach((_, id) => { const h = document.getElementById(id); if (h) tocObserver.observe(h); });
  }

  const capOf = (s) => (lang() === "en" && s.caption_en) || s.caption;

  const lang = () => (document.documentElement.lang === "en" ? "en" : "fr");


  // ── Référencement de la page projet (titre, description, canonique, langues, données structurées) ──
  const SITE = "https://devwithshanny.com";
  function setMeta(sel, attr, value) {
    let el = document.head.querySelector(sel);
    if (!el) return;
    el.setAttribute(attr, value);
  }
  function summaryOf(html) {
    const first = (html.match(/<p>(.*?)<\/p>/s) || [, ""])[1].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
    if (first.length <= 158) return first;
    return first.slice(0, 155).replace(/\s+\S*$/, "") + "…";
  }
  function applySeo(p) {
    const l = lang();
    const base = `${SITE}/projets/${id}`;
    const desc = summaryOf(l === "en" ? p.desc_en : p.desc_fr);
    const title = `${p.title} — Shanny RAHAJARASONY`;
    document.title = title;
    setMeta('meta[name="description"]', "content", desc);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", desc);
    const canonical = document.head.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.dataset.base = base;
      canonical.href = l === "en" ? `${base}?lang=en` : base;
      setMeta('meta[property="og:url"]', "content", canonical.href);
    }
    if (!document.head.querySelector('link[hreflang]')) {
      [["fr", base], ["en", `${base}?lang=en`], ["x-default", base]].forEach(([hl, href]) => {
        const link = document.createElement("link");
        link.rel = "alternate"; link.hreflang = hl; link.href = href;
        document.head.appendChild(link);
      });
    }
    let ld = document.getElementById("ld-project");
    if (!ld) { ld = document.createElement("script"); ld.type = "application/ld+json"; ld.id = "ld-project"; document.head.appendChild(ld); }
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      "name": p.title,
      "description": desc,
      "url": base,
      "image": SITE + p.image.replace(/^\./, ""),
      "inLanguage": l,
      "author": { "@type": "Person", "name": "Shanny RAHAJARASONY", "url": SITE + "/" },
      ...(p.github ? { "codeRepository": p.github } : {}),
      ...(p.site || p.demo ? { "sameAs": p.site || p.demo } : {})
    });
  }

  let renderedLang = null;
  function render() {
    renderedLang = lang();
    const t = ui[lang()];
    if (!project) {
      root.innerHTML = `
        <a href="index.html#projets" class="back-link">${t.back}</a>
        <h1 class="detail-title">${t.notFound}</h1>
        <p class="detail-lead">${t.notFoundText}</p>`;
      document.title = `${t.notFound} — Shanny RAHAJARASONY`;
      if (!document.head.querySelector('meta[name="robots"]')) {
        const m = document.createElement("meta"); m.name = "robots"; m.content = "noindex"; document.head.appendChild(m);
      }
      return;
    }

    applySeo(project);

    const priv = PROPRIETARY[id];
    const links = [];
    if (project.github) links.push(`<a class="btn btn-ghost" href="${project.github}" target="_blank" rel="noopener">${icon.github}<span>${priv ? t.presentation : t.code}</span></a>`);
    if (project.site) links.unshift(`<a class="btn btn-primary" href="${project.site}" target="_blank" rel="noopener">${icon.demo}<span>${t.site}</span></a>`);
    if (project.demo) links.unshift(`<a class="btn btn-primary" href="${project.demo}" target="_blank" rel="noopener">${icon.demo}<span>${t.demo}</span></a>`);
    if (project.youtube) links.push(`<a class="btn btn-ghost" href="${project.youtube}" target="_blank" rel="noopener">${icon.video}<span>${t.video}</span></a>`);
    if (project.report) links.push(`<a class="btn btn-ghost" href="${project.report}" target="_blank" rel="noopener">${icon.report}<span>${t.report}</span></a>`);

    const shots = project.screenshots || [];
    const gallery = shots.length ? `
      <section class="shots" aria-labelledby="shots-title">
        <h2 id="shots-title">${t.shots}</h2>
        <ul class="shots-grid">
          ${shots.map((s, i) => { const cap = capOf(s); return `
            <li>
              <button class="shot ${s.class || ""}" data-shot="${i}" aria-label="${t.open} : ${cap}">
                <img ${imgAttrs(s.src, s.class === "mobile" ? "(max-width: 600px) 45vw, 200px" : "(max-width: 600px) calc(100vw - 40px), 300px")} alt="" loading="lazy">
              </button>
              <p>${cap}</p>
            </li>`; }).join("")}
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
        return `<a class="pn-link ${cls}" href="projets/${pid}" rel="${cls === "pn-prev" ? "prev" : "next"}">
            <img ${imgAttrs(p.image, "132px")} alt="" loading="lazy">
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
        <p class="feature-context">${STATUS[id] ? `<span class="status status-${STATUS[id]}">${STATUS_LABEL[lang()][STATUS[id]]}</span>` : ""}<span>${project.category}</span></p>
        <h1 class="detail-title">${project.title}</h1>
        <div class="detail-links">${links.join("")}</div>
        ${priv ? `<p class="proprietary">${priv[lang()]}</p>` : ""}
      </header>
      ${caseHtml}
      <figure class="detail-cover"><img ${imgAttrs(project.image, "92vw")} alt="" fetchpriority="high"></figure>
      ${cs ? `<h2 class="details-title">${t.details}</h2>` : ""}
      <div class="detail-body">
        <div class="prose">${lang() === "en" ? project.desc_en : project.desc_fr}</div>
        <div class="toc-slot"></div>
      </div>
      ${gallery}
      ${navHtml}`;

    const heads = enhanceProse(root.querySelector(".prose"), root.querySelector(".case"), t);
    root.querySelector(".toc-slot").outerHTML = buildToc(heads, t);
    watchToc();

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
    lbImg.alt = capOf(shots[current]);
    lbCap.textContent = capOf(shots[current]);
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
    // Tab : le focus reste dans la visionneuse (fermer, précédent, suivant)
    if (e.key === "Tab") {
      const btns = [...lb.querySelectorAll("button")];
      const i = btns.indexOf(document.activeElement);
      e.preventDefault();
      btns[(i + (e.shiftKey ? -1 : 1) + btns.length) % btns.length].focus();
    }
  });

  // Rendu initial (après le choix de langue) puis à chaque changement de langue
  // Rendu immédiat (avant le premier affichage) pour que la transition
  // depuis l'accueil trouve déjà l'image de couverture.
  let saved = null;
  try { saved = localStorage.getItem("portfolio_lang"); } catch (e) { /* ignore */ }
  const qLang = new URLSearchParams(location.search).get("lang");
  document.documentElement.lang = (qLang || saved || navigator.language || "fr").startsWith("en") ? "en" : "fr";
  render();
  // Nouveau rendu après chaque changement de langue (événement envoyé par translations.js)
  document.addEventListener("languagechange", (e) => { if (e.detail !== renderedLang) render(); });
})();
