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
    const t = (key) => {
      const lang = document.documentElement.lang === "en" ? "en" : "fr";
      return (typeof translations !== "undefined" && translations[lang][key]) || "";
    };
    const emailRe = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const strip = (str) => str.normalize("NFD").replace(/[̀-ͯ]/g, "");
    const isGibberish = (str) => {
      // accents retirés (« ô » → « o ») pour que les noms accentués ne soient pas refusés
      const letters = strip(str).replace(/[^a-zA-Z]/g, "");
      return letters.length > 4 && /^[^aeiouy]+$/i.test(letters);
    };
    // Mots de remplissage typiques d'un essai : « test », « demo », « asdf »…
    const PLACEHOLDER = /^(test|tests|testing|tester|teste|essai|essais|demo|fake|faux|sample|example|exemple|asdf|qwerty|azerty|abc|abcd|aaa+|xxx+|zzz+|foo|bar|foobar|toto|tata|titi|null|none|nobody|anonymous|anonyme|user|email|mail|noreply|no-reply|name|nom|hello|hi|salut|bonjour)\d*$/i;
    const allPlaceholder = (str) => {
      const words = strip(str).toLowerCase().split(/[^a-z0-9-]+/).filter(Boolean);
      return words.length > 0 && words.every((w) => PLACEHOLDER.test(w) || /^(.)\1*$/.test(w));
    };
    // Domaines d'essai et adresses jetables
    const BLOCKED_DOMAINS = new Set(["example.com", "example.org", "example.net", "exemple.com", "exemple.fr", "test.com", "test.fr", "test.org", "domain.com", "domaine.com",
      "mailinator.com", "yopmail.com", "yopmail.fr", "yopmail.net", "guerrillamail.com", "guerrillamail.info", "sharklasers.com", "10minutemail.com", "temp-mail.org",
      "tempmail.com", "tempmail.net", "trashmail.com", "getnada.com", "maildrop.cc", "dispostable.com", "fakeinbox.com", "throwawaymail.com", "mohmal.com",
      "emailondeck.com", "mailnesia.com", "mintemail.com", "tempr.email", "discard.email", "mailpoof.com", "moakt.com", "emailfake.com", "burnermail.io",
      "inboxkitten.com", "mytemp.email", "tempinbox.com", "spamgourmet.com"]);
    // Fautes de frappe fréquentes → domaine proposé
    const TYPOS = { "gmial.com": "gmail.com", "gmai.com": "gmail.com", "gamil.com": "gmail.com", "gnail.com": "gmail.com", "gmal.com": "gmail.com",
      "gmaill.com": "gmail.com", "gmail.co": "gmail.com", "gmail.cm": "gmail.com", "gmail.con": "gmail.com", "gmail.fr": "gmail.com",
      "hotmial.com": "hotmail.com", "hotmal.com": "hotmail.com", "hotmail.co": "hotmail.com", "hotmail.con": "hotmail.com",
      "yaho.com": "yahoo.com", "yahooo.com": "yahoo.com", "yahoo.con": "yahoo.com", "outlok.com": "outlook.com", "outllok.com": "outlook.com", "outlook.con": "outlook.com" };

    // Vérification du domaine : a-t-il un serveur de messagerie (enregistrement MX) ?
    // Interroge le DNS public de Cloudflare. En cas de panne, on laisse passer.
    const domainState = {}; // domaine → "ok" | "bad" | "pending"
    const verifyDomain = async (domain) => {
      if (domainState[domain] && domainState[domain] !== "pending") return domainState[domain];
      domainState[domain] = "pending";
      // 1) Fonction du site, exécutée chez Cloudflare : rapide quelle que soit la connexion
      // 2) En secours, le DNS public de Cloudflare interrogé depuis le navigateur
      const getJson = async (url, headers = {}) => {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 8000);
        try {
          const r = await fetch(url, { headers, signal: ctrl.signal });
          return r.ok ? await r.json() : null;
        } finally { clearTimeout(timer); }
      };
      let state = "ok";
      try {
        const api = location.protocol.startsWith("http") ? await getJson(`/api/mx?domain=${encodeURIComponent(domain)}`).catch(() => null) : null;
        if (api && (api.state === "ok" || api.state === "bad")) {
          state = api.state;
        } else if (!api || api.state !== "unknown") {
          const ask = (type) => getJson(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(domain)}&type=${type}`, { Accept: "application/dns-json" });
          const mx = await ask("MX");
          if (mx && mx.Status === 3) state = "bad";                       // le domaine n'existe pas
          else if (mx && mx.Status === 0) {
            const hosts = (mx.Answer || []).filter((a) => a.type === 15).map((a) => a.data.trim());
            if (hosts.length && hosts.every((h) => h.split(/\s+/).pop() === ".")) state = "bad"; // « MX nul » : refuse le courrier
            else if (!hosts.length) {
              const a = await ask("A");                                    // sans MX, le courrier peut aller à l'adresse du domaine
              if (a && a.Status === 0 && !(a.Answer || []).some((x) => x.type === 1)) state = "bad";
            }
          }
        }
      } catch (_) { state = "ok"; }                                      // service injoignable : on ne bloque pas
      domainState[domain] = state;
      return state;
    };
    const emailDomain = () => (form.elements.email.value.trim().toLowerCase().split("@")[1] || "");

    // Renvoie la clé de traduction de l'erreur, ou "" si le champ est valide
    const rules = {
      fullname: (v) => {
        v = v.trim();
        if (!v) return "form_hint_required";
        if (strip(v).replace(/[^a-zA-Z]/g, "").length < 2 || isGibberish(v) || allPlaceholder(v)) return "form_hint_name";
        return "";
      },
      email: (v) => {
        v = v.trim().toLowerCase();
        if (!v) return "form_hint_required";
        if (!emailRe.test(v)) return "form_hint_email";
        const [local, domain] = v.split("@");
        if (TYPOS[domain]) return "form_hint_typo";
        if (BLOCKED_DOMAINS.has(domain) || /\.(test|example|invalid|localhost)$/.test(domain)) return "form_hint_email_test";
        if (allPlaceholder(local.replace(/[._+]/g, " ")) || isGibberish(local)) return "form_hint_email_test";
        // Gmail n'accepte pas d'identifiant de moins de 6 caractères (hors points)
        if (domainState[domain] === "bad") return "form_hint_domain";
        if ((domain === "gmail.com" || domain === "googlemail.com") && local.split("+")[0].replace(/\./g, "").length < 6) return "form_hint_gmail";
        return "";
      },
      message: (v) => {
        v = v.trim();
        if (!v) return "form_hint_required";
        if (v.length < 15 || v.split(/\s+/).length < 3 || allPlaceholder(v) || isGibberish(v)) return "form_hint_message";
        return "";
      }
    };
    const touched = new Set();
    const check = (showAll = false) => {
      let ok = true;
      for (const name of Object.keys(rules)) {
        const field = form.elements[name];
        const key = rules[name](field.value);
        if (key) ok = false;
        field.setCustomValidity(key ? "invalid" : "");
        const hint = form.querySelector(`[data-hint="${name}"]`);
        const show = key && (showAll || touched.has(name));
        field.setAttribute("aria-invalid", show ? "true" : "false");
        if (!hint) continue;
        if (!show) { hint.hidden = true; hint.textContent = ""; continue; }
        if (key === "form_hint_typo") {
          const [local, domain] = field.value.trim().toLowerCase().split("@");
          const fixed = `${local}@${TYPOS[domain]}`;
          hint.innerHTML = `${t("form_hint_typo")} <button type="button" class="hint-fix">${fixed}</button>`;
          hint.querySelector("button").addEventListener("click", () => { field.value = fixed; check(); field.focus(); });
        } else {
          hint.textContent = t(key).replace("{domain}", emailDomain());
        }
        hint.hidden = false;
      }
      btn.disabled = !ok;
      return ok;
    };
    let domainTimer;
    const checkDomainSoon = (delay) => {
      clearTimeout(domainTimer);
      domainTimer = setTimeout(async () => {
        const v = form.elements.email.value.trim().toLowerCase();
        if (!emailRe.test(v)) return;
        const d = v.split("@")[1];
        if (TYPOS[d] || BLOCKED_DOMAINS.has(d)) return;
        await verifyDomain(d);
        if (emailDomain() === d) check();
      }, delay);
    };
    form.elements.email.addEventListener("input", () => checkDomainSoon(700));
    form.elements.email.addEventListener("blur", () => checkDomainSoon(0));
    form.querySelectorAll("[data-form-input]").forEach((el) => {
      el.addEventListener("input", () => check());
      el.addEventListener("blur", () => { if (el.value.trim()) touched.add(el.name); check(); });
    });
    document.addEventListener("languagechange", () => check());

    // Envoi sans quitter la page
    const errorBox = form.querySelector("[data-form-error]");
    const label = form.querySelector("[data-form-label]");
    const success = document.querySelector("[data-form-success]");
    const showError = (kind = "network") => {
      errorBox.innerHTML = `${t(kind === "refused" ? "form_error_refused" : "form_error")} <a href="mailto:contact@devwithshanny.com">contact@devwithshanny.com</a>`;
      errorBox.hidden = false;
    };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      Object.keys(rules).forEach((n) => touched.add(n));
      if (emailRe.test(form.elements.email.value.trim())) {
        btn.disabled = true;
        label.textContent = t("form_checking");
        await verifyDomain(emailDomain());
        label.textContent = t("form_submit");
      }
      if (!check(true)) {
        form.querySelector('[aria-invalid="true"]')?.focus();
        return;
      }
      errorBox.hidden = true;
      btn.disabled = true;
      btn.classList.add("is-loading");
      label.textContent = t("form_sending");
      try {
        // 1) Fonction du site : vérifie, transmet et envoie l'accusé de réception
        // 2) Si elle est indisponible, envoi direct à Formspree (sans accusé)
        let res = null;
        if (location.protocol.startsWith("http")) {
          const payload = Object.fromEntries(new FormData(form));
          payload.lang = document.documentElement.lang === "en" ? "en" : "fr";
          res = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(payload)
          }).catch(() => null);
          if (res && res.status === 422) {
            // refus du serveur sur un champ : on l'indique sous le champ concerné
            const info = await res.json().catch(() => ({}));
            const field = form.elements[info.field];
            const hint = form.querySelector(`[data-hint="${info.field}"]`);
            if (field && hint && info.error) {
              if (info.error === "form_hint_domain") domainState[emailDomain()] = "bad";
              hint.textContent = t(info.error).replace("{domain}", emailDomain());
              hint.hidden = false;
              field.setAttribute("aria-invalid", "true");
              field.focus();
            }
            btn.disabled = false;
            return;
          }
          if (res && [404, 405, 503].includes(res.status)) res = null; // fonction absente ou Brevo indisponible : envoi direct
        }
        if (!res) {
          res = await fetch(form.action, {
            method: "POST",
            body: new FormData(form),
            headers: { Accept: "application/json" }
          });
        }
        if (!res.ok) {
          // le serveur a répondu mais refusé le message (configuration, anti-spam…)
          const err = new Error(`HTTP ${res.status}`);
          err.refused = true;
          throw err;
        }
        form.reset();
        form.hidden = true;
        success.hidden = false;
        success.focus();
      } catch (err) {
        showError(err.refused ? "refused" : "network");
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
      touched.clear();
      check();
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
