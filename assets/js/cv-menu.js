// Choix de la langue du CV : chaque bouton [data-cv] ouvre un petit menu
// « Français / English ». Sans JavaScript, le lien télécharge le CV français.
(() => {
  const FILES = {
    fr: "./assets/cv/CV_Shanny_Rahajarasony.pdf",
    en: "./assets/cv/CV_Shanny_Rahajarasony_EN.pdf"
  };
  const T = {
    fr: { title: "Choisir la langue du CV", meta: "PDF, 1 page" },
    en: { title: "Choose the resume language", meta: "PDF, 1 page" }
  };
  const lang = () => (document.documentElement.lang === "en" ? "en" : "fr");

  const menu = document.createElement("div");
  menu.className = "cv-menu";
  menu.setAttribute("role", "menu");
  menu.hidden = true;
  document.body.appendChild(menu);

  let opener = null;

  function render() {
    const t = T[lang()];
    menu.setAttribute("aria-label", t.title);
    menu.innerHTML = `
      <p class="cv-menu-title">${t.title}</p>
      <a role="menuitem" href="${FILES.fr}" download lang="fr"><span class="cv-flag">FR</span><span><strong>Français</strong><small>${t.meta}</small></span></a>
      <a role="menuitem" href="${FILES.en}" download lang="en"><span class="cv-flag">EN</span><span><strong>English</strong><small>${t.meta}</small></span></a>`;
    menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => close(false)));
  }

  function place(btn) {
    const r = btn.getBoundingClientRect();
    const w = menu.offsetWidth, h = menu.offsetHeight;
    let left = Math.min(Math.max(8, r.right - w), innerWidth - w - 8);
    let top = r.bottom + 8;
    if (top + h > innerHeight - 8) top = Math.max(8, r.top - h - 8); // pas de place dessous : au-dessus
    menu.style.left = `${left}px`;
    menu.style.top = `${top}px`;
  }

  function open(btn) {
    if (opener === btn && !menu.hidden) return close();
    close(false);
    opener = btn;
    render();
    menu.hidden = false;
    place(btn);
    btn.setAttribute("aria-expanded", "true");
    requestAnimationFrame(() => menu.classList.add("visible"));
    // focus sur la langue du site
    menu.querySelector(`a[lang="${lang()}"]`).focus();
  }

  function close(restore = true) {
    if (menu.hidden) return;
    menu.hidden = true;
    menu.classList.remove("visible");
    if (opener) {
      opener.setAttribute("aria-expanded", "false");
      if (restore) opener.focus();
    }
    opener = null;
  }

  document.querySelectorAll("[data-cv]").forEach((btn) => {
    btn.addEventListener("click", (e) => { e.preventDefault(); open(btn); });
  });

  document.addEventListener("click", (e) => {
    if (!menu.hidden && !menu.contains(e.target) && !e.target.closest("[data-cv]")) close(false);
  });
  document.addEventListener("keydown", (e) => {
    if (menu.hidden) return;
    const items = [...menu.querySelectorAll("a")];
    const i = items.indexOf(document.activeElement);
    if (e.key === "Escape") { e.preventDefault(); close(); }
    else if (e.key === "ArrowDown") { e.preventDefault(); items[(i + 1) % items.length].focus(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
    else if (e.key === "Tab") close(false);
  });
  addEventListener("resize", () => close(false));
  addEventListener("scroll", () => { if (opener) place(opener); }, { passive: true });
  document.addEventListener("languagechange", () => { if (!menu.hidden) render(); });
})();
