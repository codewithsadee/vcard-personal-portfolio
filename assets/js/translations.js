// Textes du site en français (fr) et en anglais (en).
// Chaque clé correspond à un attribut data-i18n dans index.html.
const translations = {
  fr: {
    skip: "Aller au contenu",
    menu: "Menu",
    nav_projects: "Projets",
    nav_experience: "Parcours",
    nav_skills: "Compétences",
    nav_contact: "Contact",
    cta_cv_short: "CV",

    hero_role: "Shanny Rahajarasony, ingénieur informatique Full-Stack & IA",
    hero_role_prefix: "Shanny Rahajarasony, ingénieur",
    typed_words: ["Full\u2011Stack", "mobile Flutter", "IA", "cloud & DevOps"],
    stat_projects: "projets présentés",
    stat_screens: "écrans Flutter livrés pour l'ISERP",
    stat_accuracy: "d'exactitude sur la prédiction du churn",
    stat_internships: "stages en entreprise",
    hero_title: "Je construis des applications web et mobiles de bout en bout, et j'y intègre l'IA quand elle sert le produit.",
    hero_lead: "Ingénieur informatique diplômé de l'ENI de Fianarantsoa en 2026. Je conçois l'API, l'interface et le déploiement avec Flutter, React, TypeScript, Node.js, Python, PostgreSQL, Docker, Kubernetes et Google Cloud, et j'intègre l'IA (GPT-4, Gemini, Claude) et l'IoT (ESP32, Arduino) quand le projet le demande.",
    hero_available: "Disponible pour un poste de développeur ou en freelance, à Fianarantsoa, Madagascar ou en full remote.",
    hero_location: "Fianarantsoa, Madagascar",
    cta_cv: "Télécharger mon CV",
    cta_contact: "Me contacter",

    projects_title: "Projets phares",
    projects_intro: "Cinq projets qui montrent comment je travaille, du besoin jusqu'à la mise en production.",
    see_case: "Voir le projet",
    try_demo: "Essayer la démo",
    video: "Vidéo",

    p_ketsa_ctx: "Stage de fin d'études et mémoire, VFTM, 2026",
    p_ketsa_sum: "Plateforme agricole pour les paysans de la Haute-Matsiatra : suivi des cultures, aide au diagnostic des maladies par photo, météo, marketplace et entraide, même avec une connexion intermittente.",
    p_ketsa_f1: "App Flutter hors connexion, API, administration et site vitrine réalisés seul",
    p_ketsa_f2: "Diagnostic par photo (Gemini, Pl@ntNet), 133 tests automatisés, 6 sprints Scrum",
    site_link: "Site de présentation",
    p_ecollecte_ctx: "Stage en entreprise, ISERP, 2024",
    p_ecollecte_sum: "Application mobile de collecte de données sur le terrain, avec son back-end, conçue et livrée seul pour l'ISERP.",
    p_ecollecte_f1: "47 écrans Flutter, 15 routes API, 12 tables",
    p_ecollecte_f2: "Projet mené seul, de la conception à la livraison",

    p_bg_ctx: "Projet personnel en production, 2026",
    p_bg_sum: "Suppression d'arrière-plan par IA, utilisable en ligne. Modèle ISNet avec alpha matting, API Flask en architecture hexagonale.",
    p_bg_f1: "En ligne sur Hugging Face Spaces, testable tout de suite",
    p_bg_f2: "Moins de 2 secondes par image, conteneurisé avec Docker et Gunicorn",

    p_autoplan_ctx: "Projet académique, ENI, 2026",
    p_autoplan_sum: "Génération automatique des emplois du temps de l'école à partir des contraintes de salles, d'enseignants et de groupes.",
    p_autoplan_f1: "Solveur CSP : AC-3, heuristiques MRV et Min-Conflicts",
    p_autoplan_f2: "Trois services : app Flutter, API Node.js, solveur FastAPI",

    p_gke_ctx: "Projet cloud, 2026",
    p_gke_sum: "Une application MERN complète déployée sur Google Kubernetes Engine, avec un déploiement automatisé et une mise à l'échelle automatique.",
    p_gke_f1: "Autoscaling HPA validé par un test de charge",
    p_gke_f2: "Script de déploiement et vérification de santé de l'API",

    more_projects: "Autres projets",
    p_hotel_sum: "Cinq processus BPMN orchestrés dans Bonita, services REST Node.js et réponses Messenger automatisées avec n8n.",
    p_churn_title: "Prédiction du churn télécom",
    p_churn_sum: "7\u00a0043 clients analysés. Random Forest à 85\u00a0% d'exactitude (AUC 0,86) et segmentation K-Means en trois profils de risque.",
    p_multi_title: "Plateforme multi-agents IA",
    p_multi_sum: "Quatre agents Python coordonnés par un superviseur : collecte web, résumé et traduction avec GPT-4, publication dans Notion.",
    p_irrig_title: "Irrigation intelligente multi-agents",
    p_irrig_sum: "Simulation de 30 capteurs IoT, d'irrigateurs et de météo dynamique sur 67 jours : 12,4\u00a0% d'eau économisée, score WUE de 10,85.",
    tag_sma: "Systèmes multi-agents",
    p_stock_title: "Gestion de produits",
    p_stock_sum: "Application mobile de gestion de stock avec statistiques, et son API Node.js/Express.",

    exp_title: "Expérience professionnelle",
    exp0_date: "Juin – oct. 2026",
    exp0_role: "Développeur Full-Stack, stage de fin d'études",
    exp0_desc: "Projet Ketsanova, en partenariat avec la VFTM, fédération paysanne de la Haute-Matsiatra : application mobile Flutter, API Node.js/TypeScript, administration et site vitrine React. Réalisé seul en Scrum, en mode hybride.",
    exp0_private: "Code source propriétaire de Ketsanova, non publié.",
    exp1_date: "Sept. – déc. 2024",
    exp1_role: "Développeur Full-Stack, stage",
    exp1_desc: "Conception et livraison, seul, de l'application E-Collecte : app mobile Flutter de collecte terrain (47 écrans, 11 providers) et API Node.js/TypeScript avec Express, Prisma et PostgreSQL.",
    exp2_date: "Sept. – nov. 2023",
    exp2_role: "Développeur web, stage",
    exp2_where: "Commune urbaine de Fianarantsoa",
    exp2_desc: "Création du site de gestion de l'urbanisme de la commune avec PHP et WordPress, en autonomie et en mode hybride.",

    edu_title: "Formation",
    edu1: "Diplôme d'ingénieur en informatique (niveau Master 2)",
    edu2: "Licence professionnelle en informatique",
    edu3: "Baccalauréat série D",
    cert_title: "Certifications et compétitions",
    cert1: "Monétisation d'applications et services digitaux",
    cert2: "Huawei ICT Competition, préliminaires réussies",
    cert3: "Hack ta 1ère carte électronique",
    see_cert: "Voir l'attestation",

    skills_title: "Compétences",
    sk_web: "Web et mobile",
    sk_back: "Back-end et bases de données",
    sk_lang: "Langages",
    sk_ai: "IA et data",
    sk_cloud: "Cloud et DevOps",
    sk_security: "Sécurité",
    sk_ratelimit: "Limitation du débit",
    sk_quality: "Qualité et méthodes",
    sk_iot: "IoT et systèmes embarqués",
    sk_bpm: "Automatisation",
    sk_spoken: "Langues",
    sk_spoken_val: "Français (courant, B2), anglais (A2)",

    gh_presentation: "Présentation sur GitHub",
    p_ecollecte_private: "Code source propriétaire de l'ISERP, non publié.",
    gh_title: "Sur GitHub",
    gh_intro: "Le code de mes projets personnels et académiques. Ketsanova et E-Collecte appartiennent à leurs clients et ne sont pas publiés.",
    gh_live: "Ces informations sont lues en direct depuis mon profil.",
    gh_cta: "Voir mon profil GitHub",
    contact_title: "Vous recrutez un développeur ? Écrivez-moi.",
    contact_lead: "Je réponds sous 24 heures. Vous pouvez aussi m'appeler, m'écrire ou réserver un créneau.",
    book_title: "Ou réservez directement un appel",
    book_15: "Premier échange",
    book_15_desc: "Faire connaissance et parler du poste",
    book_30: "Entretien",
    book_30_desc: "Entretien d'embauche ou échange technique",
    book_45: "Échange technique",
    book_45_desc: "Démo de projet et questions techniques",
    book_60: "Entretien complet",
    book_60_desc: "Entretien approfondi ou test technique",
    book_note: "En visio, confirmé immédiatement. Les créneaux s'affichent dans votre fuseau horaire.",
    hero_book: "Réserver un appel de 15 min",
    contact_email: "Email",
    contact_phone: "Téléphone",
    form_name_label: "Nom complet",
    form_email_label: "Adresse email",
    form_message_label: "Votre message",
    form_submit: "Envoyer le message",
    form_sending: "Envoi en cours…",
    form_checking: "Vérification de l'adresse…",
    form_success_title: "Message envoyé",
    form_success_text: "Merci ! Je vous réponds sous 24 heures à l'adresse que vous avez indiquée.",
    form_new: "Envoyer un autre message",
    form_error: "Le message n'est pas parti. Vérifiez votre connexion et réessayez, ou écrivez-moi directement à",
    form_error_refused: "Le message n'a pas pu être enregistré. Écrivez-moi directement à",
    form_hint_required: "Ce champ est obligatoire.",
    form_hint_name: "Indiquez votre vrai nom, pour que je sache à qui je réponds.",
    form_hint_email: "Cette adresse email n'est pas valide.",
    form_hint_email_test: "Cette adresse ressemble à une adresse de test ou jetable. Indiquez celle où je peux vous répondre.",
    form_hint_gmail: "Une adresse Gmail compte au moins 6 caractères avant le @. Vérifiez-la.",
    form_hint_domain: "Le domaine « {domain} » ne peut pas recevoir d'e-mails. Vérifiez l'adresse.",
    form_hint_typo: "Vouliez-vous dire",
    form_hint_message: "Écrivez quelques mots sur votre projet ou le poste (15 caractères minimum).",
    back_top: "Retour en haut",
    nf_title: "Cette page n'existe pas, ou plus.",
    nf_text: "Le lien est peut-être ancien ou mal copié. Tout le reste du portfolio est là :",
    nf_home: "Revenir à l'accueil",
    nf_projects: "Voir les projets",
    nf_hint: "Vous cherchez quelque chose de précis ? Appuyez sur",
    back_projects: "Tous les projets",
    detail_cta: "Ce projet vous parle ? Je peux faire la même chose pour votre équipe."
  },

  en: {
    skip: "Skip to content",
    menu: "Menu",
    nav_projects: "Projects",
    nav_experience: "Experience",
    nav_skills: "Skills",
    nav_contact: "Contact",
    cta_cv_short: "Resume",

    hero_role: "Shanny Rahajarasony, Full-Stack & AI software engineer",
    hero_role_prefix: "Shanny Rahajarasony,",
    typed_words: ["Full\u2011Stack engineer", "Flutter mobile engineer", "AI engineer", "cloud & DevOps engineer"],
    stat_projects: "projects showcased",
    stat_screens: "Flutter screens delivered for ISERP",
    stat_accuracy: "accuracy on churn prediction",
    stat_internships: "company internships",
    hero_title: "I build web and mobile apps end to end, and add AI where it actually serves the product.",
    hero_lead: "Software engineer, graduated from ENI Fianarantsoa in 2026. I build the API, the interface and the deployment with Flutter, React, TypeScript, Node.js, Python, PostgreSQL, Docker, Kubernetes and Google Cloud, and I add AI (GPT-4, Gemini, Claude) and IoT (ESP32, Arduino) when the project calls for it.",
    hero_available: "Available for a developer role or freelance work, on-site in Fianarantsoa, Madagascar or fully remote.",
    hero_location: "Fianarantsoa, Madagascar",
    cta_cv: "Download my resume",
    cta_contact: "Get in touch",

    projects_title: "Featured projects",
    projects_intro: "Five projects that show how I work, from the initial need to production.",
    see_case: "View project",
    try_demo: "Try the demo",
    video: "Video",

    p_ketsa_ctx: "Final-year internship and thesis, VFTM, 2026",
    p_ketsa_sum: "Farming platform for growers in Haute-Matsiatra: crop tracking, photo-based disease diagnosis support, weather, marketplace and peer support, even with an intermittent connection.",
    p_ketsa_f1: "Offline-ready Flutter app, API, admin platform and showcase website built solo",
    p_ketsa_f2: "Photo diagnosis (Gemini, Pl@ntNet), 133 automated tests, 6 Scrum sprints",
    site_link: "Showcase website",
    p_ecollecte_ctx: "Internship, ISERP, 2024",
    p_ecollecte_sum: "Mobile field data collection app and its back-end, designed and delivered on my own for ISERP.",
    p_ecollecte_f1: "47 Flutter screens, 15 API routes, 12 tables",
    p_ecollecte_f2: "Built solo, from design to delivery",

    p_bg_ctx: "Personal project in production, 2026",
    p_bg_sum: "AI background removal you can use online. ISNet model with alpha matting, Flask API built on a hexagonal architecture.",
    p_bg_f1: "Live on Hugging Face Spaces, ready to try",
    p_bg_f2: "Under 2 seconds per image, containerised with Docker and Gunicorn",

    p_autoplan_ctx: "Academic project, ENI, 2026",
    p_autoplan_sum: "Automatic timetable generation for the school, based on room, teacher and group constraints.",
    p_autoplan_f1: "CSP solver: AC-3, MRV heuristics and Min-Conflicts",
    p_autoplan_f2: "Three services: Flutter app, Node.js API, FastAPI solver",

    p_gke_ctx: "Cloud project, 2026",
    p_gke_sum: "A complete MERN application deployed on Google Kubernetes Engine, with automated deployment and autoscaling.",
    p_gke_f1: "HPA autoscaling validated with a load test",
    p_gke_f2: "Deployment script and API health checks",

    more_projects: "More projects",
    p_hotel_sum: "Five BPMN processes orchestrated in Bonita, Node.js REST services and automated Messenger replies with n8n.",
    p_churn_title: "Telecom churn prediction",
    p_churn_sum: "7,043 customers analysed. Random Forest at 85% accuracy (AUC 0.86) and K-Means segmentation into three risk profiles.",
    p_multi_title: "AI multi-agent platform",
    p_multi_sum: "Four Python agents coordinated by a supervisor: web scraping, GPT-4 summaries and translation, publishing to Notion.",
    p_irrig_title: "Smart irrigation multi-agent system",
    p_irrig_sum: "Simulation of 30 IoT sensors, irrigators and dynamic weather over 67 days: 12.4% water saved, WUE score of 10.85.",
    tag_sma: "Multi-agent systems",
    p_stock_title: "Product management",
    p_stock_sum: "Mobile stock management app with statistics, and its Node.js/Express API.",

    exp_title: "Work experience",
    exp0_date: "Jun. – Oct. 2026",
    exp0_role: "Full-Stack Developer, final-year internship",
    exp0_desc: "Ketsanova project, in partnership with VFTM, a farmers' federation in Haute-Matsiatra: Flutter mobile app, Node.js/TypeScript API, React admin platform and showcase website. Built solo with Scrum, in a hybrid setup.",
    exp0_private: "Source code owned by Ketsanova, not published.",
    exp1_date: "Sep. – Dec. 2024",
    exp1_role: "Full-Stack Developer, internship",
    exp1_desc: "Designed and delivered the E-Collecte app on my own: a Flutter field data collection app (47 screens, 11 providers) and a Node.js/TypeScript API with Express, Prisma and PostgreSQL.",
    exp2_date: "Sep. – Nov. 2023",
    exp2_role: "Web Developer, internship",
    exp2_where: "Fianarantsoa City Council",
    exp2_desc: "Built the city's urban planning management website with PHP and WordPress, working independently in a hybrid setup.",

    edu_title: "Education",
    edu1: "Engineering degree in Computer Science (Master's level)",
    edu2: "Professional Bachelor's in Computer Science",
    edu3: "Baccalaureate, science track (D)",
    cert_title: "Certifications and competitions",
    cert1: "App and digital service monetisation",
    cert2: "Huawei ICT Competition, passed preliminaries",
    cert3: "Build your first electronic board",
    see_cert: "View certificate",

    skills_title: "Skills",
    sk_web: "Web and mobile",
    sk_back: "Back-end and databases",
    sk_lang: "Languages",
    sk_ai: "AI and data",
    sk_cloud: "Cloud and DevOps",
    sk_security: "Security",
    sk_ratelimit: "Rate limiting",
    sk_quality: "Quality and methods",
    sk_iot: "IoT and embedded systems",
    sk_bpm: "Automation",
    sk_spoken: "Spoken languages",
    sk_spoken_val: "French (fluent, B2), English (A2)",

    gh_presentation: "Overview on GitHub",
    p_ecollecte_private: "Proprietary source code owned by ISERP, not published.",
    gh_title: "On GitHub",
    gh_intro: "The code of my personal and academic projects. Ketsanova and E-Collecte belong to their clients and aren't published.",
    gh_live: "This section is read live from my profile.",
    gh_cta: "View my GitHub profile",
    contact_title: "Hiring a developer? Let's talk.",
    contact_lead: "I reply within 24 hours. You can also call, email me or book a slot.",
    book_title: "Or book a call directly",
    book_15: "Intro call",
    book_15_desc: "Get to know each other and discuss the role",
    book_30: "Interview",
    book_30_desc: "Job interview or technical discussion",
    book_45: "Technical discussion",
    book_45_desc: "Project demo and technical questions",
    book_60: "Full interview",
    book_60_desc: "In-depth interview or technical test",
    book_note: "Video call, confirmed instantly. Slots are shown in your time zone.",
    hero_book: "Book a 15-min call",
    contact_email: "Email",
    contact_phone: "Phone",
    form_name_label: "Full name",
    form_email_label: "Email address",
    form_message_label: "Your message",
    form_submit: "Send message",
    form_sending: "Sending…",
    form_checking: "Checking your address…",
    form_success_title: "Message sent",
    form_success_text: "Thank you! I'll reply within 24 hours to the address you provided.",
    form_new: "Send another message",
    form_error: "Your message wasn't sent. Check your connection and try again, or email me directly at",
    form_error_refused: "Your message couldn't be saved. Email me directly at",
    form_hint_required: "This field is required.",
    form_hint_name: "Please enter your real name, so I know who I'm replying to.",
    form_hint_email: "This email address isn't valid.",
    form_hint_email_test: "This looks like a test or disposable address. Please enter one where I can reply to you.",
    form_hint_gmail: "Gmail addresses have at least 6 characters before the @. Please check it.",
    form_hint_domain: "The domain \"{domain}\" can't receive email. Please check the address.",
    form_hint_typo: "Did you mean",
    form_hint_message: "Write a few words about your project or the role (at least 15 characters).",
    back_top: "Back to top",
    nf_title: "This page doesn't exist, or no longer does.",
    nf_text: "The link may be old or mistyped. Everything else in the portfolio is right here:",
    nf_home: "Back to home",
    nf_projects: "See the projects",
    nf_hint: "Looking for something specific? Press",
    back_projects: "All projects",
    detail_cta: "Like this project? I can build the same kind of thing for your team."
  }
};

