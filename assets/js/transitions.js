// Transitions fluides entre les pages (View Transitions entre documents).
// Quand on ouvre un projet, son titre se transforme en grand titre de la page
// de détail pendant que la page glisse ; au retour, il reprend sa place.
// Navigateurs sans prise en charge : navigation normale, rien ne casse.
(() => {
  const pathOf = (url) => new URL(url, location.href).pathname;
  const isDetail = (url) => url && (/\/projets\/[a-z0-9-]+\/?$/.test(pathOf(url)) || pathOf(url).endsWith("project-details.html"));
  const idOf = (url) => (pathOf(url).match(/\/projets\/([a-z0-9-]+)/) || [])[1] || new URL(url, location.href).searchParams.get("id");

  // Éléments d'un projet dans la page d'accueil ou dans « précédent / suivant »
  const linkSel = (id) => `a[href="projets/${id}"]`;
  const titleFor = (id) => {
    const link = [...document.querySelectorAll(linkSel(id))];
    for (const a of link) {
      const t = a.matches("h3 a") ? a : a.querySelector("h4, .pn-title");
      if (t) return t;
    }
    return null;
  };

  // Part visible d'un élément dans la fenêtre (0 à 1)
  const visible = (el) => {
    if (!el) return 0;
    const r = el.getBoundingClientRect();
    if (!r.height) return 0;
    const v = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0);
    return Math.max(0, v) / r.height;
  };

  async function morph(viewTransition, pairs) {
    const tagged = pairs.filter(([el]) => el);
    tagged.forEach(([el, name]) => { el.style.viewTransitionName = name; });
    await viewTransition.finished.catch(() => {});
    tagged.forEach(([el]) => { el.style.viewTransitionName = ""; });
  }

  // Page que l'on quitte
  addEventListener("pageswap", (e) => {
    if (!e.viewTransition || !e.activation) return;
    const to = e.activation.entry.url;
    if (isDetail(to)) {
      const id = idOf(to);
      const title = titleFor(id);
      morph(e.viewTransition, [
        [visible(title) > 0.5 ? title : null, "project-title"]
      ]);
    } else if (isDetail(location.href)) {
      const title = document.querySelector(".detail-title");
      morph(e.viewTransition, [
        [visible(title) > 0.5 ? title : null, "project-title"]
      ]);
    }
  });

  // Page qui arrive
  addEventListener("pagereveal", (e) => {
    if (!e.viewTransition) return;
    const from = window.navigation && navigation.activation && navigation.activation.from
      ? navigation.activation.from.url : document.referrer;

    if (isDetail(location.href)) {
      morph(e.viewTransition, [
        [document.querySelector(".detail-title"), "project-title"]
      ]);
    } else if (from && isDetail(from)) {
      const id = idOf(from);
      const title = titleFor(id);
      // le bloc doit être visible tout de suite, sans son animation d'apparition
      const block = title && title.closest("[data-reveal]");
      if (block) {
        block.classList.add("no-anim", "is-in");
        requestAnimationFrame(() => requestAnimationFrame(() => block.classList.remove("no-anim")));
      }
      morph(e.viewTransition, [
        [visible(title) > 0.5 ? title : null, "project-title"]
      ]);
    }
  });
})();
