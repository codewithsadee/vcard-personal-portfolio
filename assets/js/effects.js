// Animations et effets : apparition au défilement, accroche qui s'écrit,
// compteurs, cartes 3D, boutons magnétiques, barre de progression.
// Tout est désactivé si l'utilisateur a demandé à réduire les animations.

(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  document.documentElement.classList.add("fx");
  if (reduceMotion) document.documentElement.classList.add("fx-reduced");

  // ── Apparition au défilement ─────────────────────────────
  const REVEAL = [
    ".section-head", ".feature", ".subhead", ".project-grid > li", ".timeline > li",
    ".two-col > div", ".skills > div", ".contact-grid > *", ".counters > li",
    ".detail-head", ".case-cell", ".details-title", ".stats-grid", ".info-card", ".tech-row", ".flow", ".prose > :not(.info-grid):not(.tech-table)", ".shots h2", ".shots-grid > li", ".detail-cta-inner", ".pn-link", ".gh-grid > div"
  ].join(",");

  const revealObserver = !reduceMotion && "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("is-in");
          revealObserver.unobserve(e.target);
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 })
    : null;

  function setupReveal(root = document) {
    root.querySelectorAll(REVEAL).forEach((el) => {
      if (el.hasAttribute("data-reveal")) return;
      el.setAttribute("data-reveal", "");
      // léger décalage entre éléments voisins d'une même liste
      const siblings = el.parentElement ? [...el.parentElement.children] : [];
      const i = Math.min(siblings.indexOf(el), 5);
      if (el.matches(".project-grid > li, .counters > li, .shots-grid > li, .skills > div, .two-col > div, .case-cell, .info-card, .gh-grid > div"))
        el.style.setProperty("--reveal-delay", `${i * 70}ms`);
      if (revealObserver) revealObserver.observe(el);
      else el.classList.add("is-in");
    });
  }

  // ── Barre de progression ─────────────────────────────────
  const bar = document.querySelector("[data-progress]");
  if (bar) {
    let ticking = false;
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(scrollY / max, 1) : 0})`;
      ticking = false;
    };
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener("resize", update);
    update();
  }

  // ── Accroche qui s'écrit ─────────────────────────────────
  const typed = document.querySelector("[data-typed]");
  if (typed && typeof translations !== "undefined") {
    let timer = null;
    const words = () => translations[document.documentElement.lang === "en" ? "en" : "fr"].typed_words;

    const start = () => {
      clearTimeout(timer);
      const list = words();
      if (reduceMotion) { typed.textContent = list[0]; return; }
      let w = 0, c = list[0].length, deleting = true;
      typed.textContent = list[0];
      const step = () => {
        const word = list[w];
        if (deleting) {
          c--;
          typed.textContent = word.slice(0, c);
          if (c === 0) { deleting = false; w = (w + 1) % list.length; timer = setTimeout(step, 300); return; }
          timer = setTimeout(step, 35);
        } else {
          c++;
          typed.textContent = list[w].slice(0, c);
          if (c === list[w].length) { deleting = true; timer = setTimeout(step, 2200); return; }
          timer = setTimeout(step, 70);
        }
      };
      timer = setTimeout(step, 2600);
    };
    document.addEventListener("languagechange", start);
    start();
  }

  // ── Compteurs ────────────────────────────────────────────
  const fmtNumber = (el, n) => {
    const dec = +(el.dataset.decimals || 0);
    const lang = document.documentElement.lang === "en" ? "en-US" : "fr-FR";
    let txt = n.toLocaleString(lang, { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: !!el.dataset.grouping || n >= 10000 });
    // « 85 % » en français, « 85% » en anglais
    const suf = el.dataset.suffix || "";
    el.innerHTML = txt + (suf.trim() === "%" ? (lang === "en-US" ? "%" : "\u00a0%") : suf);
  };
  const counterObserver = !reduceMotion && "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          counterObserver.unobserve(e.target);
          const el = e.target, target = +el.dataset.count, t0 = performance.now(), dur = 1400;
          const dec = +(el.dataset.decimals || 0), f = Math.pow(10, dec);
          const tick = (now) => {
            const p = Math.min((now - t0) / dur, 1);
            fmtNumber(el, Math.round(target * (1 - Math.pow(1 - p, 3)) * f) / f);
            if (p < 1) requestAnimationFrame(tick); else el.dataset.countDone = "1";
          };
          requestAnimationFrame(tick);
        });
      }, { threshold: 0.6 })
    : null;
  // Changement de langue : les compteurs déjà affichés reprennent le format de la langue
  document.addEventListener("languagechange", () => {
    document.querySelectorAll("[data-count-done]").forEach((el) => fmtNumber(el, +el.dataset.count));
  });
  function setupCounters(root = document) {
    root.querySelectorAll("[data-count]").forEach((el) => {
      if (el.dataset.countReady) return;
      el.dataset.countReady = "1";
      if (!counterObserver) { fmtNumber(el, +el.dataset.count); el.dataset.countDone = "1"; return; }
      fmtNumber(el, 0);
      counterObserver.observe(el);
    });
  }

  // ── Cartes 3D au survol ──────────────────────────────────
  function setupTilt(root = document) {
    if (reduceMotion || !finePointer) return;
    root.querySelectorAll(".feature-media, .card > a, .detail-cover, .pn-link").forEach((el) => {
      if (el.dataset.tilt !== undefined) return;
      el.dataset.tilt = "";
      el.classList.add("tilt");
      const max = el.matches(".card > a") ? 6 : 5;
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.setProperty("--rx", `${(0.5 - y) * max}deg`);
        el.style.setProperty("--ry", `${(x - 0.5) * max}deg`);
        el.style.setProperty("--gx", `${x * 100}%`);
        el.style.setProperty("--gy", `${y * 100}%`);
        el.classList.add("tilting");
      });
      el.addEventListener("pointerleave", () => {
        el.classList.remove("tilting");
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      });
    });
  }

  // ── Boutons magnétiques ──────────────────────────────────
  function setupMagnetic(root = document) {
    if (reduceMotion || !finePointer) return;
    root.querySelectorAll("[data-magnetic]").forEach((el) => {
      if (el.dataset.magneticReady) return;
      el.dataset.magneticReady = "1";
      el.addEventListener("pointermove", (e) => {
        if (el.disabled) return;
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${dx * 0.18}px, ${dy * 0.28}px)`;
      });
      el.addEventListener("pointerleave", () => { el.style.transform = ""; });
    });
  }

  // ── Bande de technologies : duplique la liste pour une boucle continue ──
  document.querySelectorAll(".marquee-track").forEach((track) => {
    [...track.children].forEach((li) => {
      const copy = li.cloneNode(true);
      copy.setAttribute("aria-hidden", "true");
      track.appendChild(copy);
    });
  });

  function refresh(root = document) {
    setupReveal(root);
    setupCounters(root);
    setupTilt(root);
    setupMagnetic(root);
  }

  window.portfolioFX = { refresh };
  refresh();
})();
