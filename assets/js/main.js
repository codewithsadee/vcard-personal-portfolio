// Comportements de la page d'accueil : menu mobile, en-tête, lien actif,
// anciens liens ?tab=..., validation du formulaire, année du pied de page.

(() => {
  const header = document.querySelector("[data-header]");
  const nav = document.querySelector("[data-nav]");
  const toggle = document.querySelector("[data-menu-toggle]");

  // ── Menu mobile ───────────────────────────────────────────
  const closeMenu = () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  };
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });

  // ── Bordure de l'en-tête au défilement ────────────────────
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // ── Lien de navigation actif selon la section visible ─────
  const links = [...nav.querySelectorAll("a")];
  const sections = links
    .map((a) => a.getAttribute("href"))
    .filter((h) => h.startsWith("#"))
    .map((h) => document.querySelector(h))
    .filter(Boolean);
  if (sections.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => a.classList.toggle("current", a.getAttribute("href") === "#" + entry.target.id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => io.observe(s));
  }

  // ── Compatibilité avec les anciens liens (?tab=portfolio, etc.) ──
  const oldTabs = { about: "top", resume: "parcours", portfolio: "projets", certifications: "parcours", contact: "contact" };
  const tab = new URLSearchParams(location.search).get("tab");
  if (tab && oldTabs[tab]) {
    const target = document.getElementById(oldTabs[tab]);
    if (target) window.addEventListener("load", () => target.scrollIntoView());
  }

  // ── Formulaire de contact (validation anti-spam) ──────────
  const form = document.querySelector("[data-form]");
  const btn = document.querySelector("[data-form-btn]");
  if (form && btn) {
    const emailRe = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const isGibberish = (str) => {
      // accents retirés (« ô » → « o ») pour que les noms accentués ne soient pas refusés
      const letters = str.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-zA-Z]/g, "");
      return letters.length > 4 && /^[^aeiouy]+$/i.test(letters);
    };
    const check = () => {
      const { fullname, email, message } = form.elements;
      email.setCustomValidity(email.value && (!emailRe.test(email.value) || isGibberish(email.value.split("@")[0])) ? "invalid" : "");
      fullname.setCustomValidity(fullname.value && isGibberish(fullname.value) ? "invalid" : "");
      message.setCustomValidity(message.value && isGibberish(message.value) ? "invalid" : "");
      btn.disabled = !form.checkValidity();
    };
    form.querySelectorAll("[data-form-input]").forEach((el) => el.addEventListener("input", check));

    // Envoi sans quitter la page
    const errorBox = form.querySelector("[data-form-error]");
    const label = form.querySelector("[data-form-label]");
    const success = document.querySelector("[data-form-success]");
    const t = (key) => {
      const lang = document.documentElement.lang === "en" ? "en" : "fr";
      return (typeof translations !== "undefined" && translations[lang][key]) || "";
    };
    const showError = () => {
      errorBox.innerHTML = `${t("form_error")} <a href="mailto:contact@devwithshanny.com">contact@devwithshanny.com</a>`;
      errorBox.hidden = false;
    };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      check();
      if (!form.checkValidity()) return;
      errorBox.hidden = true;
      btn.disabled = true;
      btn.classList.add("is-loading");
      label.textContent = t("form_sending");
      try {
        const res = await fetch(form.action, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" }
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        form.reset();
        form.hidden = true;
        success.hidden = false;
        success.focus();
      } catch (err) {
        showError();
        btn.disabled = false;
      } finally {
        btn.classList.remove("is-loading");
        label.textContent = t("form_submit");
      }
    });

    document.querySelector("[data-form-reset]")?.addEventListener("click", () => {
      success.hidden = true;
      form.hidden = false;
      btn.disabled = true;
      form.elements.fullname.focus();
    });
  }

  // ── Lien WhatsApp : message pré-rempli dans la langue du site ──
  const wa = document.querySelector("[data-whatsapp]");
  const setWa = () => {
    if (!wa) return;
    const msg = document.documentElement.lang === "en"
      ? "Hello Shanny, I'm reaching out from your portfolio."
      : "Bonjour Shanny, je vous contacte depuis votre portfolio.";
    wa.href = "https://wa.me/261336174483?text=" + encodeURIComponent(msg);
  };
  setWa();
  document.addEventListener("languagechange", setWa);

  // ── Année courante ────────────────────────────────────────
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();
})();
