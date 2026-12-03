// Résumé « étude de cas » affiché en haut de chaque page projet.
// Quatre questions auxquelles un recruteur veut une réponse en 15 secondes.
const caseStudies = {
  "ketsanova": {
    fr: {
      problem: "Les exploitants de la VFTM, fédération paysanne de la Haute-Matsiatra, doivent suivre leurs cultures, repérer les maladies et accéder à l'information agronomique malgré une connexion intermittente.",
      solution: "Une plateforme complète : app Flutter qui fonctionne hors connexion (SQLite et file d'actions), aide au diagnostic par photo (Gemini, Pl@ntNet), météo, conseils, suivi IoT, marketplace et espace communautaire, avec une API Node.js/TypeScript/PostgreSQL, une administration et un site vitrine en React.",
      role: "Stage de fin d'études et mémoire de Master 2. Réalisé seul, en Scrum (6 sprints de juin à octobre 2026) : app mobile, API, administration, site vitrine et programme du capteur IoT.",
      result: "Plateforme en ligne (API sur Render, APK téléchargeable) avec 35 écrans mobiles et 133 tests automatisés en intégration continue. Le paiement Mobile Money et les mesures des capteurs restent simulés à ce stade."
    },
    en: {
      problem: "Farmers in VFTM, a farmers' federation in Haute-Matsiatra, need to track their crops, spot diseases and access agronomic information despite an intermittent connection.",
      solution: "A complete platform: a Flutter app that works offline (SQLite and an action queue), photo-based diagnosis support (Gemini, Pl@ntNet), weather, advice, IoT monitoring, a marketplace and a community space, backed by a Node.js/TypeScript/PostgreSQL API, an admin platform and a React showcase website.",
      role: "Final-year internship and Master's thesis. Built solo with Scrum (6 sprints from June to October 2026): mobile app, API, admin platform, showcase website and IoT sensor firmware.",
      result: "A live platform (API on Render, downloadable APK) with 35 mobile screens and 133 automated tests in continuous integration. Mobile Money payment and sensor readings are still simulated at this stage."
    }
  },
  "e-collecte": {
    fr: {
      problem: "Les enquêteurs de l'ISERP collectent des données sur le terrain, souvent sans connexion fiable.",
      solution: "Une app Flutter offline-first (SQLite en local, synchronisation automatique au retour du réseau), une API Node.js/TypeScript avec Express, Prisma et PostgreSQL, une authentification JWT, la géolocalisation et des statistiques.",
      role: "Stage. Projet réalisé seul, de la conception à la livraison.",
      result: "47 écrans, 15 routes API et 12 tables livrés. L'application reste utilisable même hors connexion."
    },
    en: {
      problem: "ISERP field agents collect survey data on the ground, often without a reliable connection.",
      solution: "An offline-first Flutter app (local SQLite, automatic sync when the network comes back), a Node.js/TypeScript API with Express, Prisma and PostgreSQL, JWT authentication, geolocation and statistics.",
      role: "Internship. Built solo, from design to delivery.",
      result: "47 screens, 15 API routes and 12 tables delivered. The app keeps working offline."
    }
  },
  "bg-remover": {
    fr: {
      problem: "Détourer une photo proprement demande un logiciel payant ou beaucoup de temps de retouche.",
      solution: "Le modèle IA ISNet (rembg) avec alpha matting et post-traitement NumPy, une API Flask en architecture hexagonale, et une interface web avec glisser-déposer, gomme de retouche et changement de fond en direct.",
      role: "Projet personnel réalisé seul, du modèle jusqu'au déploiement Docker sur Hugging Face Spaces.",
      result: "Une application en ligne et gratuite qui traite une image en moins de 2 secondes, avec export PNG transparent, JPEG ou SVG."
    },
    en: {
      problem: "Cleanly removing a photo's background takes paid software or a lot of manual retouching.",
      solution: "The ISNet AI model (rembg) with alpha matting and NumPy post-processing, a Flask API built on a hexagonal architecture, and a web interface with drag and drop, an eraser tool and live background changes.",
      role: "Personal project built solo, from the model to Docker deployment on Hugging Face Spaces.",
      result: "A free live web app that processes an image in under 2 seconds, with transparent PNG, JPEG or SVG export."
    }
  },
  "autoplan": {
    fr: {
      problem: "À l'ENI, les emplois du temps se font à la main, ce qui prend du temps et crée des conflits de salles, d'enseignants et de groupes.",
      solution: "Un solveur de contraintes (CSP : AC-3, heuristiques MRV et degré, Min-Conflicts) en microservice FastAPI, une API Node.js/Express/Prisma pour gérer enseignants, salles, groupes et matières, et une app Flutter pour lancer la génération et consulter les plannings.",
      role: "Projet réalisé seul : conception, architecture des trois services et développement complet.",
      result: "Des emplois du temps générés automatiquement, qui respectent toutes les contraintes saisies."
    },
    en: {
      problem: "At ENI, timetables are built by hand, which takes time and causes room, teacher and group conflicts.",
      solution: "A constraint solver (CSP: AC-3, MRV and degree heuristics, Min-Conflicts) as a FastAPI microservice, a Node.js/Express/Prisma API to manage teachers, rooms, groups and subjects, and a Flutter app to run the generation and browse schedules.",
      role: "Built solo: design, architecture of the three services and full development.",
      result: "Timetables generated automatically, respecting every constraint entered."
    }
  },
  "gke-mern": {
    fr: {
      problem: "Une application doit tenir la charge quand le trafic augmente, sans intervention manuelle.",
      solution: "Une stack MERN conteneurisée (build Docker multi-stage), déployée sur Kubernetes en local (Minikube) puis sur Google Kubernetes Engine, avec sondes de santé et autoscaling HPA de 2 à 10 pods.",
      role: "Projet réalisé seul : conteneurisation, manifestes Kubernetes, scripts de déploiement et tests de charge.",
      result: "L'autoscaling se déclenche sous charge, validé par un test Apache Benchmark allant jusqu'à 10 000 requêtes."
    },
    en: {
      problem: "An application has to handle traffic spikes without anyone stepping in.",
      solution: "A containerised MERN stack (multi-stage Docker builds), deployed on Kubernetes locally (Minikube) and then on Google Kubernetes Engine, with health probes and HPA autoscaling from 2 to 10 pods.",
      role: "Built solo: containerisation, Kubernetes manifests, deployment scripts and load tests.",
      result: "Autoscaling kicks in under load, validated with an Apache Benchmark test of up to 10,000 requests."
    }
  },
  "hotel-bpm": {
    fr: {
      problem: "Dans un hôtel-restaurant, réservations, factures, ménage et stocks sont gérés séparément, d'où des oublis et des erreurs.",
      solution: "7 microservices Node.js/Express/Prisma, 5 processus BPMN modélisés, un tableau de bord React et des automatisations n8n pour Facebook Messenger, le tout sous Docker.",
      role: "Projet réalisé seul : modélisation BPMN, architecture SOA, back-end, front-end et automatisation.",
      result: "Une chaîne entièrement automatisée, de la réservation à la facture, puis au ménage et au réapprovisionnement, jusqu'à la remise en vente de la chambre."
    },
    en: {
      problem: "In a hotel-restaurant, bookings, invoices, housekeeping and stock are handled separately, which leads to oversights and errors.",
      solution: "7 Node.js/Express/Prisma microservices, 5 modelled BPMN processes, a React dashboard and n8n automations for Facebook Messenger, all running on Docker.",
      role: "Built solo: BPMN modelling, SOA architecture, back-end, front-end and automation.",
      result: "A fully automated chain, from booking to invoice, then housekeeping and restocking, until the room is back on sale."
    }
  },
  "churn": {
    fr: {
      problem: "Un opérateur télécom perd des clients sans savoir lesquels risquent de partir.",
      solution: "Un workflow KNIME complet : nettoyage et normalisation des données de 7 043 clients, Decision Tree et Random Forest pour prédire, K-Means pour segmenter, puis export Excel des résultats.",
      role: "Projet réalisé seul, dans le cadre du module Systèmes d'information décisionnels à l'ENI.",
      result: "Un Random Forest à 85 % de précision (AUC 0,86), et trois profils de clients pour cibler les actions de fidélisation."
    },
    en: {
      problem: "A telecom operator is losing customers without knowing which ones are likely to leave.",
      solution: "A complete KNIME workflow: cleaning and normalising data for 7,043 customers, Decision Tree and Random Forest to predict, K-Means to segment, then an Excel export of the results.",
      role: "Built solo, as part of the Decision Support Systems course at ENI.",
      result: "A Random Forest at 85% accuracy (AUC 0.86), plus three customer profiles to target retention efforts."
    }
  },
  "multi-agent": {
    fr: {
      problem: "Suivre l'actualité demande de lire, résumer, traduire et archiver de nombreux articles à la main.",
      solution: "Quatre agents Python (collecte, résumé avec GPT-4, traduction avec GPT-4, publication dans Notion) coordonnés par un superviseur, avec relance automatique en cas d'échec et rapport de traitement.",
      role: "Projet d'équipe. Lead développeur : conception de l'architecture multi-agents, répartition des tâches entre les membres de l'équipe et développement.",
      result: "Une chaîne entièrement automatisée, de l'URL de l'article jusqu'à la page Notion, en 8 langues, déployable avec Docker."
    },
    en: {
      problem: "Keeping up with the news means reading, summarising, translating and filing many articles by hand.",
      solution: "Four Python agents (scraping, GPT-4 summaries, GPT-4 translation, Notion publishing) coordinated by a supervisor, with automatic retries on failure and a processing report.",
      role: "Team project. Lead developer: designed the multi-agent architecture, split the work across the team and contributed to development.",
      result: "A fully automated pipeline from article URL to Notion page, in 8 languages, deployable with Docker."
    }
  },
  "irrigation": {
    fr: {
      problem: "Arroser en continu gaspille l'eau, et arroser trop peu met les cultures en stress hydrique.",
      solution: "Une simulation multi-agents sous NetLogo : 30 capteurs IoT avec batterie solaire, des irrigateurs, un sol et une météo dynamiques, et un moteur de décision à hystérésis (seuils à 30 % et 70 %).",
      role: "Projet réalisé seul, dans le cadre du module Intelligence artificielle et systèmes multi-agents.",
      result: "Sur 67 jours simulés : 12,4 % d'eau économisée par rapport à un arrosage continu, un score WUE de 10,85 (objectif : 1,5) et quasiment aucun stress hydrique."
    },
    en: {
      problem: "Continuous watering wastes water, and too little watering puts crops under water stress.",
      solution: "A NetLogo multi-agent simulation: 30 solar-powered IoT sensors, irrigators, dynamic soil and weather, and a decision engine with hysteresis (30% and 70% thresholds).",
      role: "Built solo, as part of the Artificial Intelligence and Multi-Agent Systems course.",
      result: "Over 67 simulated days: 12.4% less water than continuous watering, a WUE score of 10.85 (target: 1.5) and almost no water stress."
    }
  },
  "gestion-produits": {
    fr: {
      problem: "Suivre un stock de produits et sa valeur depuis son téléphone, sans passer par un tableur.",
      solution: "Une app React Native (Expo) avec ajout, modification et suppression de produits, calcul automatique des montants, statistiques min, max et total, et graphiques, connectée à une API Node.js/Express et PostgreSQL.",
      role: "Projet réalisé seul : application mobile et API.",
      result: "Une application complète : catalogue, statistiques en temps réel et synchronisation par simple glissement vers le bas."
    },
    en: {
      problem: "Tracking product stock and its value from a phone, without a spreadsheet.",
      solution: "A React Native (Expo) app to add, edit and delete products, with automatic amount calculation, min, max and total statistics, and charts, backed by a Node.js/Express API and PostgreSQL.",
      role: "Built solo: mobile app and API.",
      result: "A complete app: catalogue, real-time statistics and pull-to-refresh sync."
    }
  }
};
