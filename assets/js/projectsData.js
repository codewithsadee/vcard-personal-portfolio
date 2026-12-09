const projectsData = {
  "ketsanova": {
    title: "Ketsanova",
    title_en: "Ketsanova",
    category: "Full-Stack & IA",
    category_en: "Full-Stack & AI",
    image: "./assets/images/capture-ketsanova/miniature.webp",
    github: "",
    demo: "",
    site: "https://ketsanova-app.devwithshanny.com",
    youtube: "",
    screenshots: [
      { src: "./assets/images/capture-ketsanova/tableau-de-bord.webp", caption: "Accueil et tableau de bord", caption_en: "Home and dashboard", class: "mobile" },
      { src: "./assets/images/capture-ketsanova/plant-doctor-1.webp", caption: "Docteur des plantes IA", caption_en: "AI Plant Doctor", class: "mobile" },
      { src: "./assets/images/capture-ketsanova/plant-doctor-2.webp", caption: "Photo de la feuille à analyser", caption_en: "Leaf photo to analyse", class: "mobile" },
      { src: "./assets/images/capture-ketsanova/diagnostique-plante.webp", caption: "Diagnostic et conseils d'experts", caption_en: "Diagnosis and expert advice", class: "mobile" },
      { src: "./assets/images/capture-ketsanova/historique-diagnostique-plante.webp", caption: "Historique des diagnostics", caption_en: "Diagnosis history", class: "mobile" },
      { src: "./assets/images/capture-ketsanova/tableau-de-bord-iot.webp", caption: "Tableau de bord IoT en temps réel", caption_en: "Real-time IoT dashboard", class: "mobile" },
      { src: "./assets/images/capture-ketsanova/tableau-de-bord-iot-2.webp", caption: "Tendances et alertes IoT", caption_en: "IoT trends and alerts", class: "mobile" },
      { src: "./assets/images/capture-ketsanova/prevision-meteo.webp", caption: "Météo agricole sur 5 jours", caption_en: "5-day farm weather", class: "mobile" },
      { src: "./assets/images/capture-ketsanova/ketsanova-market.webp", caption: "Ketsanova Market : prix du marché", caption_en: "Ketsanova Market: market prices", class: "mobile" },
      { src: "./assets/images/capture-ketsanova/kalendrie.webp", caption: "Calendrier cultural", caption_en: "Crop calendar", class: "mobile" },
      { src: "./assets/images/capture-ketsanova/suivie-des-cultures.webp", caption: "Suivi des cultures", caption_en: "Crop tracking", class: "mobile" },
      { src: "./assets/images/capture-ketsanova/forum.webp", caption: "Espace communautaire", caption_en: "Community space", class: "mobile" },
      { src: "./assets/images/capture-ketsanova/message-prive.webp", caption: "Messagerie", caption_en: "Messaging", class: "mobile" },
      { src: "./assets/images/capture-ketsanova/menu-lateral.webp", caption: "Menu principal", caption_en: "Main menu", class: "mobile" },
      { src: "./assets/images/capture-ketsanova/page-de-connexion.webp", caption: "Connexion", caption_en: "Sign in", class: "mobile" },
      { src: "./assets/images/capture-ketsanova/page-d-inscription.webp", caption: "Création de compte", caption_en: "Sign up", class: "mobile" },
      { src: "./assets/images/capture-ketsanova/demande-d-autorisation-de-localisation.webp", caption: "Autorisation de localisation", caption_en: "Location permission", class: "mobile" }
    ],
    desc_fr: `<h3>Vue d'ensemble</h3>
<p><strong>Ketsanova</strong> est une plateforme numérique agricole conçue en partenariat avec la <strong>VFTM</strong>, fédération paysanne de la région Haute-Matsiatra. Elle aide les exploitants à suivre leurs cultures, à repérer les maladies et à accéder à l'information agronomique, même avec une connexion intermittente.</p>
<p>Projet de mon stage de fin d'études et de mon mémoire de Master 2, mené seul en méthode Agile Scrum : six sprints du 1er juin au 30 octobre 2026. La plateforme comprend une application mobile, une API, une plateforme d'administration et un site vitrine.</p>

<h3>Fonctionnalités principales</h3>
<ul>
  <li><strong>Suivi des cultures et calendrier</strong> : parcelles, étapes de chaque culture, tâches agricoles planifiées et rappels des retards.</li>
  <li><strong>Aide au diagnostic par photo</strong> : l'exploitant photographie une feuille et obtient un diagnostic avec un niveau de confiance et des conseils de traitement. L'historique reste consultable hors connexion.</li>
  <li><strong>Météo et fiches de conseils</strong> : prévisions à 5 jours (OpenWeather) avec alertes, et fiches agronomiques classées par catégories.</li>
  <li><strong>Suivi IoT</strong> : tableau de bord des capteurs (humidité du sol, température) avec alertes au propriétaire. Le programme du capteur est validé en simulation, les mesures sont encore simulées.</li>
  <li><strong>Marketplace</strong> : annonces de produits, commandes et prix des marchés locaux. Le paiement Mobile Money (MVola, Orange Money, Airtel Money) est préparé en mode simulation.</li>
  <li><strong>Espace communautaire</strong> : forum de questions avec votes et étiquettes, messagerie privée et groupes en temps réel, abonnements et notifications.</li>
</ul>

<h3>Aide au diagnostic : la chaîne de secours</h3>
<p>Pour qu'un diagnostic aboutisse même quand un service externe est indisponible, l'API essaie plusieurs moteurs dans l'ordre :</p>
<ul>
  <li>Photo de la feuille → Gemini 2.5 Flash-Lite, puis Gemini 2.5 Flash → Pl@ntNet si Gemini échoue → Moteur agronomique local en dernier recours → Diagnostic, confiance et conseils</li>
</ul>

<h3>Fonctionnement hors connexion</h3>
<p>En brousse, le réseau va et vient. L'application continue de fonctionner :</p>
<ul>
  <li>Données consultées gardées dans SQLite → Action saisie sans réseau mise en file d'attente → Retour du réseau détecté automatiquement → Envoi des actions en attente à l'API</li>
</ul>

<h3>Architecture</h3>
<ul>
  <li><strong>Application mobile</strong> : Flutter, 35 écrans et 12 providers ; base SQLite locale, messagerie temps réel (Socket.io), notifications push (Firebase) et mise à jour de l'APK proposée dans l'application.</li>
  <li><strong>API</strong> : Node.js, Express et TypeScript ; Prisma et PostgreSQL (Neon.tech) avec 38 modèles de données et 22 modules de routes. Déployée automatiquement sur Render, migrations comprises.</li>
  <li><strong>Plateforme d'administration</strong> : React et TypeScript ; tableau de bord, utilisateurs, cultures, fiches de conseils, marketplace, publications et journal d'audit.</li>
  <li><strong>Site vitrine</strong> : React, Tailwind et GSAP, publié sur Cloudflare ; l'APK est distribué depuis Cloudflare R2.</li>
  <li><strong>Prototype IoT</strong> : ESP32-S3, sonde d'humidité du sol, DHT22, modem GSM SIM800L et panneau solaire ; les mesures sont envoyées à l'API avec une clé propre à chaque appareil.</li>
</ul>

<h3>Sécurité et qualité</h3>
<ul>
  <li><strong>Sécurité</strong> : authentification JWT et rôles, en-têtes Helmet, limitation du débit, validation des requêtes, journal d'audit, jeton stocké de façon chiffrée sur le téléphone.</li>
  <li><strong>Tests</strong> : 98 tests Jest côté serveur et 35 tests côté mobile, lancés par l'intégration continue GitHub Actions.</li>
  <li><strong>Langues</strong> : interface prévue en malgache, en français et en anglais, avec une première partie des textes déjà traduite.</li>
</ul>

<h3>Technologies</h3>
<ul>
  <li><strong>Mobile</strong> : Flutter, Dart, SQLite, Socket.io, Firebase Cloud Messaging</li>
  <li><strong>Back-end</strong> : Node.js, Express, TypeScript, Prisma, PostgreSQL</li>
  <li><strong>Web</strong> : React, TypeScript, Vite, Tailwind CSS, GSAP</li>
  <li><strong>IA et API externes</strong> : Gemini API, Pl@ntNet API, OpenWeather API</li>
  <li><strong>Services</strong> : Brevo (emails), Cloudinary (images), Firebase (notifications)</li>
  <li><strong>Hébergement</strong> : Render, Neon.tech, Cloudflare Workers, Cloudflare R2</li>
  <li><strong>IoT</strong> : ESP32-S3, DHT22, SIM800L, simulation Wokwi</li>
  <li><strong>Méthode et qualité</strong> : Scrum, Jest, Supertest, GitHub Actions</li>
</ul>

<h3>Prochaines étapes</h3>
<p>Brancher les API Mobile Money réelles, fabriquer et valider le capteur IoT sur le terrain, et mener une phase pilote avec les exploitants de la VFTM.</p>

<h3>Récapitulatif chiffré</h3>
<div class="stats-grid">
  <div class="stat-card"><span class="stat-number">35</span><span class="stat-label">Écrans mobiles</span></div>
  <div class="stat-card"><span class="stat-number">38</span><span class="stat-label">Modèles de données</span></div>
  <div class="stat-card"><span class="stat-number">133</span><span class="stat-label">Tests automatisés</span></div>
  <div class="stat-card"><span class="stat-number">6</span><span class="stat-label">Sprints Scrum</span></div>
</div>`,
    desc_en: `<h3>Overview</h3>
<p><strong>Ketsanova</strong> is a digital farming platform built in partnership with <strong>VFTM</strong>, a farmers' federation in the Haute-Matsiatra region of Madagascar. It helps farmers track their crops, spot plant diseases and access agronomic information, even with an intermittent connection.</p>
<p>This was my final-year internship and Master's thesis project, built solo with Agile Scrum: six sprints from June 1 to October 30, 2026. The platform includes a mobile app, an API, an admin platform and a showcase website.</p>

<h3>Key features</h3>
<ul>
  <li><strong>Crop tracking and calendar</strong>: plots, crop stages, planned farm tasks and overdue reminders.</li>
  <li><strong>Photo-based diagnosis support</strong>: farmers take a photo of a leaf and get a diagnosis with a confidence level and treatment advice. The history stays available offline.</li>
  <li><strong>Weather and advice sheets</strong>: 5-day forecasts (OpenWeather) with alerts, and agronomic sheets organised by category.</li>
  <li><strong>IoT monitoring</strong>: a sensor dashboard (soil moisture, temperature) with alerts to the owner. The sensor firmware is validated in simulation, and readings are still simulated.</li>
  <li><strong>Marketplace</strong>: product listings, orders and local market prices. Mobile Money payment (MVola, Orange Money, Airtel Money) is prepared in simulation mode.</li>
  <li><strong>Community space</strong>: a Q&amp;A forum with votes and tags, real-time private and group messaging, follows and notifications.</li>
</ul>

<h3>Diagnosis support: the fallback chain</h3>
<p>So that a diagnosis still comes back when an external service is down, the API tries several engines in order:</p>
<ul>
  <li>Leaf photo → Gemini 2.5 Flash-Lite, then Gemini 2.5 Flash → Pl@ntNet if Gemini fails → Local agronomic engine as a last resort → Diagnosis, confidence and advice</li>
</ul>

<h3>Offline mode</h3>
<p>In the countryside, the network comes and goes. The app keeps working:</p>
<ul>
  <li>Viewed data kept in SQLite → Action entered offline added to a queue → Network return detected automatically → Queued actions sent to the API</li>
</ul>

<h3>Architecture</h3>
<ul>
  <li><strong>Mobile app</strong>: Flutter, 35 screens and 12 providers; local SQLite database, real-time messaging (Socket.io), push notifications (Firebase) and in-app APK updates.</li>
  <li><strong>API</strong>: Node.js, Express and TypeScript; Prisma and PostgreSQL (Neon.tech) with 38 data models and 22 route modules. Automatically deployed on Render, migrations included.</li>
  <li><strong>Admin platform</strong>: React and TypeScript; dashboard, users, crops, advice sheets, marketplace, posts and audit log.</li>
  <li><strong>Showcase website</strong>: React, Tailwind and GSAP, published on Cloudflare; the APK is distributed from Cloudflare R2.</li>
  <li><strong>IoT prototype</strong>: ESP32-S3, soil moisture probe, DHT22, SIM800L GSM modem and solar panel; readings are sent to the API with a per-device key.</li>
</ul>

<h3>Security and quality</h3>
<ul>
  <li><strong>Security</strong>: JWT authentication and roles, Helmet headers, rate limiting, request validation, audit log, token stored encrypted on the phone.</li>
  <li><strong>Tests</strong>: 98 Jest tests on the server and 35 tests on mobile, run by GitHub Actions continuous integration.</li>
  <li><strong>Languages</strong>: interface planned in Malagasy, French and English, with a first set of texts already translated.</li>
</ul>

<h3>Technologies</h3>
<ul>
  <li><strong>Mobile</strong>: Flutter, Dart, SQLite, Socket.io, Firebase Cloud Messaging</li>
  <li><strong>Back-end</strong>: Node.js, Express, TypeScript, Prisma, PostgreSQL</li>
  <li><strong>Web</strong>: React, TypeScript, Vite, Tailwind CSS, GSAP</li>
  <li><strong>AI and external APIs</strong>: Gemini API, Pl@ntNet API, OpenWeather API</li>
  <li><strong>Services</strong>: Brevo (emails), Cloudinary (images), Firebase (notifications)</li>
  <li><strong>Hosting</strong>: Render, Neon.tech, Cloudflare Workers, Cloudflare R2</li>
  <li><strong>IoT</strong>: ESP32-S3, DHT22, SIM800L, Wokwi simulation</li>
  <li><strong>Method and quality</strong>: Scrum, Jest, Supertest, GitHub Actions</li>
</ul>

<h3>Next steps</h3>
<p>Connect the real Mobile Money APIs, build and validate the IoT sensor in the field, and run a pilot with VFTM farmers.</p>

<h3>Summary</h3>
<div class="stats-grid">
  <div class="stat-card"><span class="stat-number">35</span><span class="stat-label">Mobile screens</span></div>
  <div class="stat-card"><span class="stat-number">38</span><span class="stat-label">Data models</span></div>
  <div class="stat-card"><span class="stat-number">133</span><span class="stat-label">Automated tests</span></div>
  <div class="stat-card"><span class="stat-number">6</span><span class="stat-label">Scrum sprints</span></div>
</div>`
  },
  "autoplan": {
    title: "AutoPlan ENI",
    title_en: "AutoPlan ENI",
    category: "Full-Stack",
    category_en: "Full-Stack",
    image: "./assets/images/capture-adomc/miniature.webp",
    github: "https://github.com/shanny-lala/CDC_ADOMC_EmploiDuTemps_ENI",
    demo: "",
    youtube: "https://youtu.be/j92P8c5s7J4",
    screenshots: [
      { src: "./assets/images/capture-adomc/interface-connexion.webp", caption: "Connexion", caption_en: "Login", class: "desktop" },
      { src: "./assets/images/capture-adomc/dashboard.webp", caption: "Tableau de Bord", caption_en: "Dashboard", class: "desktop" },
      { src: "./assets/images/capture-adomc/interfaces-salles.webp", caption: "Gestion des Salles", caption_en: "Room management", class: "desktop" },
      { src: "./assets/images/capture-adomc/interfaces-enseignants.webp", caption: "Gestion des Enseignants", caption_en: "Teacher management", class: "desktop" },
      { src: "./assets/images/capture-adomc/interface-matiere.webp", caption: "Configuration Matières", caption_en: "Subject setup", class: "desktop" },
      { src: "./assets/images/capture-adomc/interface-groupe.webp", caption: "Gestion des Groupes", caption_en: "Group management", class: "desktop" },
      { src: "./assets/images/capture-adomc/interface-generation-automatique-des-mes-edt.webp", caption: "Configuration Génération", caption_en: "Generation settings", class: "desktop" },
      { src: "./assets/images/capture-adomc/generation-d-emploi-du-temps-50.webp", caption: "En cours de génération", caption_en: "Generation in progress", class: "desktop" },
      { src: "./assets/images/capture-adomc/planing.webp", caption: "Résultat (Planning)", caption_en: "Result (timetable)", class: "desktop" }
    ],
    desc_fr: `<h3>1. Vue d'ensemble</h3>
<p><strong>AutoPlan ENI</strong> est une solution complète de génération et de gestion automatique d'emplois du temps conçue spécifiquement pour l'École Nationale d'Informatique (ENI). Le système repose sur un solveur de contraintes (CSP), une API Node.js et une application Flutter multiplateforme.</p>

<h4>Fonctionnalités principales</h4>
<ul>
  <li><strong>Génération automatique</strong> : Algorithme CSP avancé avec propagation AC-3, heuristiques MRV + Degré, et Min-Conflicts pour trouver des horaires optimaux.</li>
  <li><strong>Gestion complète</strong> : Interface pour gérer les enseignants, les groupes, les matières et les salles.</li>
  <li><strong>Tableau de bord</strong> : Vue d'ensemble des statistiques et de l'état du système.</li>
  <li><strong>Visualisation interactive</strong> : Affichage clair et détaillé des plannings générés.</li>
</ul>

<h3>2. Architecture du projet</h3>
<p>Le projet est divisé en trois composants majeurs :</p>
<ul>
  <li><strong>autoplan_app (Frontend)</strong> : Application cliente développée avec <strong>Flutter (Dart)</strong> offrant l'interface utilisateur pour les administrateurs et les utilisateurs.</li>
  <li><strong>autoplan-api (backend principal)</strong> : API REST en <strong>Node.js (Express, Prisma, PostgreSQL/MySQL)</strong> servant d'intermédiaire entre l'application, la base de données et le solveur. Elle gère l'authentification et le CRUD des entités.</li>
  <li><strong>autoplan-solver (moteur de contraintes)</strong> : Microservice en <strong>Python (FastAPI)</strong> qui reçoit les données, applique l'algorithme CSP et renvoie un emploi du temps valide.</li>
</ul>

<h3>Récapitulatif chiffré</h3>
<div class="stats-grid">
  <div class="stat-card"><span class="stat-number">Flutter</span><span class="stat-label">Frontend App</span></div>
  <div class="stat-card"><span class="stat-number">Node.js</span><span class="stat-label">Backend API</span></div>
  <div class="stat-card"><span class="stat-number">Python</span><span class="stat-label">Solveur CSP</span></div>
  <div class="stat-card"><span class="stat-number">CSP</span><span class="stat-label">Algorithme</span></div>
</div>`,
    desc_en: `<h3>1. Overview</h3>
<p><strong>AutoPlan ENI</strong> is a complete automated schedule generation and management solution designed specifically for the National School of Computer Science (ENI). The system relies on a constraint satisfaction (CSP) solver, a Node.js API and a cross-platform Flutter app.</p>

<h4>Features</h4>
<ul>
  <li><strong>Automated Generation</strong>: Advanced CSP algorithm with AC-3 propagation, MRV + Degree heuristics, and Min-Conflicts to find optimal schedules.</li>
  <li><strong>Comprehensive Management</strong>: Intuitive interface to manage teachers, groups, subjects, and rooms.</li>
  <li><strong>Dashboard</strong>: Overview of statistics and system status.</li>
  <li><strong>Interactive Visualization</strong>: Clear and detailed display of generated schedules.</li>
</ul>

<h3>2. Project Architecture</h3>
<p>The project is divided into three major components:</p>
<ul>
  <li><strong>autoplan_app (Frontend)</strong>: Client application developed with <strong>Flutter (Dart)</strong> providing the user interface for administrators and users.</li>
  <li><strong>autoplan-api (Main Backend)</strong>: REST API in <strong>Node.js (Express, Prisma, PostgreSQL/MySQL)</strong> acting as an intermediary between the application, database, and solver. It handles authentication and entity CRUD.</li>
  <li><strong>autoplan-solver (Constraint Engine)</strong>: Microservice in <strong>Python (FastAPI)</strong> that receives data, applies the CSP algorithm, and returns a valid schedule.</li>
</ul>

<h3>Quantitative Summary</h3>
<div class="stats-grid">
  <div class="stat-card"><span class="stat-number">Flutter</span><span class="stat-label">Frontend App</span></div>
  <div class="stat-card"><span class="stat-number">Node.js</span><span class="stat-label">Backend API</span></div>
  <div class="stat-card"><span class="stat-number">Python</span><span class="stat-label">CSP Solver</span></div>
  <div class="stat-card"><span class="stat-number">CSP</span><span class="stat-label">Algorithm</span></div>
</div>`
  },
  "gestion-produits": {
    title: "Gestion de produits",
    title_en: "Product management",
    category: "Applications mobiles",
    category_en: "Mobile apps",
    image: "./assets/images/capture-react-native/miniature.webp",
    github: "https://github.com/shanny-lala/gestion-de-produits",
    demo: "",
    youtube: "",
    screenshots: [
      { src: "./assets/images/capture-react-native/tableau-de-bord.webp", caption: "Tableau de Bord", caption_en: "Dashboard" },
      { src: "./assets/images/capture-react-native/les-actions-editer-et-supprimer.webp", caption: "Actions (Éditer / Supprimer)", caption_en: "Actions (edit / delete)" },
      { src: "./assets/images/capture-react-native/editer-un-produit.webp", caption: "Formulaire d'édition", caption_en: "Edit form" },
      { src: "./assets/images/capture-react-native/statistiques-1.webp", caption: "Statistiques : histogramme", caption_en: "Statistics: bar chart" },
      { src: "./assets/images/capture-react-native/statistiques-2.webp", caption: "Statistiques : camembert", caption_en: "Statistics: pie chart" }
    ],
    desc_fr: `<h3>1. Vue d'ensemble</h3>
<p><strong>Gestion des produits</strong> est une application mobile full-stack de gestion d'inventaire développée avec <strong>React Native (Expo)</strong>. Elle gère un catalogue de produits (création, lecture, modification, suppression), des statistiques agrégées en temps réel et une visualisation graphique via histogramme et camembert.</p>

<h4>Fonctionnalités</h4>
<ul>
  <li><strong>Ajouter un produit</strong> : Formulaire avec <code>numProduit</code>, <code>design</code>, <code>prix</code>, <code>quantité</code>.</li>
  <li><strong>Afficher la liste</strong> : FlatList scrollable avec <code>montant = prix × quantité</code> calculé automatiquement.</li>
  <li><strong>Modifier et supprimer</strong> : Édition via modal pré-rempli, suppression avec confirmation.</li>
  <li><strong>Statistiques globales</strong> : Barre fixe affichant montant Min / Max / Total.</li>
  <li><strong>Graphiques</strong> : Visualisation en histogramme (bar chart) et camembert (pie chart).</li>
  <li><strong>Synchronisation</strong> : Pull-to-refresh pour recharger les données depuis le serveur.</li>
</ul>

<h3>2. Architecture du projet</h3>
<ul>
  <li><strong>mobile/</strong> (Frontend) : Application <strong>React Native + Expo</strong> avec React Navigation, Axios et react-native-chart-kit.</li>
  <li><strong>server/</strong> (Backend) : API REST <strong>Node.js + Express</strong> connectée à une base de données <strong>PostgreSQL</strong>.</li>
</ul>

<h3>Récapitulatif chiffré</h3>
<div class="stats-grid">
  <div class="stat-card"><span class="stat-number">React Native</span><span class="stat-label">Frontend Mobile</span></div>
  <div class="stat-card"><span class="stat-number">Node.js</span><span class="stat-label">Backend API</span></div>
  <div class="stat-card"><span class="stat-number">PostgreSQL</span><span class="stat-label">Base de données</span></div>
  <div class="stat-card"><span class="stat-number">CRUD</span><span class="stat-label">+ Graphiques</span></div>
</div>`,
    desc_en: `<h3>1. Overview</h3>
<p><strong>Product Management</strong> is a full-stack mobile inventory management application built with <strong>React Native (Expo)</strong>. It manages a product catalog with full CRUD features, real-time aggregated statistics, and graphical visualization via bar chart and pie chart.</p>

<h4>Features</h4>
<ul>
  <li><strong>Add a product</strong>: Form with <code>productNum</code>, <code>design</code>, <code>price</code>, <code>quantity</code>.</li>
  <li><strong>Display list</strong>: Scrollable FlatList with <code>amount = price × quantity</code> auto-calculated.</li>
  <li><strong>Edit / Delete</strong>: Editing via pre-filled modal, deletion with confirmation.</li>
  <li><strong>Global Statistics</strong>: Fixed bar displaying Min / Max / Total amount.</li>
  <li><strong>Charts</strong>: Visualization via bar chart and pie chart.</li>
  <li><strong>Synchronization</strong>: Pull-to-refresh to reload data from the server.</li>
</ul>

<h3>2. Project Architecture</h3>
<ul>
  <li><strong>mobile/</strong> (Frontend): <strong>React Native + Expo</strong> app with React Navigation, Axios, and react-native-chart-kit.</li>
  <li><strong>server/</strong> (Backend): REST API <strong>Node.js + Express</strong> connected to a <strong>PostgreSQL</strong> database.</li>
</ul>

<h3>Quantitative Summary</h3>
<div class="stats-grid">
  <div class="stat-card"><span class="stat-number">React Native</span><span class="stat-label">Mobile Frontend</span></div>
  <div class="stat-card"><span class="stat-number">Node.js</span><span class="stat-label">Backend API</span></div>
  <div class="stat-card"><span class="stat-number">PostgreSQL</span><span class="stat-label">Database</span></div>
  <div class="stat-card"><span class="stat-number">CRUD</span><span class="stat-label">+ Charts</span></div>
</div>`
  },
  "bg-remover": {
    title: "BG Remover Pro",
    title_en: "BG Remover Pro",
    category: "IA & Data",
    category_en: "AI & Data",
    image: "./assets/images/capture-background-remover/miniature.webp",
    github: "https://github.com/shanny-lala/bg-remover-pro",
    demo: "https://shanny01-bg-remover-api.hf.space",
    youtube: "https://youtu.be/PDmwpifNIvY",
    screenshots: [
      { src: "./assets/images/capture-background-remover/capture-1.webp", caption: "Interface Principale", caption_en: "Main interface", class: "desktop" },
      { src: "./assets/images/capture-background-remover/capture-2.webp", caption: "Résultat IA (Transparent)", caption_en: "AI result (transparent)", class: "desktop" },
      { src: "./assets/images/capture-background-remover/capture-3.webp", caption: "Outil Gomme / Canvas", caption_en: "Eraser tool / canvas", class: "desktop" },
      { src: "./assets/images/capture-background-remover/capture-4.webp", caption: "Changement de fond", caption_en: "Background replacement", class: "desktop" },
      { src: "./assets/images/capture-background-remover/mobile-1.webp", caption: "Vue Mobile 1", caption_en: "Mobile view 1" },
      { src: "./assets/images/capture-background-remover/mobile-2.webp", caption: "Vue Mobile 2", caption_en: "Mobile view 2" },
      { src: "./assets/images/capture-background-remover/mobile-3.webp", caption: "Vue Mobile 3", caption_en: "Mobile view 3" },
      { src: "./assets/images/capture-background-remover/mobile-4.webp", caption: "Vue Mobile 4", caption_en: "Mobile view 4" },
      { src: "./assets/images/capture-background-remover/image-fond-transparent.webp", caption: "Export PNG", caption_en: "PNG export", class: "desktop" }
    ],
    desc_fr: `<h3>1. Aperçu de l'Application</h3>
<p>Une application web full-stack qui supprime automatiquement l'arrière-plan des images grâce au modèle IA <strong>ISNet</strong> (via <code>rembg</code>). L'interface permet aussi de retoucher le résultat, changer le fond en temps réel et télécharger l'image dans plusieurs formats.</p>

<h4>Fonctionnalités</h4>
<ul>
  <li><strong>Modèle</strong> : <code>isnet-general-use</code> avec alpha matting agressif</li>
  <li><strong>Multi-formats</strong> : Export en PNG (fond transparent), JPEG (fond blanc) ou SVG (vectoriel)</li>
  <li><strong>Changement de fond</strong> : Fond transparent, couleur unie, couleur personnalisée ou image importée</li>
  <li><strong>Retouche à la gomme</strong> : Outil gomme interactif sur canvas avec taille de pinceau réglable</li>
  <li><strong>Drag & Drop</strong> : Glisser-déposer ou clic pour uploader (PNG, JPG, WEBP, 20 Mo max)</li>
  <li><strong>Aperçu en temps réel</strong> : Comparaison Avant/Après instantanée après traitement</li>
</ul>

<h3>2. Architecture propre et hexagonale</h3>
<p>Le projet suit une architecture <strong>Architecture propre et hexagonale</strong> côté backend, séparant clairement l'infrastructure de la logique métier.</p>
<ul>
  <li><strong>Core</strong> : <code>ImageProcessorInterface</code> abstrait et Cas d'usage (<code>RemoveBackgroundUseCase</code>)</li>
  <li><strong>Infrastructure</strong> : Implémentation concrète via <code>RembgProcessor</code> et post-processing NumPy</li>
  <li><strong>Web</strong> : Routes API avec Flask</li>
</ul>

<h3>3. Technologies et déploiement</h3>
<ul>
  <li><strong>Backend</strong> : Flask 3.0, flask-cors, rembg 2.0 (ISNet), Pillow 10, NumPy, Gunicorn 21</li>
  <li><strong>Frontend</strong> : HTML5, Vanilla CSS (Glassmorphism), JavaScript (Canvas API), sans framework externe</li>
  <li><strong>Déploiement</strong> : Conteneurisé avec Docker (Python 3.11) et déployé sur Hugging Face Spaces</li>
</ul>

<h3>Récapitulatif chiffré</h3>
<div class="stats-grid">
  <div class="stat-card"><span class="stat-number">ISNet</span><span class="stat-label">Modèle IA</span></div>
  <div class="stat-card"><span class="stat-number">Flask</span><span class="stat-label">Backend API</span></div>
  <div class="stat-card"><span class="stat-number">3</span><span class="stat-label">Formats d'export (PNG/JPG/SVG)</span></div>
  <div class="stat-card"><span class="stat-number">Docker</span><span class="stat-label">Conteneurisation</span></div>
</div>`,
    desc_en: `<h3>1. Application Overview</h3>
<p>A full-stack web application that automatically removes image backgrounds using the <strong>ISNet</strong> AI model (via <code>rembg</code>). The interface also lets users retouch the result, change the background in real-time, and download the image in multiple formats.</p>

<h4>Key Features</h4>
<ul>
  <li><strong>Model</strong>: <code>isnet-general-use</code> with aggressive alpha matting</li>
  <li><strong>Multi-format</strong>: Export to PNG (transparent), JPEG (white), or SVG (vector)</li>
  <li><strong>Background Change</strong>: Transparent, solid colors, custom colors, or imported image</li>
  <li><strong>Eraser Retouch</strong>: Interactive eraser tool on canvas with adjustable brush size</li>
  <li><strong>Drag & Drop</strong>: Drag and drop or click to upload (PNG, JPG, WEBP, 20 MB max)</li>
  <li><strong>Real-time Preview</strong>: Instant Before/After comparison post-processing</li>
</ul>

<h3>2. Clean / Hexagonal Architecture</h3>
<p>The project follows a <strong>Clean / Hexagonal Architecture</strong> on the backend, clearly separating infrastructure from business logic.</p>
<ul>
  <li><strong>Core</strong>: Abstract <code>ImageProcessorInterface</code> and Use Cases (<code>RemoveBackgroundUseCase</code>)</li>
  <li><strong>Infrastructure</strong>: Concrete implementation via <code>RembgProcessor</code> and NumPy post-processing</li>
  <li><strong>Web</strong>: API Routes with Flask</li>
</ul>

<h3>3. Technologies & Deployment</h3>
<ul>
  <li><strong>Backend</strong>: Flask 3.0, flask-cors, rembg 2.0 (ISNet), Pillow 10, NumPy, Gunicorn 21</li>
  <li><strong>Frontend</strong>: HTML5, Vanilla CSS (Glassmorphism), JavaScript (Canvas API), frameworkless</li>
  <li><strong>Deployment</strong>: Containerized with Docker (Python 3.11) and deployed on Hugging Face Spaces</li>
</ul>

<h3>Quantitative Summary</h3>
<div class="stats-grid">
  <div class="stat-card"><span class="stat-number">ISNet</span><span class="stat-label">AI Model</span></div>
  <div class="stat-card"><span class="stat-number">Flask</span><span class="stat-label">API Backend</span></div>
  <div class="stat-card"><span class="stat-number">3</span><span class="stat-label">Export formats (PNG/JPG/SVG)</span></div>
  <div class="stat-card"><span class="stat-number">Docker</span><span class="stat-label">Containerization</span></div>
</div>`
  },
  "multi-agent": {
    title: "Plateforme multi-agents IA",
    title_en: "AI multi-agent platform",
    category: "IA & Data",
    category_en: "AI & Data",
    image: "./assets/images/project-multi-agent.webp",
    github: "https://github.com/shanny-lala/ai-multi-agent-orchestrator",
    demo: "",
    youtube: "",
    desc_fr: `<h3>1. Vue d'ensemble</h3>
<p>Plateforme d'orchestration multi-agents pour automatiser le traitement d'articles web : scraping, résumé, traduction et publication automatique sur Notion.</p>

<h4>Workflow automatisé</h4>
<ul>
  <li><strong>Agent A (Scraper)</strong> : Extraction du contenu avec <code>newspaper3k</code> et <code>BeautifulSoup</code>.</li>
  <li><strong>Agent B (Summarizer)</strong> : Génération de résumés concis via l'API <strong>OpenAI GPT-4</strong>.</li>
  <li><strong>Agent C (Translator)</strong> : Traduction multilingue (8 langues supportées) avec <strong>OpenAI GPT-4</strong>.</li>
  <li><strong>Agent D (Publisher)</strong> : Publication automatique sur <strong>Notion</strong> avec gestion des métadonnées et tags.</li>
</ul>

<h3>2. Architecture et orchestration</h3>
<p>Le système est coordonné par un <strong>Superviseur (Orchestrator)</strong> qui gère le workflow séquentiel, assure un retry automatique en cas d'échec (robustesse) et génère un reporting détaillé du traitement.</p>

<h3>3. Technologies et déploiement</h3>
<ul>
  <li><strong>Langage et outils</strong> : Python 3.12, Pydantic (validation de configuration)</li>
  <li><strong>APIs</strong> : OpenAI GPT-4 API, Notion API</li>
  <li><strong>Déploiement</strong> : Application entièrement <strong>Dockerisée</strong> (Dockerfile et docker-compose) pour un déploiement simplifié et prêt pour la production.</li>
</ul>

<h3>Récapitulatif chiffré</h3>
<div class="stats-grid">
  <div class="stat-card"><span class="stat-number">4</span><span class="stat-label">Agents IA</span></div>
  <div class="stat-card"><span class="stat-number">GPT-4</span><span class="stat-label">Modèle IA</span></div>
  <div class="stat-card"><span class="stat-number">8</span><span class="stat-label">Langues</span></div>
  <div class="stat-card"><span class="stat-number">Docker</span><span class="stat-label">Conteneurisation</span></div>
</div>`,
    desc_en: `<h3>1. Overview</h3>
<p>Multi-agent orchestration platform to automate the processing of web articles: scraping, summarization, translation, and automatic publishing on Notion.</p>

<h4>Automated Workflow</h4>
<ul>
  <li><strong>Agent A (Scraper)</strong>: Content extraction with <code>newspaper3k</code> and <code>BeautifulSoup</code>.</li>
  <li><strong>Agent B (Summarizer)</strong>: Generation of concise summaries via the <strong>OpenAI GPT-4</strong> API.</li>
  <li><strong>Agent C (Translator)</strong>: Multilingual translation (8 supported languages) with <strong>OpenAI GPT-4</strong>.</li>
  <li><strong>Agent D (Publisher)</strong>: Automatic publication on <strong>Notion</strong> with metadata and tag management.</li>
</ul>

<h3>2. Architecture & Orchestration</h3>
<p>The system is coordinated by a <strong>Supervisor (Orchestrator)</strong> that manages the sequential workflow, ensures automatic retry in case of failure (robustness), and generates detailed processing reports.</p>

<h3>3. Technologies & Deployment</h3>
<ul>
  <li><strong>Language & Tools</strong>: Python 3.12, Pydantic (configuration validation)</li>
  <li><strong>APIs</strong>: OpenAI GPT-4 API, Notion API</li>
  <li><strong>Deployment</strong>: Fully <strong>Dockerized</strong> application (Dockerfile and docker-compose) for simplified, production-ready deployment.</li>
</ul>

<h3>Quantitative Summary</h3>
<div class="stats-grid">
  <div class="stat-card"><span class="stat-number">4</span><span class="stat-label">AI Agents</span></div>
  <div class="stat-card"><span class="stat-number">GPT-4</span><span class="stat-label">AI Model</span></div>
  <div class="stat-card"><span class="stat-number">8</span><span class="stat-label">Languages</span></div>
  <div class="stat-card"><span class="stat-number">Docker</span><span class="stat-label">Containerization</span></div>
</div>`
  },

  "hotel-bpm": {
    title: "Hotel & Restaurant SOA (Life Smoothly)",
    title_en: "Hotel & Restaurant SOA (Life Smoothly)",
    category: "Full-Stack",
    category_en: "Full-Stack",
    image: "./assets/images/project-bpm.webp",
    github: "https://github.com/shanny-lala/hotel-soa",
    demo: "",
    youtube: "https://youtu.be/rNbR_hTxMvM",
    screenshots: [
      { src: "./assets/images/capture-bpm/1-introduction-arcitecture.webp", caption: "Architecture SOA", caption_en: "SOA architecture", class: "desktop" },
      { src: "./assets/images/capture-bpm/2-tableau-de-bord-miniature.webp", caption: "Tableau de Bord", caption_en: "Dashboard", class: "desktop" },
      { src: "./assets/images/capture-bpm/3-reservation.webp", caption: "Gestion des réservations", caption_en: "Booking management", class: "desktop" },
      { src: "./assets/images/capture-bpm/3-prime-nouvelle-reservation.webp", caption: "Nouvelle réservation", caption_en: "New booking", class: "desktop" },
      { src: "./assets/images/capture-bpm/4-facturation-et-stock.webp", caption: "Facturation & Stock", caption_en: "Billing & inventory", class: "desktop" },
      { src: "./assets/images/capture-bpm/5-menage.webp", caption: "Ménage & Entretien", caption_en: "Housekeeping & maintenance", class: "desktop" },
      { src: "./assets/images/capture-bpm/6-restaurant.webp", caption: "Restaurant", caption_en: "Restaurant", class: "desktop" },
      { src: "./assets/images/capture-bpm/7-n8n-automatisation-facebook.webp", caption: "Automatisation Facebook (n8n)", caption_en: "Facebook automation (n8n)", class: "desktop" },
      { src: "./assets/images/capture-bpm/8-conclusion-bpmn.webp", caption: "Diagrammes BPMN", caption_en: "BPMN diagrams", class: "desktop" }
    ],
    desc_fr: `<h3>1. Vue d'ensemble</h3>
<p><strong>Life Smoothly</strong> est un système complet de gestion d'hôtel et restaurant basé sur une <strong>Architecture Orientée Services (SOA)</strong> avec modélisation BPMN des processus métier. Il orchestre automatiquement tous les processus : réservation, facturation, ménage, gestion des stocks et suivi en temps réel via un tableau de bord.</p>

<h4>Processus automatisés (chaîne complète)</h4>
<ul>
  <li>Réservation → Consommation stock (4 articles)</li>
  <li>→ Chambre OCCUPÉE</li>
  <li>→ Facture générée automatiquement</li>
  <li>→ [Checkout] Chambre SALE</li>
  <li>→ Tâche de ménage créée</li>
  <li>→ [Ménage terminé] Articles réapprovisionnés</li>
  <li>→ Chambre PROPRE (disponible à la revente)</li>
</ul>

<h3>2. Architecture Microservices (SOA)</h3>
<p>Le projet est découpé en plusieurs microservices interdépendants :</p>
<ul>
  <li><strong>chambre-service</strong> : Gestion des chambres et catégories</li>
  <li><strong>reservation-service</strong> : Réservations, checkout, orchestration</li>
  <li><strong>facture-service</strong> : Facturation hôtel + restaurant</li>
  <li><strong>stock-service</strong> : Consommation et réapprovisionnement</li>
  <li><strong>menage-service</strong> : Tâches de ménage, notifications</li>
  <li><strong>dashboard-service</strong> : Agrégation KPI journaliers</li>
  <li><strong>restaurant-service</strong> : Menus, commandes, intégration facture</li>
</ul>

<h3>3. Technologies et déploiement</h3>
<ul>
  <li><strong>Backend</strong> : Node.js, Express.js, Prisma ORM</li>
  <li><strong>Frontend</strong> : React 18, Vite, Lucide React</li>
  <li><strong>Base de données</strong> : PostgreSQL 16 (×2 : hotel_db, restaurant_db)</li>
  <li><strong>Automatisation et stockage</strong> : n8n (workflows Facebook), MinIO (compatible S3)</li>
  <li><strong>Déploiement</strong> : Conteneurisé avec Docker et Docker Compose</li>
  <li><strong>Modélisation</strong> : 5 diagrammes BPMN (.drawio)</li>
</ul>

<h3>Récapitulatif chiffré</h3>
<div class="stats-grid">
  <div class="stat-card"><span class="stat-number">7</span><span class="stat-label">Microservices</span></div>
  <div class="stat-card"><span class="stat-number">Node.js</span><span class="stat-label">Backend API</span></div>
  <div class="stat-card"><span class="stat-number">React</span><span class="stat-label">Frontend</span></div>
  <div class="stat-card"><span class="stat-number">5</span><span class="stat-label">Processus BPMN</span></div>
</div>`,
    desc_en: `<h3>1. Overview</h3>
<p><strong>Life Smoothly</strong> is a hotel and restaurant management system based on a <strong>Service-Oriented Architecture (SOA)</strong> with BPMN modeling of business processes. It automatically orchestrates all processes: booking, billing, housekeeping, stock management, and real-time monitoring via a dashboard.</p>

<h4>Automated Processes (Complete Chain)</h4>
<ul>
  <li>Booking → Stock consumption (4 items)</li>
  <li>→ Room OCCUPIED</li>
  <li>→ Invoice automatically generated</li>
  <li>→ [Checkout] Room DIRTY</li>
  <li>→ Housekeeping task created</li>
  <li>→ [Housekeeping done] Items restocked</li>
  <li>→ Room CLEAN (available for resale)</li>
</ul>

<h3>2. Microservices Architecture (SOA)</h3>
<p>The project is divided into several interdependent microservices:</p>
<ul>
  <li><strong>chambre-service</strong>: Room and category management</li>
  <li><strong>reservation-service</strong>: Bookings, checkout, orchestration</li>
  <li><strong>facture-service</strong>: Hotel + restaurant billing</li>
  <li><strong>stock-service</strong>: Consumption and restocking</li>
  <li><strong>menage-service</strong>: Housekeeping tasks, notifications</li>
  <li><strong>dashboard-service</strong>: Daily KPI aggregation</li>
  <li><strong>restaurant-service</strong>: Menus, orders, invoice integration</li>
</ul>

<h3>3. Technologies & Deployment</h3>
<ul>
  <li><strong>Backend</strong>: Node.js, Express.js, Prisma ORM</li>
  <li><strong>Frontend</strong>: React 18, Vite, Lucide React</li>
  <li><strong>Database</strong>: PostgreSQL 16 (×2: hotel_db, restaurant_db)</li>
  <li><strong>Automation & Storage</strong>: n8n (Facebook workflows), MinIO (S3 compatible)</li>
  <li><strong>Deployment</strong>: Containerized with Docker and Docker Compose</li>
  <li><strong>Modeling</strong>: 5 BPMN diagrams (.drawio)</li>
</ul>

<h3>Quantitative Summary</h3>
<div class="stats-grid">
  <div class="stat-card"><span class="stat-number">7</span><span class="stat-label">Microservices</span></div>
  <div class="stat-card"><span class="stat-number">Node.js</span><span class="stat-label">Backend API</span></div>
  <div class="stat-card"><span class="stat-number">React</span><span class="stat-label">Frontend</span></div>
  <div class="stat-card"><span class="stat-number">5</span><span class="stat-label">BPMN Processes</span></div>
</div>`
  },
  "churn": {
    title: "Prédiction du churn télécom",
    title_en: "Telecom churn prediction",
    category: "IA & Data",
    category_en: "AI & Data",
    image: "./assets/images/capture-datamining/miniature.webp",
    github: "https://github.com/shanny-lala/telco-churn-analysis-knime",
    demo: "",
    youtube: "",
    report: "./assets/images/capture-datamining/rapport-projet-sid-datamining-knime-eni.pdf",
    screenshots: [
      { src: "./assets/images/capture-datamining/workflow-etl-complet-noeuds-1-a-7-connectes-et-tous-en-vert.webp", caption: "Workflow ETL complet", caption_en: "Full ETL workflow", class: "desktop" },
      { src: "./assets/images/capture-datamining/workflow-complet-tous-les-noeuds-connectes-et-en-vert.webp", caption: "Workflow ML complet", caption_en: "Full ML workflow", class: "desktop" },
      { src: "./assets/images/capture-datamining/csv-reader-table-de-donnees-7-043-lignes-x-21-colonnes.webp", caption: "Dataset : 7 043 lignes × 21 colonnes", caption_en: "Dataset: 7,043 rows × 21 columns", class: "desktop" },
      { src: "./assets/images/capture-datamining/statistics-tableau-des-statistiques-descriptives-de-toutes-les-colonnes.webp", caption: "Statistiques descriptives", caption_en: "Descriptive statistics", class: "desktop" },
      { src: "./assets/images/capture-datamining/rule-engine-regle-creant-la-colonne-churn-num-0-ou-1.webp", caption: "Feature engineering : Churn_Num", caption_en: "Feature engineering: Churn_Num", class: "desktop" },
      { src: "./assets/images/capture-datamining/arbre-de-decision-visualise-decision-tree-view-avec-branches-et-noeuds.webp", caption: "Arbre de Décision visualisé", caption_en: "Decision tree view", class: "desktop" },
      { src: "./assets/images/capture-datamining/scorer-decision-tree-matrice-de-confusion-et-metriques-de-performance.webp", caption: "Scorer : Decision Tree", caption_en: "Scorer: Decision Tree", class: "desktop" },
      { src: "./assets/images/capture-datamining/scorer-random-forest-matrice-de-confusion-et-metriques-de-performance.webp", caption: "Scorer : Random Forest", caption_en: "Scorer: Random Forest", class: "desktop" },
      { src: "./assets/images/capture-datamining/courbe-roc-comparaison-decision-tree-vs-random-forest.webp", caption: "Courbe ROC : comparaison des modèles", caption_en: "ROC curve: model comparison", class: "desktop" },
      { src: "./assets/images/capture-datamining/k-means-centres-des-3-clusters-et-repartition-des-clients.webp", caption: "K-Means : 3 clusters de clients", caption_en: "K-Means: 3 customer clusters", class: "desktop" },
      { src: "./assets/images/capture-datamining/silhouette-coefficient-evaluation-de-la-qualite-des-clusters.webp", caption: "Coefficient de Silhouette", caption_en: "Silhouette coefficient", class: "desktop" },
      { src: "./assets/images/capture-datamining/excel-writer-fichier-resultats-churn-xlsx-genere.webp", caption: "Export Excel des prédictions", caption_en: "Excel export of predictions", class: "desktop" }
    ],
    desc_fr: `<h3>1. Vue d'ensemble</h3>
<p>Projet de <strong>Data Mining</strong> réalisé avec <strong>KNIME Analytics Platform</strong> dans le cadre du module <em>Systèmes d'Information Décisionnels (SID)</em> à l'ENI. L'objectif est de prédire et segmenter les <strong>7 043 clients</strong> d'un opérateur télécom américain susceptibles de résilier leur abonnement.</p>

<h4>Dataset IBM Telco Churn</h4>
<ul>
  <li><strong>Source</strong> : IBM Sample Data (disponible sur Kaggle)</li>
  <li><strong>Taille</strong> : 7 043 lignes × 21 variables</li>
  <li><strong>Variable cible</strong> : <code>Churn</code> (Yes / No), taux de churn d'environ 26,5 %</li>
  <li><strong>Variables clés</strong> : <code>tenure</code>, <code>Contract</code>, <code>MonthlyCharges</code>, <code>InternetService</code></li>
</ul>

<h3>2. Architecture du Workflow KNIME</h3>
<p>Le projet est structuré en <strong>deux pipelines</strong> principaux :</p>
<ul>
  <li><strong>Pipeline ETL</strong> : CSV Reader → Statistics → Rule Engine → Missing Value Handler → Normalizer</li>
  <li><strong>Pipeline ML</strong> : Decision Tree, Random Forest, K-Means, Scoring, Export Excel</li>
</ul>

<h3>3. Résultats et algorithmes</h3>
<ul>
  <li><strong>Decision Tree</strong> : Classification supervisée avec visualisation de l'arbre (branches, noeuds, feuilles)</li>
  <li><strong>Random Forest</strong> : Meilleure exactitude (85 %, AUC 0,86), devant le Decision Tree sur la courbe ROC</li>
  <li><strong>K-Means (k=3)</strong> : Segmentation en 3 profils de risque (clients fidèles, risque moyen, churners potentiels)</li>
  <li><strong>Évaluation</strong> : Matrice de confusion, Courbe ROC, Coefficient de Silhouette</li>
</ul>

<h3>Récapitulatif chiffré</h3>
<div class="stats-grid">
  <div class="stat-card"><span class="stat-number">7 043</span><span class="stat-label">Clients analysés</span></div>
  <div class="stat-card"><span class="stat-number">21</span><span class="stat-label">Variables</span></div>
  <div class="stat-card"><span class="stat-number">85%</span><span class="stat-label">Exactitude (Random Forest)</span></div>
  <div class="stat-card"><span class="stat-number">3</span><span class="stat-label">Clusters K-Means</span></div>
</div>`,
    desc_en: `<h3>1. Overview</h3>
<p><strong>Data Mining</strong> project built with <strong>KNIME Analytics Platform</strong> as part of the <em>Decision Information Systems (SID)</em> module at ENI. The goal is to predict and segment <strong>7,043 customers</strong> of an American telecom operator likely to cancel their subscription.</p>

<h4>IBM Telco Churn Dataset</h4>
<ul>
  <li><strong>Source</strong>: IBM Sample Data (available on Kaggle)</li>
  <li><strong>Size</strong>: 7,043 rows × 21 variables</li>
  <li><strong>Target variable</strong>: <code>Churn</code> (Yes / No), churn rate around 26.5%</li>
  <li><strong>Key variables</strong>: <code>tenure</code>, <code>Contract</code>, <code>MonthlyCharges</code>, <code>InternetService</code></li>
</ul>

<h3>2. KNIME Workflow Architecture</h3>
<p>The project is structured into <strong>two main pipelines</strong>:</p>
<ul>
  <li><strong>ETL Pipeline</strong>: CSV Reader → Statistics → Rule Engine → Missing Value Handler → Normalizer</li>
  <li><strong>ML Pipeline</strong>: Decision Tree, Random Forest, K-Means, Scoring, Excel Export</li>
</ul>

<h3>3. Results and Algorithms</h3>
<ul>
  <li><strong>Decision Tree</strong>: Supervised classification with visual tree rendering (branches, nodes, leaves)</li>
  <li><strong>Random Forest</strong>: Best accuracy (85%, AUC 0.86), ahead of Decision Tree on the ROC curve</li>
  <li><strong>K-Means (k=3)</strong>: Segmentation into 3 risk profiles (loyal customers, medium risk, potential churners)</li>
  <li><strong>Evaluation</strong>: Confusion Matrix, ROC Curve, Silhouette Coefficient</li>
</ul>

<h3>Quantitative Summary</h3>
<div class="stats-grid">
  <div class="stat-card"><span class="stat-number">7,043</span><span class="stat-label">Customers analyzed</span></div>
  <div class="stat-card"><span class="stat-number">21</span><span class="stat-label">Variables</span></div>
  <div class="stat-card"><span class="stat-number">85%</span><span class="stat-label">Accuracy (Random Forest)</span></div>
  <div class="stat-card"><span class="stat-number">3</span><span class="stat-label">K-Means Clusters</span></div>
</div>`
  },
  "irrigation": {
    title: "Irrigation intelligente multi-agents",
    title_en: "Smart irrigation multi-agent system",
    category: "IA & Data",
    category_en: "AI & Data",
    image: "./assets/images/capture-sma/miniature.webp",
    github: "https://github.com/shanny-lala/smart-irrigation-sma",
    demo: "",
    youtube: "https://youtu.be/4XEiVhKXBgE",
    screenshots: [
      { src: "./assets/images/capture-sma/miniature.webp", caption: "Aperçu de la simulation NetLogo", caption_en: "NetLogo simulation preview", class: "desktop" }
    ],
    desc_fr: `<h3>1. Vue d'ensemble</h3>
<p>Système Multi-Agents (SMA) simulant un réseau de capteurs IoT et un moteur de décision pour l'irrigation agricole de précision. Développé sous <strong>NetLogo 6.4.0</strong> (Java) dans le cadre du module Intelligence Artificielle et Systèmes Multi-Agents.</p>

<h4>Architecture BDI (Beliefs-Desires-Intentions)</h4>
<ul>
  <li><strong>Agent Capteur IoT (<code>sensor</code>)</strong> : Lit l'humidité/température, transmet avec bruit gaussien, gère sa batterie (recharge solaire).</li>
  <li><strong>Agent Irrigateur (<code>irrigator</code>)</strong> : Distribue l'eau dans un rayon défini selon l'ordre du moteur de décision.</li>
  <li><strong>Agent Environnement (<code>Patches</code>)</strong> : Modélise la physique du sol (évapotranspiration, précipitations).</li>
  <li><strong>Moteur de Décision (<code>Observer</code>)</strong> : Logique à hystérésis pour éviter les oscillations (seuils à 30% et 70%).</li>
</ul>

<h3>2. Résultats et performances</h3>
<p>La simulation, exécutée sur 67 jours (1617 ticks), a permis de valider les KPIs suivants :</p>
<ul>
  <li><strong>WUE (Water Use Efficiency)</strong> : 10.85 (Objectif > 1.5 dépassé).</li>
  <li><strong>Économie d'eau</strong> : 12.4% par rapport à un arrosage continu.</li>
  <li><strong>Humidité moyenne</strong> : Maintenue dans la zone optimale (39.8%).</li>
  <li><strong>Stress hydrique</strong> : Quasi-nul (1 heure cumulée sur 67 jours).</li>
</ul>

<h3>Récapitulatif chiffré</h3>
<div class="stats-grid">
  <div class="stat-card"><span class="stat-number">12.4%</span><span class="stat-label">Économie d'eau</span></div>
  <div class="stat-card"><span class="stat-number">10.85</span><span class="stat-label">Score WUE</span></div>
  <div class="stat-card"><span class="stat-number">30</span><span class="stat-label">Capteurs IoT</span></div>
  <div class="stat-card"><span class="stat-number">67</span><span class="stat-label">Jours simulés</span></div>
</div>`,
    desc_en: `<h3>1. Overview</h3>
<p>Multi-Agent System (MAS) simulating an IoT sensor network and a decision engine for precision agricultural irrigation. Developed in <strong>NetLogo 6.4.0</strong> (Java) for the Artificial Intelligence and Multi-Agent Systems module.</p>

<h4>BDI Architecture (Beliefs-Desires-Intentions)</h4>
<ul>
  <li><strong>IoT Sensor Agent (<code>sensor</code>)</strong>: Reads moisture/temperature, transmits with Gaussian noise, manages battery via solar charging.</li>
  <li><strong>Irrigator Agent (<code>irrigator</code>)</strong>: Distributes water within a defined radius according to the decision engine's command.</li>
  <li><strong>Environment Agent (<code>Patches</code>)</strong>: Models soil physics (evapotranspiration, precipitation).</li>
  <li><strong>Decision Engine (<code>Observer</code>)</strong>: Hysteresis logic to prevent oscillations (thresholds at 30% and 70%).</li>
</ul>

<h3>2. Results and Performance</h3>
<p>The simulation, running over 67 days (1617 ticks), validated the following KPIs:</p>
<ul>
  <li><strong>WUE (Water Use Efficiency)</strong>: 10.85 (Target > 1.5 exceeded).</li>
  <li><strong>Water Savings</strong>: 12.4% compared to continuous watering.</li>
  <li><strong>Average Moisture</strong>: Maintained in the optimal zone (39.8%).</li>
  <li><strong>Water Stress</strong>: Almost non-existent (1 cumulative hour over 67 days).</li>
</ul>

<h3>Quantitative Summary</h3>
<div class="stats-grid">
  <div class="stat-card"><span class="stat-number">12.4%</span><span class="stat-label">Water Savings</span></div>
  <div class="stat-card"><span class="stat-number">10.85</span><span class="stat-label">WUE Score</span></div>
  <div class="stat-card"><span class="stat-number">30</span><span class="stat-label">IoT Sensors</span></div>
  <div class="stat-card"><span class="stat-number">67</span><span class="stat-label">Simulated Days</span></div>
</div>`
  },
  "e-collecte": {
    title: "E-Collecte",
    title_en: "E-Collecte",
    category: "Full-Stack",
    category_en: "Full-Stack",
    image: "./assets/images/capture-e-collecte/miniature-e-collecte.webp",
    github: "https://github.com/shanny-lala/e-collecte-showcase",
    demo: "",
    youtube: "https://youtube.com/shorts/lKEkaF7jN48",
    screenshots: [
      { src: "./assets/images/capture-e-collecte/intro-1.webp", caption: "Écran d'introduction 1", caption_en: "Onboarding screen 1" },
      { src: "./assets/images/capture-e-collecte/intro-2.webp", caption: "Écran d'introduction 2", caption_en: "Onboarding screen 2" },
      { src: "./assets/images/capture-e-collecte/intro-3.webp", caption: "Écran d'introduction 3", caption_en: "Onboarding screen 3" },
      { src: "./assets/images/capture-e-collecte/module-iserp.webp", caption: "Module ISERP", caption_en: "ISERP module" },
      { src: "./assets/images/capture-e-collecte/types-de-formulaires.webp", caption: "Types de formulaires", caption_en: "Form types" },
      { src: "./assets/images/capture-e-collecte/details-de-l-enquete.webp", caption: "Détails de l'enquête", caption_en: "Survey details" },
      { src: "./assets/images/capture-e-collecte/analyse-des-reponses.webp", caption: "Analyse des réponses", caption_en: "Response analysis" },
      { src: "./assets/images/capture-e-collecte/analyse-des-reponse-2.webp", caption: "Analyse des réponses (vue 2)", caption_en: "Response analysis (view 2)" },
      { src: "./assets/images/capture-e-collecte/gestions-des-utilisateurs.webp", caption: "Gestion des utilisateurs", caption_en: "User management" },
      { src: "./assets/images/capture-e-collecte/mon-profil-admin.webp", caption: "Profil administrateur", caption_en: "Admin profile" },
      { src: "./assets/images/capture-e-collecte/statistique.webp", caption: "Statistiques", caption_en: "Statistics" },
      { src: "./assets/images/capture-e-collecte/tracabilite.webp", caption: "Traçabilité", caption_en: "Audit trail" }
    ],
    desc_fr: `<h3>1. Vue d'ensemble</h3>
<p><strong>E-COLLECTE ISERP</strong> est une application mobile de collecte de données sur le terrain, conçue pour les agents enquêteurs et les administrateurs. Elle permet la gestion complète du cycle de collecte : création de formulaires, saisie de données, suivi des agents, analyses statistiques et gestion des enquêtes ISERP.</p>

<h4>Architecture technique</h4>
<ul>
  <li><strong>Application mobile</strong> : Flutter (Dart), Android et iOS</li>
  <li><strong>Backend API</strong> : Node.js + Express.js + TypeScript</li>
  <li><strong>Base de données serveur</strong> : PostgreSQL avec Prisma ORM</li>
  <li><strong>Base de données locale</strong> : SQLite (sqflite)</li>
  <li><strong>Authentification</strong> : JWT (JSON Web Tokens)</li>
</ul>

<h4>Modes de fonctionnement</h4>
<p>L'application fonctionne en <strong>mode offline-first</strong> : les données sont stockées localement (SQLite) et se synchronisent automatiquement avec le serveur lors du retour de la connectivité réseau. Ce mécanisme garantit une utilisation ininterrompue sur le terrain.</p>

<h3>2. Authentification et gestion des comptes</h3>
<ul>
  <li><strong>Écran de connexion</strong> : Validation en temps réel, visibilité du mot de passe, token JWT.</li>
  <li><strong>Écran d'inscription</strong> : Nom, prénom, email, téléphone et mot de passe. Attente de validation.</li>
  <li><strong>Mot de passe oublié et réinitialisation</strong> : Envoi de code par email.</li>
</ul>

<h3>3. Espace Agent (Utilisateur)</h3>
<ul>
  <li><strong>Tableau de bord</strong> : Statistiques personnelles, raccourcis, connectivité, notifications.</li>
  <li><strong>Profil Agent</strong> : Modification des informations, upload de photo depuis galerie/caméra.</li>
</ul>

<h3>4. Gestion des clients</h3>
<ul>
  <li><strong>Liste et carte géographique</strong> : Recherche, pull-to-refresh, mode hors-ligne, géolocalisation GPS.</li>
  <li><strong>Historique et détail</strong> : Chronologie des interactions avec chaque client.</li>
</ul>

<h3>5. Formulaires d'enquête</h3>
<ul>
  <li><strong>Saisie de données complexes</strong> : Texte, nombre, choix multiples, dates, géolocalisation et photos.</li>
  <li><strong>Saisie vocale (Speech-to-Text)</strong> : Pour accélérer la collecte des champs textuels longs sur le terrain.</li>
  <li><strong>Sauvegarde automatique</strong> : Gestion des brouillons, export PDF.</li>
</ul>

<h3>6. Module ISERP (Statistiques et Recherche)</h3>
<ul>
  <li><strong>Échantillonnage</strong> : Création d'échantillons basés sur 2 à 10 critères croisés.</li>
  <li><strong>Questionnaires quantitatifs</strong> : Une variable, deux variables, échelle de Likert. Statistiques générées automatiquement.</li>
  <li><strong>Questionnaires qualitatifs</strong> : Analyse thématique, attribution de codes, génération de thèmes via IA/API.</li>
</ul>

<h3>7. Synchronisation et mode hors-ligne</h3>
<p>Service de synchronisation <code>SyncService</code> automatique avec détection de connectivité, file d'attente (SQLite) et gestion des conflits.</p>

<h3>8. Panel d'Administration</h3>
<ul>
  <li><strong>Tableau de bord et statistiques</strong> : Statistiques globales, graphiques de tendance, analyse des réponses et export CSV.</li>
  <li><strong>Gestion</strong> : Validation des utilisateurs, gestion des types de formulaires et questions, journal d'activités, traçabilité.</li>
</ul>

<h3>9. Gamification</h3>
<p>Classement général des agents par score de performance, avec l'obtention de badges et récompenses.</p>

<h3>Récapitulatif chiffré</h3>
<div class="stats-grid">
  <div class="stat-card"><span class="stat-number">47</span><span class="stat-label">Écrans</span></div>
  <div class="stat-card"><span class="stat-number">11</span><span class="stat-label">Providers (State)</span></div>
  <div class="stat-card"><span class="stat-number">15</span><span class="stat-label">Routes API</span></div>
  <div class="stat-card"><span class="stat-number">12</span><span class="stat-label">Tables BDD</span></div>
  <div class="stat-card"><span class="stat-number">8</span><span class="stat-label">Widgets réutilisables</span></div>
  <div class="stat-card"><span class="stat-number">3</span><span class="stat-label">Services</span></div>
</div>`,
    desc_en: `<h3>1. Overview</h3>
<p><strong>E-COLLECTE ISERP</strong> is a mobile field data collection application designed for surveyors and administrators. It covers the full data collection lifecycle: form creation, data entry, agent tracking, statistical analysis, and ISERP survey management.</p>

<h4>Technical Architecture</h4>
<ul>
  <li><strong>Mobile App</strong>: Flutter (Dart), Android and iOS</li>
  <li><strong>Backend API</strong>: Node.js + Express.js + TypeScript</li>
  <li><strong>Server Database</strong>: PostgreSQL with Prisma ORM</li>
  <li><strong>Local Database</strong>: SQLite (sqflite)</li>
  <li><strong>Authentication</strong>: JWT (JSON Web Tokens)</li>
</ul>

<h4>Operational Modes</h4>
<p>The application works in an <strong>offline-first mode</strong>: data is stored locally (SQLite) and syncs automatically with the server when network connectivity is restored. This ensures uninterrupted use in the field.</p>

<h3>2. Features</h3>
<ul>
  <li><strong>Authentication & Account Management</strong>: Login, Registration with admin approval, JWT token management, and Password Reset.</li>
  <li><strong>Agent Workspace</strong>: Personalized dashboard with real-time stats, connectivity indicators, notifications, and profile management (with camera/gallery upload).</li>
  <li><strong>Client Management</strong>: Offline-first client list, interactive maps with GPS geolocation, and detailed interaction history.</li>
  <li><strong>Survey Forms</strong>: Complex data entry (text, number, multiple choice, dates, geolocation, photos), automatic draft saving, and <strong>Voice Input (Speech-to-Text)</strong>.</li>
  <li><strong>ISERP Statistics Module</strong>: Advanced sampling based on multiple criteria, Quantitative questionnaires (Likert scale, single/double variables) with auto-generated stats, and Qualitative questionnaires for thematic analysis.</li>
  <li><strong>Synchronization</strong>: Automatic <code>SyncService</code> with connectivity detection and conflict management.</li>
  <li><strong>Admin Dashboard</strong>: Global statistics, CSV data export, user validation, form management, activity logs, and traceability.</li>
  <li><strong>Gamification</strong>: Agent leaderboard based on performance scores, badges, and rewards to encourage healthy competition.</li>
</ul>

<h3>Quantitative Summary</h3>
<div class="stats-grid">
  <div class="stat-card"><span class="stat-number">47</span><span class="stat-label">Screens</span></div>
  <div class="stat-card"><span class="stat-number">11</span><span class="stat-label">State Providers</span></div>
  <div class="stat-card"><span class="stat-number">15</span><span class="stat-label">API Routes</span></div>
  <div class="stat-card"><span class="stat-number">12</span><span class="stat-label">DB Tables</span></div>
  <div class="stat-card"><span class="stat-number">8</span><span class="stat-label">Reusable Widgets</span></div>
  <div class="stat-card"><span class="stat-number">3</span><span class="stat-label">Services</span></div>
</div>`
  },
  "gke-mern": {
    title: "MERN sur Kubernetes (GKE)",
    title_en: "MERN on Kubernetes (GKE)",
    category: "Full-Stack",
    category_en: "Full-Stack",
    image: "./assets/images/capture-gcp/miniature.webp",
    github: "https://github.com/shanny-lala/mern-k8s-gke",
    demo: "",
    youtube: "",
    screenshots: [
      { src: "./assets/images/capture-gcp/le-deploiement-automatise-avec-script-d-automatisation-verification-de-la-sante-de-l-api.webp", caption: "Déploiement Automatisé", caption_en: "Automated deployment", class: "desktop" },
      { src: "./assets/images/capture-gcp/le-clou-l-autoscaling-hpa-terminal-1-monitoring-en-temps-reel-terminal-2-test-de-charge-apache-benchmark.webp", caption: "Autoscaling HPA", caption_en: "HPA autoscaling", class: "desktop" },
      { src: "./assets/images/capture-gcp/dashboard-capture-1.webp", caption: "Dashboard 1", caption_en: "Dashboard 1", class: "desktop" },
      { src: "./assets/images/capture-gcp/dashboard-capture-2.webp", caption: "Dashboard 2", caption_en: "Dashboard 2", class: "desktop" },
      { src: "./assets/images/capture-gcp/taches-capture-1.webp", caption: "Tâches 1", caption_en: "Tasks 1", class: "desktop" },
      { src: "./assets/images/capture-gcp/taches-capture-2.webp", caption: "Tâches 2", caption_en: "Tasks 2", class: "desktop" },
      { src: "./assets/images/capture-gcp/formulaire-creation-d-une-nouvelle-tache.webp", caption: "Formulaire création", caption_en: "Task creation form", class: "desktop" },
      { src: "./assets/images/capture-gcp/a-propos-capture-1.webp", caption: "À propos 1", caption_en: "About 1", class: "desktop" },
      { src: "./assets/images/capture-gcp/a-propos-capture-2.webp", caption: "À propos 2", caption_en: "About 2", class: "desktop" },
      { src: "./assets/images/capture-gcp/a-propos-capture-3.webp", caption: "À propos 3", caption_en: "About 3", class: "desktop" }
    ],
    desc_fr: `<h3>1. Vue d'ensemble</h3>
<p>Application web MERN (MongoDB, Express, React, Node.js) conteneurisée avec Docker et orchestrée par Kubernetes avec Horizontal Pod Autoscaler (HPA). Déploiement sur cluster local (Minikube) et Google Cloud Platform (GKE).</p>

<h4>Architecture</h4>
<ul>
  <li><strong>Frontend</strong> : React + Vite (Service NodePort / LoadBalancer)</li>
  <li><strong>Backend</strong> : Node.js + Express (Service ClusterIP) avec 2 à 10 pods (HPA)</li>
  <li><strong>Base de données</strong> : MongoDB (PersistentVolume)</li>
</ul>

<h3>2. Fonctionnalités et Endpoints API</h3>
<ul>
  <li><strong>Gestion des tâches</strong> : Liste (paginée avec filtrage), Création, Modification, Suppression et Statistiques agrégées.</li>
  <li><strong>Monitoring</strong> : Probes Kubernetes (Liveness via <code>/health</code>, Readiness via <code>/ready</code>).</li>
</ul>

<h3>3. Déploiement et autoscaling</h3>
<ul>
  <li><strong>Déploiement local (Minikube)</strong> : Script d'automatisation complet avec configuration du metrics-server.</li>
  <li><strong>Déploiement Cloud (GCP/GKE)</strong> : Cluster GKE provisionné, images hébergées sur GCR (Google Container Registry).</li>
  <li><strong>Test de charge</strong> : Scripts avec Apache Benchmark (ab) pour déclencher l'autoscaling CPU/Mémoire en simulant jusqu'à 10 000 requêtes.</li>
</ul>

<h3>Récapitulatif chiffré</h3>
<div class="stats-grid">
  <div class="stat-card"><span class="stat-number">GKE</span><span class="stat-label">Déploiement Cloud</span></div>
  <div class="stat-card"><span class="stat-number">HPA</span><span class="stat-label">Autoscaling</span></div>
  <div class="stat-card"><span class="stat-number">Docker</span><span class="stat-label">Multi-stage build</span></div>
  <div class="stat-card"><span class="stat-number">MERN</span><span class="stat-label">Stack complète</span></div>
</div>`,
    desc_en: `<h3>1. Overview</h3>
<p>MERN web application (MongoDB, Express, React, Node.js) containerized with Docker and orchestrated by Kubernetes with Horizontal Pod Autoscaler (HPA). Deployed on local cluster (Minikube) and Google Cloud Platform (GKE).</p>

<h4>Architecture</h4>
<ul>
  <li><strong>Frontend</strong>: React + Vite (NodePort / LoadBalancer Service)</li>
  <li><strong>Backend</strong>: Node.js + Express (ClusterIP Service) with 2 to 10 pods (HPA)</li>
  <li><strong>Database</strong>: MongoDB (PersistentVolume)</li>
</ul>

<h3>2. Features and API Endpoints</h3>
<ul>
  <li><strong>Task Management</strong>: List (paginated with filtering), Creation, Modification, Deletion, and Aggregated Statistics.</li>
  <li><strong>Monitoring</strong>: Kubernetes Probes (Liveness via <code>/health</code>, Readiness via <code>/ready</code>).</li>
</ul>

<h3>3. Deployment and Autoscaling</h3>
<ul>
  <li><strong>Local Deployment (Minikube)</strong>: Full automation script with metrics-server configuration.</li>
  <li><strong>Cloud Deployment (GCP/GKE)</strong>: Provisioned GKE cluster, images hosted on GCR (Google Container Registry).</li>
  <li><strong>Load Testing</strong>: Scripts using Apache Benchmark (ab) to trigger CPU/Memory autoscaling by simulating up to 10,000 requests.</li>
</ul>

<h3>Quantitative Summary</h3>
<div class="stats-grid">
  <div class="stat-card"><span class="stat-number">GKE</span><span class="stat-label">Cloud Deployment</span></div>
  <div class="stat-card"><span class="stat-number">HPA</span><span class="stat-label">Autoscaling</span></div>
  <div class="stat-card"><span class="stat-number">Docker</span><span class="stat-label">Multi-stage build</span></div>
  <div class="stat-card"><span class="stat-number">MERN</span><span class="stat-label">Full Stack</span></div>
</div>`
  }
};
