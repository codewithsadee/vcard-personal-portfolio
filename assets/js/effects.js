// Animations et effets de la refonte 2026 :
// défilement fluide (Lenis), titres révélés mot par mot, apparitions au défilement,
// parallaxe, ligne du parcours, compteurs, boutons magnétiques, horloge.
// Tout est désactivé si l'utilisateur a demandé à réduire les animations.

(() => {
  const root = document.documentElement;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const lang = () => (root.lang === "en" ? "en" : "fr");
  const t = (key) => (typeof translations !== "undefined" && translations[lang()][key]) || "";
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  root.classList.add("fx");
  if (reduceMotion) root.classList.add("fx-reduced");

  // ── Défilement fluide ─────────────────────────────────────
  let lenis = null;
  if (!reduceMotion && typeof Lenis === "function") {
    lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 1, smoothWheel: true });
    const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);

    // Liens internes (#projets…) : défilement fluide, en tenant compte de l'en-tête
    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
      const id = a.getAttribute("href");
      const target = id === "#top" || id === "#" ? 0 : document.querySelector(id);
      if (target === null) return;
      e.preventDefault();
      const offset = target === 0 ? 0 : -(parseInt(getComputedStyle(root).getPropertyValue("--header-h")) || 72) - 8;
      // les sections pas encore affichées ont une hauteur estimée : une fois arrivé,
      // on recale la position exacte (sans animation)
      lenis.scrollTo(target, { offset, duration: 1.4, force: true,
        onComplete: () => { if (target !== 0) lenis.scrollTo(target, { offset, immediate: true, force: true }); } });
      if (target !== 0) history.replaceState(history.state, "", id);
      if (target && target.focus) { target.setAttribute("tabindex", "-1"); target.focus({ preventScroll: true }); }
    });

    // Fenêtres ouvertes (recherche, visionneuse, menu mobile) : on fige la page
    const lb = document.querySelector("[data-lightbox]");
    const syncStop = () => {
      const blocked = root.classList.contains("cmdk-open") || root.classList.contains("menu-open") || (lb && !lb.hidden);
      blocked ? lenis.stop() : lenis.start();
    };
    new MutationObserver(syncStop).observe(root, { attributes: true, attributeFilter: ["class"] });
    if (lb) new MutationObserver(syncStop).observe(lb, { attributes: true, attributeFilter: ["hidden"] });
  }
  window.portfolioLenis = lenis;

  // ── Menu mobile : verrouille le défilement pendant qu'il est ouvert ──
  const nav = document.querySelector("[data-nav]");
  if (nav) {
    new MutationObserver(() => root.classList.toggle("menu-open", nav.classList.contains("open")))
      .observe(nav, { attributes: true, attributeFilter: ["class"] });
  }

  // ── Titres découpés en mots ───────────────────────────────
  // data-rich="clé" : le texte vient des traductions, *…* devient <em>…</em>
  const escapeHtml = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function renderRich(el) {
    const key = el.dataset.rich;
    const txt = t(key);
    if (!txt) return;
    el.innerHTML = escapeHtml(txt).replace(/\*(.+?)\*/g, "<em>$1</em>");
    el.setAttribute("aria-label", txt.replace(/\*/g, ""));
  }

  function split(el) {
    if (!el.hasAttribute("aria-label")) el.setAttribute("aria-label", el.textContent.trim());
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((child) => {
        if (child.nodeType === 3) {
          // espaces ordinaires seulement : l'espace insécable de « développeur ? » reste collé,
          // et la ponctuation isolée rejoint le mot précédent
          const parts = [];
          child.textContent.split(/([ \t\n\r]+)/).forEach((p) => {
            const prev = parts.length - 2;
            if (/^[?!:;»]+$/.test(p) && prev >= 0) { parts[prev] += " " + p; parts.pop(); return; }
            parts.push(p);
          });
          const frag = document.createDocumentFragment();
          parts.forEach((p) => {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(" ")); return; }
            const w = document.createElement("span");
            w.className = "w";
            w.setAttribute("aria-hidden", "true");
            const inner = document.createElement("span");
            inner.textContent = p;
            inner.style.setProperty("--i", i++);
            w.appendChild(inner);
            frag.appendChild(w);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === 1 && !child.classList.contains("w")) {
          walk(child);
        }
      });
    };
    walk(el);
  }

  function setupSplit() {
    document.querySelectorAll("[data-split]").forEach((el) => {
      if (el.dataset.rich) renderRich(el);
      else el.removeAttribute("aria-label");
      split(el);
      if (!el.dataset.splitReady) {
        el.dataset.splitReady = "1";
        if (el.closest(".hero")) return;               // l'accueil a sa propre entrée
        if (observer) observer.observe(el); else el.classList.add("is-in");
      }
    });
  }
  // les traductions remplacent le texte : on redécoupe après chaque changement de langue
  document.addEventListener("languagechange", () => setupSplit());

  // ── Apparition au défilement ─────────────────────────────
  const REVEAL = [
    ".section-head > p", ".section-index", ".feature", ".project-grid > li",
    ".two-col > div", ".plain-list", ".contact-list", ".skills > div", ".contact-grid > *", ".gh-grid > div", ".gh-head > .btn",
    ".detail-head", ".case-cell", ".details-title", ".stats-grid", ".info-card", ".tech-row", ".flow",
    ".prose > :not(.info-grid):not(.tech-table)", ".shots h2", ".shots-grid > li", ".detail-cta-inner", ".pn-link",
    ".footer-top"
  ].join(",");
  const STAGGER = ".project-grid > li, .shots-grid > li, .skills > div, .two-col > div, .case-cell, .info-card, .gh-grid > div, .contact-grid > *";

  const observer = !reduceMotion && "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("is-in");
          observer.unobserve(e.target);
        });
      }, { rootMargin: "0px 0px -10% 0px", threshold: 0.12 })
    : null;

  function setupReveal(scope = document) {
    scope.querySelectorAll(REVEAL).forEach((el) => {
      if (el.hasAttribute("data-reveal")) return;
      el.setAttribute("data-reveal", "");
      if (el.matches(STAGGER)) {
        const siblings = el.parentElement ? [...el.parentElement.children] : [];
        const i = siblings.indexOf(el);
        const cols = el.matches(".skills > div") ? 4 : 3;
        el.style.setProperty("--reveal-delay", `${(i % cols) * 90}ms`);
      }
      if (observer) observer.observe(el); else el.classList.add("is-in");
    });
  }

  // ── Compteurs ────────────────────────────────────────────
  const fmtNumber = (el, n) => {
    const locale = lang() === "en" ? "en-US" : "fr-FR";
    const suf = el.dataset.suffix || "";
    el.innerHTML = n.toLocaleString(locale) + (suf.trim() === "%" ? (locale === "en-US" ? "%" : " %") : suf);
  };
  const runCounter = (el) => {
    const target = +el.dataset.count, t0 = performance.now(), dur = 1800;
    const tick = (now) => {
      const p = Math.min((now - t0) / dur, 1);
      fmtNumber(el, Math.round(target * (1 - Math.pow(1 - p, 4))));
      if (p < 1) requestAnimationFrame(tick); else el.dataset.countDone = "1";
    };
    requestAnimationFrame(tick);
  };
  document.addEventListener("languagechange", () => {
    document.querySelectorAll("[data-count-done]").forEach((el) => fmtNumber(el, +el.dataset.count));
  });
  function setupCounters(scope = document) {
    scope.querySelectorAll("[data-count]").forEach((el) => {
      if (el.dataset.countReady) return;
      el.dataset.countReady = "1";
      if (reduceMotion) { fmtNumber(el, +el.dataset.count); el.dataset.countDone = "1"; return; }
      fmtNumber(el, 0);
      // ceux de l'accueil partent avec l'entrée de page
      if (el.closest(".hero")) return;
      const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); runCounter(el); } }, { threshold: 0.6 });
      io.observe(el);
    });
  }

  // ── Horloge locale (Fianarantsoa, UTC+3) ─────────────────
  const clock = document.querySelector("[data-clock]");
  if (clock) {
    const fmt = new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit", timeZone: "Indian/Antananarivo" });
    const tickClock = () => { clock.textContent = fmt.format(new Date()); };
    tickClock();
    setInterval(tickClock, 15000);
  }

  // ── Effets liés au défilement (une seule boucle) ─────────
  const header = document.querySelector("[data-header]");
  const bar = document.querySelector("[data-progress]");
  const heroInner = document.querySelector(".hero-inner");
  const hero = document.querySelector("[data-hero]");
  const timeline = document.querySelector("[data-timeline]");
  const mobileCta = document.querySelector("[data-mobile-reach]");
  const contactSection = document.getElementById("contact");
  let parallax = [], parallaxImgs = [];
  let lastY = scrollY, ticking = false;

  // Mesurer un élément d'une section pas encore affichée (content-visibility) forcerait
  // le navigateur à la calculer : on ne mesure que ce qui est proche de l'écran
  const nearby = new Set();
  const nearIO = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((e) => (e.isIntersecting ? nearby.add(e.target) : nearby.delete(e.target)));
        requestScroll();
      }, { rootMargin: "200px 0px" })
    : null;
  const isNear = (el) => !nearIO || nearby.has(el);
  if (nearIO && timeline) nearIO.observe(timeline);

  function collectParallax() {
    parallax = reduceMotion ? [] : [...document.querySelectorAll("[data-parallax]")];
    parallaxImgs = reduceMotion ? [] : [...document.querySelectorAll("[data-parallax-img] img")];
    if (nearIO) parallaxImgs.forEach((img) => nearIO.observe(img.closest("[data-parallax-img]")));
  }

  function onScroll() {
    ticking = false;
    const y = scrollY, vh = innerHeight;

    if (bar) {
      const max = root.scrollHeight - vh;
      bar.style.transform = `scaleX(${max > 0 ? clamp(y / max) : 0})`;
    }

    // l'en-tête se cache quand on descend, revient quand on remonte
    if (header) {
      const down = y > lastY + 4, up = y < lastY - 4;
      if (down && y > vh * 0.6 && !root.classList.contains("menu-open")) header.classList.add("is-hidden");
      else if (up || y < vh * 0.6) header.classList.remove("is-hidden");
    }
    lastY = y;

    // mobile : la barre « Me contacter » apparaît après l'accueil et s'efface près du contact
    if (mobileCta) {
      const pastHero = hero ? y > hero.offsetHeight * 0.75 : y > vh;
      const nearEnd = contactSection && contactSection.getBoundingClientRect().top < vh * 0.9;
      mobileCta.classList.toggle("is-visible", pastHero && !nearEnd && !root.classList.contains("menu-open"));
    }

    if (reduceMotion) return;

    // le contenu de l'accueil s'éloigne doucement
    // (seulement quand l'accueil tient dans l'écran : sinon son bas serait rogné)
    if (heroInner && hero && y < hero.offsetHeight && hero.offsetHeight <= vh * 1.05) {
      const p = y / hero.offsetHeight;
      heroInner.style.transform = `translate3d(0, ${y * 0.22}px, 0)`;
      heroInner.style.opacity = String(1 - p * 1.1);
    }

    parallax.forEach((el) => {
      const r = el.getBoundingClientRect();
      const off = (r.top + r.height / 2 - vh / 2) * parseFloat(el.dataset.parallax || 0.1);
      el.style.transform = `translate3d(0, ${off.toFixed(1)}px, 0)`;
    });

    parallaxImgs.forEach((img) => {
      if (!isNear(img.closest("[data-parallax-img]"))) return;
      const box = img.parentElement.getBoundingClientRect();
      if (box.bottom < -100 || box.top > vh + 100) return;
      const p = clamp((vh - box.top) / (vh + box.height));
      img.style.setProperty("--py", `${(-4 + p * 8).toFixed(2)}%`);
    });

    if (timeline && isNear(timeline)) {
      timeline.classList.add("is-tracked");
      const r = timeline.getBoundingClientRect();
      const mark = vh * 0.62;
      timeline.style.setProperty("--progress", clamp((mark - r.top) / r.height).toFixed(4));
      timeline.querySelectorAll(":scope > li").forEach((li) => {
        li.classList.toggle("is-active", li.getBoundingClientRect().top + 30 < mark);
      });
    }
  }
  const requestScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } };
  addEventListener("scroll", requestScroll, { passive: true });
  addEventListener("resize", requestScroll);

  // ── Projecteur qui suit la souris sur les cartes de compétences ──
  function setupSpotlight(scope = document) {
    if (!finePointer) return;
    scope.querySelectorAll(".skill-card, .gh-grid > div").forEach((el) => {
      if (el.dataset.spot) return;
      el.dataset.spot = "1";
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    });
  }

  // ── Boutons magnétiques ──────────────────────────────────
  function setupMagnetic(scope = document) {
    if (reduceMotion || !finePointer) return;
    scope.querySelectorAll("[data-magnetic]").forEach((el) => {
      if (el.dataset.magneticReady) return;
      el.dataset.magneticReady = "1";
      el.addEventListener("pointermove", (e) => {
        if (el.disabled) return;
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        el.classList.add("is-magnet");
        el.style.transform = `translate(${(dx * 0.25).toFixed(1)}px, ${(dy * 0.35).toFixed(1)}px)`;
      });
      el.addEventListener("pointerleave", () => {
        el.classList.remove("is-magnet");
        el.style.transition = "transform .8s cubic-bezier(.16,1,.3,1), background-color .2s, color .2s, border-color .2s, box-shadow .45s";
        el.style.transform = "";
        setTimeout(() => { el.style.transition = ""; }, 800);
      });
    });
  }

  // ── Entrée de l'accueil ──────────────────────────────────
  function start() {
    root.classList.add("is-loaded");
    const title = document.querySelector(".hero [data-split]");
    if (title) title.classList.add("is-in");
    document.querySelectorAll(".hero [data-count]").forEach((el) => {
      if (!reduceMotion) setTimeout(() => runCounter(el), 1200);
    });
  }

  function refresh(scope = document) {
    setupReveal(scope);
    setupCounters(scope);
    setupSpotlight(scope);
    setupMagnetic(scope);
    collectParallax();
    requestScroll();
  }

  window.portfolioFX = { refresh };
  // Les titres sont découpés en mots une seule fois, après l'application de la langue
  // (translations.js déclenche « languagechange » au chargement) ; sans traductions, tout de suite
  if (typeof translations === "undefined") setupSplit();
  refresh();

  // on attend les polices (au plus 900 ms) pour que les titres ne sautent pas
  // (après DOMContentLoaded : la langue est appliquée et les titres redécoupés)
  const go = (() => { let done = false; return () => { if (!done) { done = true; requestAnimationFrame(() => requestAnimationFrame(start)); } }; })();
  const boot = () => {
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(go);
    setTimeout(go, 900);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