const pageMeta = {
  fr: { title: "Shanny RAHAJARASONY — Ingénieur informatique, Full-Stack & IA" },
  en: { title: "Shanny RAHAJARASONY — Software Engineer, Full-Stack & AI" }
};

// Langue demandée dans l'adresse (?lang=en) : prioritaire, et indexable par Google
const urlLang = (() => {
  const l = new URLSearchParams(location.search).get("lang");
  return l === "en" || l === "fr" ? l : null;
})();

// Garde l'adresse, l'URL canonique et les balises de partage en accord avec la langue
function syncLanguageUrl(lang) {
  try {
    const url = new URL(location.href);
    if (lang === "en") url.searchParams.set("lang", "en"); else url.searchParams.delete("lang");
    if (url.href !== location.href) history.replaceState(history.state, "", url);
  } catch (e) { /* adresse locale (file://) : rien à faire */ }
  const canonical = document.querySelector('link[rel="canonical"][data-base]');
  if (canonical) {
    const base = canonical.dataset.base;
    canonical.href = lang === "en" ? base + (base.includes("?") ? "&" : "?") + "lang=en" : base;
    const og = document.querySelector('meta[property="og:url"]');
    if (og) og.setAttribute("content", canonical.href);
  }
  const loc = document.querySelector('meta[property="og:locale"]');
  if (loc) loc.setAttribute("content", lang === "en" ? "en_US" : "fr_FR");
}

function setLanguage(lang) {
  if (!translations[lang]) lang = "fr";
  document.documentElement.lang = lang;
  if (document.getElementById("top")) document.title = pageMeta[lang].title; // accueil seulement

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const text = translations[lang][el.dataset.i18n];
    if (typeof text !== "string") return;
    if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") el.placeholder = text;
    else el.textContent = text;
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const text = translations[lang][el.dataset.i18nAria];
    if (text) el.setAttribute("aria-label", text);
  });

  syncLanguageUrl(lang);
  document.dispatchEvent(new CustomEvent("languagechange", { detail: lang }));

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const on = btn.dataset.lang === lang;
    btn.classList.toggle("active", on);
    btn.setAttribute("aria-pressed", on);
  });

  try { localStorage.setItem("portfolio_lang", lang); } catch (e) { /* stockage indisponible */ }
}

document.addEventListener("DOMContentLoaded", () => {
  let saved = null;
  try { saved = localStorage.getItem("portfolio_lang"); } catch (e) { /* ignore */ }
  const preferred = urlLang || saved || navigator.language || "fr";
  setLanguage(preferred.startsWith("en") ? "en" : "fr");

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });
});
