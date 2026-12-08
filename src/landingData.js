import { links } from "./links.js";

export function getLandingData(st, setState, actions) {
  const goto = (id) => () => actions.navigate(id);
  const lang = st.lang;
  const en = lang === "en";
  const fmt = (n) =>
    Math.round(n)
      .toString()
      .replace(/\B(?=(\d{3})+(?!\d))/g, en ? "," : " ");

  const FR = {
    navLabel: "Navigation principale",
    langLabel: "Langue",
    menuOpen: "Ouvrir le menu",
    menuClose: "Fermer le menu",
    nav1: "Produit",
    nav2: "Fonctionnalités",
    nav3: "Comment ça marche",
    nav4: "Tarifs",
    login: "Se connecter",
    ctaContact: "Nous contacter",
    contactTitle: "Parlons de votre flotte",
    contactIntro: "Une question sur VTC Control ou sa mise en place pour votre flotte ? Écrivez à notre équipe.",
    contactName: "Nom complet",
    contactEmail: "Adresse e-mail (facultatif)",
    contactMessage: "Votre message",
    contactSubmit: "Continuer sur WhatsApp",
    contactHint: "Vous pourrez relire et envoyer votre message dans WhatsApp.",
    contactEmpty: "Veuillez renseigner ce champ.",
    profilesTitle: "Trouvez votre parcours",
    profilesRoleLabel: "Votre rôle dans la flotte",
    profiles: [
      {
        role: "Propriétaire",
        title: "Évaluez ce que rapporte chaque véhicule",
        intro: "Retrouvez les chiffres dont vous avez besoin pour décider où intervenir et où investir.",
        action: "Parler de ma flotte",
        steps: [
          ["Vérifiez les versements", "Repérez les écarts entre les montants attendus et ceux qui ont été reçus."],
          ["Suivez les dépenses", "Retrouvez les coûts et les interventions associés à chaque véhicule."],
          ["Comparez les marges", "Identifiez les véhicules qui contribuent le plus à votre rentabilité."],
        ],
      },
      {
        role: "Gestionnaire",
        title: "Pilotez les opérations de votre flotte",
        intro: "Suivez les chauffeurs, les incidents et les interventions au fil de la journée.",
        action: "Parler de ma flotte",
        steps: [
          ["Suivez les courses et commissions", "Avec le module Yango, retrouvez les courses et rapprochez les versements."],
          ["Traitez les écarts", "Repérez les retards de versement et identifiez les chauffeurs à relancer."],
          ["Planifiez vos interventions", "Consultez l’historique des pannes et programmez les prochains entretiens."],
        ],
      },
      {
        role: "Chauffeur",
        title: "Suivez vos objectifs sur VTC Driver",
        intro: "Retrouvez sur votre téléphone les informations utiles pour suivre votre activité.",
        action: "Poser une question",
        steps: [
          ["Consultez vos objectifs", "Retrouvez les objectifs fixés par votre gestionnaire."],
          ["Déclarez un versement", "Renseignez le montant versé depuis l’application VTC Driver."],
          ["Suivez sa validation", "Vérifiez si votre gestionnaire a validé le versement."],
        ],
      },
    ],
    heroEyebrow: "Gestion de flotte VTC, taxi et livraison",
    heroAward: "Lauréat Orange Fab 2026",
    h1a: "Reprenez le contrôle de la rentabilité de ",
    h1c: "chaque véhicule",
    reelLabel: "Types de véhicules",
    heroSub:
      "Une vision claire de vos revenus, coûts, incidents et écarts pour prendre de meilleures décisions et protéger vos marges.",
    trust1: "Sans engagement",
    trust2: "Mise en place rapide",
    trust3: "Support inclus",
    scrollCue: "Faites défiler pour entrer",
    tagPaid: "Versement reçu",
    tagGps: "En service · 32 km/h",
    tagLate: "Retard de versement",
    pause: "Mettre la vidéo en pause",
    play: "Lire la vidéo",
    ebProduit: "Produit",
    produitTitle: "Passez du simple suivi à un contrôle total",
    produitSub:
      "Quatre leviers pour voir clair, réagir vite et faire rentrer chaque franc.",
    c1head: "Tableau de bord · aujourd’hui",
    c3head: "Marge par véhicule",
    c4ring: "objectif",
    c4r1: "Retard > 24 h → pénalité",
    c4r2: "Objectif : 140 000 / semaine",
    c4r3: "18 chauffeurs dans les clous",
    p1t: "Vision unifiée",
    p1d: "Versements, dépenses, positions et immobilisations au même endroit.",
    p2t: "Contrôle opérationnel",
    p2d: "Alertes sur écarts, retards et anomalies avant qu’ils ne coûtent cher.",
    p3t: "Rentabilité par véhicule",
    p3d: "Comparez chauffeurs et véhicules. Gardez vos meilleurs actifs, coupez les pertes.",
    p4t: "Discipline d’exploitation",
    p4d: "Objectifs, suivi et pénalités : un cadre clair pour stabiliser les résultats.",
    ebFonc: "Fonctionnalités",
    foncTitle: "Tout le contrôle, sur un seul tableau de bord.",
    foncSub:
      "Recettes, gestion, entretien, géolocalisation : du bureau au terrain.",
    bAk: "RECETTES",
    bAt: "Sécurisez vos recettes et détectez les pertes",
    bA1: "Écarts et retards de versement détectés vite",
    bA2: "Recouvrement : jour, rattrapage, exceptionnel",
    bA3: "Soldes chauffeurs mis à jour automatiquement",
    bAalt: "Calendrier des recettes",
    bBk: "PILOTAGE",
    bBt: "Standardisez la gestion, stabilisez les résultats",
    bBd: "Règles et pénalités, tableaux de bord actionnables, alertes sur baisse de performance.",
    bBalt: "Tableau de bord",
    bCk: "ENTRETIEN",
    bCt: "Réduisez les arrêts non planifiés",
    bCd: "Pannes, sinistres et entretiens tracés par véhicule, rappels d’entretien automatiques.",
    bCalt: "État de parc",
    bDk: "GÉOLOCALISATION",
    bDt: "Localisez, sécurisez, agissez au bon moment",
    bD1: "GPS véhicule + position chauffeur",
    bD2: "Alertes : sortie de zone, arrêt prolongé",
    bD3: "Alarme et immobilisation à distance",
    bDalt: "Carte des véhicules",
    bEt: "Module Yango",
    bEd: "Synchronisation des courses, suivi des commissions et réconciliation des versements, sans ressaisie.",
    bFt: "Application VTC Driver",
    bFd: "Objectifs visibles, saisie et validation des versements, position et disponibilité remontées du terrain.",
    more: "En savoir plus",
    ebRes: "Témoignages",
    resTitle: "Ils pilotent leur flotte avec VTCControl",
    prev: "Témoignage précédent",
    next: "Témoignage suivant",
    testiLabel: "Témoignages clients",
    see: "Voir le témoignage de ",
    portrait: "Portrait de ",
    ebApp: "Disponible sur",
    appTitle: "Gardez le contrôle où que vous soyez",
    appSub: "Accédez à vos données en temps réel, sur tous vos appareils.",
    appAlt: "VTCControl sur ordinateur et sur téléphone",
    ebProc: "Comment ça marche",
    procTitle: "Opérationnel en moins de 10 minutes.",
    pGoal: "Objectif",
    pFleet: "Flotte Douala",
    pPlate: "Plaque",
    pModel: "Modèle",
    pDriver: "Chauffeur",
    pStatus: "Statut",
    pWeek: "Cette semaine",
    pMonth: "Ce mois",
    pChart: "Chiffre d’affaires par jour",
    suStep: "ÉTAPE 1 SUR 3",
    suTitle: "Créer un compte",
    suSub: "Renseignez vos informations pour continuer",
    suCiv: "Civilité",
    suCivV: "Monsieur",
    suFirst: "Prénom",
    suLast: "Nom",
    suLastPh: "Entrez votre nom",
    suBtn: "Continuer",
    suHave: "Vous avez déjà un compte ?",
    suLogin: "Se connecter",
    s0head: "Créer votre espace",
    s0web: "14 jours offerts",
    s0app: "App mobile",
    s0appD: "30 jours offerts",
    s0field: "Nom de la flotte",
    s0btn: "Démarrer l’essai",
    s1head: "Véhicules",
    s1count: "12 ajoutés",
    s1tag: "Importé",
    s2head: "Tableau de bord",
    s2alert: "Retard de versement · CE 221 KD · 2 jours",
    perBase: "de base /mois",
    ebPrice: "Tarifs",
    priceTitle: "Choisissez le plan qui vous convient",
    priceSub: "Une offre adaptée à votre flotte, à votre rythme.",
    periodLabel: "Période de facturation",
    recommended: "Recommandé",
    vehicles: "véhicules",
    less: "Moins de véhicules",
    more2: "Plus de véhicules",
    subscribe: "S’abonner",
    priceNote:
      "Tous les plans incluent 14 jours d’essai gratuit · Paiement par carte Visa ou Mobile Money",
    faqTitle: "Questions fréquentes",
    faqMore: "Vous avez d’autres questions ?",
    faqMoreSub: "Notre équipe répond sous 24 h.",
    helpName: "Support VTCControl",
    helpMsg:
      "Bonjour ! Une question sur VTCControl, vos tarifs ou la mise en place ? Écrivez-nous, on vous répond.",
    helpOr: "ou par e-mail :",
    faqBtn: "Nous contacter sur WhatsApp",
    ebFinal: "Prêt à démarrer",
    finalA: "Reprenez le contrôle de",
    finalB: "votre flotte.",
    finalSub:
      "Avec VTCControl, vous savez où vous gagnez, où vous perdez et où agir en priorité.",
    footContact: "CONTACT",
    footBlurb:
      "La solution de gestion de flotte VTC, taxi et livraison qui rend chaque véhicule rentable et lisible.",
    rights: "Tous droits réservés.",
  };
  const EN = {
    navLabel: "Main navigation",
    langLabel: "Language",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    nav1: "Product",
    nav2: "Features",
    nav3: "How it works",
    nav4: "Pricing",
    login: "Log in",
    ctaContact: "Contact us",
    contactTitle: "Let’s talk about your fleet",
    contactIntro: "Have a question about VTC Control or getting started with your fleet? Write to our team.",
    contactName: "Full name",
    contactEmail: "Email address (optional)",
    contactMessage: "Your message",
    contactSubmit: "Continue on WhatsApp",
    contactHint: "You can review and send your message in WhatsApp.",
    contactEmpty: "Please fill in this field.",
    profilesTitle: "Find the right workflow for you",
    profilesRoleLabel: "Your role in the fleet",
    profiles: [
      {
        role: "Owner",
        title: "See what each vehicle earns",
        intro: "Get the figures you need to decide where to intervene and where to invest.",
        action: "Talk about my fleet",
        steps: [
          ["Check payments", "Spot differences between the amounts you expected and the amounts received."],
          ["Track spending", "Find the costs and work recorded against each vehicle."],
          ["Compare margins", "See which vehicles contribute most to your profitability."],
        ],
      },
      {
        role: "Fleet manager",
        title: "Keep on top of fleet operations",
        intro: "Track drivers, incidents and maintenance throughout the day.",
        action: "Talk about my fleet",
        steps: [
          ["Track trips and commissions", "Use the Yango module to review trips and reconcile payments."],
          ["Follow up on payment gaps", "Spot overdue payments and identify which drivers to follow up with."],
          ["Plan maintenance", "Review the breakdown history and schedule upcoming services."],
        ],
      },
      {
        role: "Driver",
        title: "Track your targets in VTC Driver",
        intro: "Find the information you need to track your work on your phone.",
        action: "Ask a question",
        steps: [
          ["Check your targets", "See the targets your fleet manager has set."],
          ["Record a payment", "Enter the amount you paid in the VTC Driver app."],
          ["Check approval", "See whether your fleet manager has approved your payment."],
        ],
      },
    ],
    heroEyebrow: "Fleet management for ride-hailing, taxi and delivery",
    heroAward: "Orange Fab 2026 laureate",
    h1a: "Take back control of the profitability of ",
    h1c: "every vehicle",
    reelLabel: "Vehicle types",
    heroSub:
      "A clear view of your revenue, costs, incidents and gaps, so you make better decisions and protect your margins.",
    trust1: "No commitment",
    trust2: "Quick setup",
    trust3: "Support included",
    scrollCue: "Scroll to step in",
    tagPaid: "Payment received",
    tagGps: "In service · 32 km/h",
    tagLate: "Late payment",
    pause: "Pause the video",
    play: "Play the video",
    ebProduit: "Product",
    produitTitle: "Go from simple tracking to total control",
    produitSub:
      "Four levers to see clearly, react fast and collect every franc.",
    c1head: "Dashboard · today",
    c3head: "Margin per vehicle",
    c4ring: "target",
    c4r1: "Late > 24 h → penalty",
    c4r2: "Target: 140,000 / week",
    c4r3: "18 drivers on track",
    p1t: "Unified view",
    p1d: "Payments, expenses, locations and downtime in one place.",
    p2t: "Operational control",
    p2d: "Alerts on gaps, delays and anomalies before they get expensive.",
    p3t: "Profitability per vehicle",
    p3d: "Compare drivers and vehicles. Keep your best assets, cut the losses.",
    p4t: "Operating discipline",
    p4d: "Targets, tracking and penalties: a clear frame to stabilize results.",
    ebFonc: "Features",
    foncTitle: "All the control, on a single dashboard.",
    foncSub:
      "Revenue, management, maintenance, tracking: from the office to the field.",
    bAk: "REVENUE",
    bAt: "Secure your revenue and spot losses",
    bA1: "Payment gaps and delays caught fast",
    bA2: "Collection: daily, catch-up, one-off",
    bA3: "Driver balances updated automatically",
    bAalt: "Revenue calendar",
    bBk: "MANAGEMENT",
    bBt: "Standardize management, stabilize results",
    bBd: "Rules and penalties, actionable dashboards, alerts when performance drops.",
    bBalt: "Dashboard",
    bCk: "MAINTENANCE",
    bCt: "Reduce unplanned downtime",
    bCd: "Breakdowns, claims and servicing tracked per vehicle, with automatic reminders.",
    bCalt: "Fleet status",
    bDk: "TRACKING",
    bDt: "Locate, secure, act at the right time",
    bD1: "Vehicle GPS + driver location",
    bD2: "Alerts: zone exit, long stop",
    bD3: "Remote alarm and immobilization",
    bDalt: "Vehicle map",
    bEt: "Yango module",
    bEd: "Ride sync, commission tracking and payment reconciliation, with no re-typing.",
    bFt: "VTC Driver app",
    bFd: "Visible targets, payment entry and approval, location and availability straight from the field.",
    more: "Learn more",
    ebRes: "Testimonials",
    resTitle: "They run their fleet with VTCControl",
    prev: "Previous testimonial",
    next: "Next testimonial",
    testiLabel: "Customer stories",
    see: "See testimonial from ",
    portrait: "Portrait of ",
    ebApp: "Available on",
    appTitle: "Stay in control wherever you are",
    appSub: "Access your data in real time, on all your devices.",
    appAlt: "VTCControl on desktop and phone",
    ebProc: "How it works",
    procTitle: "Up and running in under 10 minutes.",
    pGoal: "Target",
    pFleet: "Douala fleet",
    pPlate: "Plate",
    pModel: "Model",
    pDriver: "Driver",
    pStatus: "Status",
    pWeek: "This week",
    pMonth: "This month",
    pChart: "Daily revenue",
    suStep: "STEP 1 OF 3",
    suTitle: "Create an account",
    suSub: "Enter your details to continue",
    suCiv: "Title",
    suCivV: "Mr",
    suFirst: "First name",
    suLast: "Last name",
    suLastPh: "Enter your last name",
    suBtn: "Continue",
    suHave: "Already have an account?",
    suLogin: "Sign in",
    s0head: "Create your workspace",
    s0web: "14 days free",
    s0app: "Mobile app",
    s0appD: "30 days free",
    s0field: "Fleet name",
    s0btn: "Start the trial",
    s1head: "Vehicles",
    s1count: "12 added",
    s1tag: "Imported",
    s2head: "Dashboard",
    s2alert: "Late payment · CE 221 KD · 2 days",
    perBase: "base /month",
    ebPrice: "Pricing",
    priceTitle: "Choose the plan that suits you",
    priceSub: "An offer that fits your fleet and your pace.",
    periodLabel: "Billing period",
    recommended: "Recommended",
    vehicles: "vehicles",
    less: "Fewer vehicles",
    more2: "More vehicles",
    subscribe: "Subscribe",
    priceNote:
      "Every plan includes a 14-day free trial · Pay by Visa card or Mobile Money",
    faqTitle: "Frequently asked questions",
    faqMore: "Any other questions?",
    faqMoreSub: "Our team replies within 24 hours.",
    helpName: "VTCControl support",
    helpMsg:
      "Hello! A question about VTCControl, pricing or setup? Write to us and we will get back to you.",
    helpOr: "or by email:",
    faqBtn: "Contact us on WhatsApp",
    ebFinal: "Ready to start",
    finalA: "Take back control of",
    finalB: "your fleet.",
    finalSub:
      "With VTCControl, you know where you win, where you lose and where to act first.",
    footContact: "CONTACT",
    footBlurb:
      "The fleet management solution for ride-hailing, taxi and delivery that makes every vehicle profitable and readable.",
    rights: "All rights reserved.",
  };
  const t = en ? EN : FR;

  const segOn = {
    bg: "#FFFFFF",
    fg: "#111827",
    sh: "0 2px 6px rgba(15, 23, 42, 0.1)",
  };
  const segOff = { bg: "transparent", fg: "#64748B", sh: "none" };
  const dOn = { bg: "#FFFFFF", fg: "#111827" },
    dOff = { bg: "transparent", fg: "#64748B" };
  const setLang = (lang) => () => setState({ lang });

  const c1rows = (
    en
      ? [
          ["Paid today", "87,500", "#2554AE"],
          ["Left to collect", "312,000", "#FACC15"],
          ["Vehicles in service", "24 / 26", "#00A63E"],
          ["Immobilized", "2", "#DC2626"],
        ]
      : [
          ["Versé aujourd’hui", "87 500", "#2554AE"],
          ["Reste à encaisser", "312 000", "#FACC15"],
          ["Véhicules en service", "24 / 26", "#00A63E"],
          ["Immobilisés", "2", "#DC2626"],
        ]
  ).map(([l, v, c], i) => ({ l, v, c, d: i * 0.3 + "s" }));
  const c2toasts = (
    en
      ? [
          ["Overdue installment", "CE 221 KD · 2 days", "#FEF2F2", "#DC2626"],
          [
            "Maintenance overdue",
            "LT 116 CM · oil change",
            "#FEF9C3",
            "#A16207",
          ],
          ["Insurance expired", "LT 907 FT · on 21/11", "#EEF3FB", "#2554AE"],
        ]
      : [
          ["Échéance en retard", "CE 221 KD · 2 jours", "#FEF2F2", "#DC2626"],
          ["Entretien dépassé", "LT 116 CM · vidange", "#FEF9C3", "#A16207"],
          ["Assurance expirée", "LT 907 FT · le 21/11", "#EEF3FB", "#2554AE"],
        ]
  ).map(([tt, s, bg, c]) => ({ t: tt, s, bg, c }));
  const c3bars = [
    ["LT 482 AB", "92 %", "92%", "#2554AE", "#2554AE"],
    ["CE 554 PA", "74 %", "74%", "#8DABE0", "#111827"],
    ["LT 330 BN", "58 %", "58%", "#8DABE0", "#111827"],
    ["CE 221 KD", "31 %", "31%", "#F87171", "#DC2626"],
  ].map(([p, v, w, c, tc], i) => ({ p, v, w, c, tc, d: 0.2 + i * 0.15 + "s" }));

  const T = [
    {
      name: "Ricardo Boti",
      role: en
        ? "Fleet manager, URBAN DRIVERS"
        : "Responsable flotte chez URBAN DRIVERS",
      photo: "./assets/eca6e8f2ee0e5a4f24f5d60815d825e8.webp",
      quote: en
        ? "VTCControl helps us manage vehicles and collect revenue for owners more effectively. It has allowed us to reduce unpaid amounts, track repairs better and limit certain losses. We have also seen our revenue improve."
        : "VTCControl nous aide à mieux gérer les véhicules et la collecte des recettes pour les propriétaires. La solution nous a permis de réduire les impayés, de mieux suivre les réparations et de limiter certaines pertes. Nous avons aussi constaté une amélioration de notre chiffre d’affaires.",
    },
    {
      name: "Dominique Gnamba",
      role: en ? "Founder, Veep" : "Fondateur, Veep",
      photo: "./assets/d66e5b180d4028a09390cd1db61c2c12.webp",
      quote: en
        ? "In electric mobility, we needed a clear view of the revenue generated by our vehicles. VTCControl gives us an overview of our business and helps us see what to improve. The tool is simple to use, and we are following the upcoming features closely."
        : "Dans le secteur de la mobilité électrique, nous recherchions une solution capable de nous donner une vision claire des recettes générées par nos véhicules. VTCControl nous aide à avoir une vue d’ensemble de notre activité et à mieux identifier les points à améliorer. L’outil est simple à utiliser, et nous suivons avec intérêt les prochaines fonctionnalités.",
    },
    {
      name: "Felly Bapapa",
      role: en
        ? "Fleet manager, Yfleet Kinshasa"
        : "Responsable flotte chez Yfleet Kinshasa",
      photo: "./assets/26a8b46074083c6e2ae00d981aaa086d.webp",
      quote: en
        ? "Bringing VTCControl into our daily operations makes us more responsive. Real-time tracking and alerts, especially for vehicle maintenance and unpaid revenue, help us follow our activity day to day."
        : "L’intégration de VTCControl dans nos opérations quotidiennes nous aide à être plus réactifs. Le suivi en temps réel et les alertes, notamment pour l’entretien des véhicules et les recettes impayées, nous permettent de mieux suivre notre activité au quotidien.",
    },
  ];
  const testiList = T.map((q) => ({ ...q, alt: t.portrait + q.name }));

  const stepsTxt = en
    ? [
        ["Start your free trial", "Web (14 days) or App (30 days)."],
        [
          "Add vehicles and drivers",
          "Yango import available. Set up in minutes.",
        ],
        [
          "Track everything in real time",
          "Payments, gaps, alerts. You stay in control.",
        ],
      ]
    : [
        ["Lancez votre essai gratuit", "Web (14 jours) ou App (30 jours)."],
        [
          "Ajoutez véhicules et chauffeurs",
          "Import Yango possible. Configurez en quelques minutes.",
        ],
        [
          "Suivez tout en temps réel",
          "Versements, écarts, alertes. Vous gardez le contrôle.",
        ],
      ];
  const pr = st.proc;
  const procSteps = stepsTxt.map(([title, text], i) => {
    const on = pr === i,
      done = i < pr;
    return {
      n: String(i + 1),
      title,
      text,
      on,
      done,
      notDone: !done,
      sel: on ? "true" : "false",
      pick: () => actions.pickProcess(i),
      op: on ? 1 : done ? 0.75 : 0.45,
      lineF: "var(--pl" + i + ", " + (done ? 1 : 0) + ")",
      dotBg: on || done ? "#2554AE" : "#FFFFFF",
      dotFg: on || done ? "#FFFFFF" : "#94A3B8",
      dotBd: on || done ? "#2554AE" : "#CBD5E1",
      dotSh: on ? "0 0 0 6px rgba(37, 84, 174, 0.14)" : "none",
    };
  });
  // ---- mock-ups of the new VTCControl web app (staging, 12/2026): same labels, layout and states ----
  const IC = {
    grid: "M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z",
    car: "M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2M7 17a2 2 0 1 0 4 0a2 2 0 1 0-4 0M15 17a2 2 0 1 0 4 0a2 2 0 1 0-4 0M11 17h4",
    cal: "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z",
    wrench:
      "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",
    map: "M14.1 5.9 9.9 3.1a2 2 0 0 0-1.8 0L3.6 5.3A1 1 0 0 0 3 6.2v13.2a1 1 0 0 0 1.4.9l3.7-1.8a2 2 0 0 1 1.8 0l4.2 2.1a2 2 0 0 0 1.8 0l4.5-2.2a1 1 0 0 0 .6-.9V4.4a1 1 0 0 0-1.4-.9l-3.7 1.8a2 2 0 0 1-1.8 0zM15 5.8v15M9 3.2v15",
    wallet:
      "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",
    shield:
      "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
    users:
      "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8a4 4 0 1 0 0 8zM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
    clock: "M12 22a10 10 0 1 0 0-20a10 10 0 1 0 0 20zM12 6v6l4 2",
    bank: "M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 2l8 5H4z",
    calLate:
      "M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5M16 2v4M8 2v4M3 10h5M17.5 17.5 16 16.3V14M22 16a6 6 0 1 1-12 0a6 6 0 0 1 12 0z",
    calCheck:
      "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM9 16l2 2 4-4",
    fileAlert:
      "M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2zM12 9v4M12 17h.01",
    alert:
      "M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01",
  };
  const ui = en
    ? {
        revTitle: "Revenue",
        today: "Today",
        thDriver: "Driver · Vehicle",
        thStatus: "Status",
        thPaid: "Paid",
        synth: "Daily summary",
        paid: "Paid",
        unpaid: "Unpaid",
        expected: "Expected revenue",
        owner: "Owner",
        leftCol: "Left to collect",
        inService: "Vehicles in service",
        paidCount: "Revenue paid",
        todo: "To handle",
        todoN: "15",
        chipVeh: "Vehicles",
        chipDrv: "Drivers",
        dayRev: "Today’s revenue",
        crumbParc: "Fleet",
        vehTitle: "Vehicle list",
        grid: "Grid",
        list: "List",
        crumbHome: "Overview",
        hello: "Hello",
        helloSub:
          "Collect on time, follow up at the right moment, keep every vehicle on the road.",
        chart: "Payments, last 7 days",
        seeAll: "See all",
      }
    : {
        revTitle: "Revenus",
        today: "Aujourd’hui",
        thDriver: "Chauffeur · Véhicule",
        thStatus: "Statut",
        thPaid: "Versé",
        synth: "Synthèse du jour",
        paid: "Versé",
        unpaid: "Non versé",
        expected: "Recettes attendues",
        owner: "Propriétaire",
        leftCol: "Reste à encaisser",
        inService: "Véhicules en service",
        paidCount: "Recettes versées",
        todo: "À traiter",
        todoN: "15",
        chipVeh: "Véhicules",
        chipDrv: "Chauffeurs",
        dayRev: "Recettes du jour",
        crumbParc: "Parc",
        vehTitle: "Liste des véhicules",
        grid: "Grille",
        list: "Liste",
        crumbHome: "Vue d’ensemble",
        hello: "Bonjour",
        helloSub:
          "Encaissez à l’heure, relancez au bon moment, gardez chaque véhicule sur la route.",
        chart: "Versements des 7 derniers jours",
        seeAll: "Voir tout",
      };
  // Revenus: same five drivers as the official demo video (38 000 / 69 000 = 55 %)
  const ST = {
    ok: [en ? "Paid" : "Versée", "#DCFCE7", "#15803D"],
    part: [en ? "Partly paid" : "Partiellement versée", "#DBEAFE", "#1D4ED8"],
    wait: [en ? "Expected" : "Attendue", "#FEF3C7", "#A16207"],
  };
  const revRows = [
    [
      "Amadou Bance",
      "Toyota Corolla",
      "AB",
      "ok",
      en ? "Today 09:12" : "Aujourd’hui 09:12",
      15000,
      15000,
      "#DBEAFE",
      "#1D4ED8",
    ],
    [
      "Kouassi N’Guessan",
      "Hyundai Accent",
      "KN",
      "ok",
      en ? "Today 10:40" : "Aujourd’hui 10:40",
      15000,
      15000,
      "#EDE9FE",
      "#6D28D9",
    ],
    [
      "Fatou Sow",
      "Suzuki Swift",
      "FS",
      "part",
      (en ? "Left " : "Reste ") + fmt(4000),
      8000,
      12000,
      "#DBEAFE",
      "#1D4ED8",
    ],
    [
      "Serge Etoundi",
      "Toyota Yaris",
      "SE",
      "wait",
      en ? "Before 8:00 pm" : "Avant 20:00",
      0,
      15000,
      "#FEF3C7",
      "#A16207",
    ],
    [
      "Ibrahim Diallo",
      "Kia Picanto",
      "ID",
      "wait",
      en ? "Before 8:00 pm" : "Avant 20:00",
      0,
      12000,
      "#FFEDD5",
      "#C2410C",
    ],
  ].map(([n, v, i, s, s2, a, of, avBg, avFg], k) => {
    const pct = a / of;
    return {
      n,
      v,
      i,
      s: ST[s][0],
      sBg: ST[s][1],
      sFg: ST[s][2],
      s2,
      amt: fmt(a),
      of: (en ? "of " : "sur ") + fmt(of),
      avBg,
      avFg,
      rc: pct >= 1 ? "#16A34A" : "#2554AE",
      dash: (75.4 * pct).toFixed(1) + " 99",
      d: 0.1 + k * 0.1 + "s",
    };
  });
  // Tableau de bord › À traiter
  const todoRows = (
    en
      ? [
          ["Overdue installments", "4", "r", IC.calLate],
          ["Installments due within 7 days", "2", "y", IC.calCheck],
          ["Immobilized, no intervention", "1", "y", IC.fileAlert],
          ["Overdue maintenance", "3", "r", IC.wrench],
          ["Non-compliant files", "5", "r", IC.shield],
        ]
      : [
          ["Échéances en retard", "4", "r", IC.calLate],
          ["Échéances à régler sous 7 jours", "2", "y", IC.calCheck],
          ["Immobilisés sans intervention", "1", "y", IC.fileAlert],
          ["Entretiens dépassés", "3", "r", IC.wrench],
          ["Dossiers non conformes", "5", "r", IC.shield],
        ]
  ).map(([l, n, tone, ic], k) => ({
    l,
    n,
    ic,
    bg: tone === "r" ? "#FEE2E2" : "#FEF3C7",
    fg: tone === "r" ? "#DC2626" : "#B45309",
    d: 0.1 + k * 0.08 + "s",
  }));
  // État du parc › Pannes et maintenance
  const tagU = { tag: "Urgent", tFg: "#B91C1C", tBd: "#FCA5A5" },
    tagN = {
      tag: en ? "Not urgent" : "Non urgent",
      tFg: "#4B5563",
      tBd: "#D1D5DB",
    };
  const kcard = (p, m, id, l1, l2, cat, tg, ic, ibg, ifg, k, sel) => ({
    p,
    m,
    id,
    l1,
    l2,
    cat,
    ...tg,
    ic,
    ibg,
    ifg,
    d: 0.15 + k * 0.12 + "s",
    bd: sel ? "#2554AE" : "#E5E7EB",
    sh: sel ? "0 0 0 1px #2554AE" : "none",
  });
  const kbCols = [
    {
      title: en ? "Breakdown reported" : "Panne signalée",
      dot: "#DC2626",
      n: "2",
      nBg: "#FEE2E2",
      nFg: "#B91C1C",
      cards: [
        kcard(
          "LT 482 AB",
          "Hyundai Accent",
          "PN-0044",
          en ? "Reported 28/11 at 14:10" : "Constaté le 28/11 à 14:10",
          en ? "Immobilized for 3 days" : "Immobilisé depuis 3 jours",
          en ? "Engine" : "Moteur",
          tagU,
          IC.alert,
          "#FEE2E2",
          "#DC2626",
          0,
          true,
        ),
        kcard(
          "CE 554 PA",
          "Toyota Yaris",
          "PN-0042",
          en ? "Reported 27/11 at 22:57" : "Constaté le 27/11 à 22:57",
          en ? "Parts to identify" : "Éléments à identifier",
          en ? "Brakes" : "Freins",
          tagN,
          IC.wrench,
          "#FEF3C7",
          "#B45309",
          1,
          false,
        ),
      ],
    },
    {
      title: en ? "In repair" : "En réparation",
      dot: "#9CA3AF",
      n: "2",
      nBg: "#E5E7EB",
      nFg: "#374151",
      cards: [
        kcard(
          "LT 330 BN",
          "Nissan Navara",
          "PN-0039",
          en ? "Garage Akwa · MT-0026" : "Garage Akwa · MT-0026",
          en ? "Back on 03/12" : "Retour prévu le 03/12",
          en ? "Bodywork" : "Carrosserie",
          tagU,
          IC.wrench,
          "#EEF2F9",
          "#2554AE",
          2,
          false,
        ),
        kcard(
          "LT 116 CM",
          "Suzuki Dzire",
          "PN-0037",
          "Garage Bonabéri · MT-0024",
          en ? "Back on 05/12" : "Retour prévu le 05/12",
          en ? "Oil change" : "Vidange",
          tagN,
          IC.wrench,
          "#EEF2F9",
          "#2554AE",
          3,
          false,
        ),
      ],
    },
  ];

  const SIDE = [
    IC.grid,
    IC.car,
    IC.cal,
    IC.wrench,
    IC.map,
    IC.wallet,
    IC.shield,
  ];
  const sideOn = [-1, 1, 0][pr];
  const procSide = SIDE.map((d, i) => ({
    d,
    bg: i === sideOn ? "#E3EAF6" : "transparent",
    fg: i === sideOn ? "#1F4FA9" : "#4B5563",
  }));
  // Parc › Véhicules (grid view)
  const vcard = (p, n, i, h, x, on, k) => ({
    p,
    n,
    i,
    h,
    x,
    avD: on ? "flex" : "none",
    dot: on ? "#16A34A" : "transparent",
    d: k * 0.1 + "s",
  });
  const vehCols = [
    {
      title: en ? "In service" : "En service",
      dot: "#16A34A",
      n: "10",
      nBg: "#DCFCE7",
      nFg: "#15803D",
      cards: [
        vcard(
          "LT 7312 KF",
          "Paul Mbarga",
          "PM",
          "06:00 → 22:00",
          en ? "ends in 6 h 53" : "fin dans 6 h 53",
          true,
          0,
        ),
        vcard(
          "AA 4287 GF",
          "Aïcha Ndiaye",
          "AN",
          "08:00 → 23:00",
          en ? "ends in 7 h 53" : "fin dans 7 h 53",
          true,
          1,
        ),
        vcard(
          "KS 9924 TP",
          "Serge Tchoua",
          "ST",
          "06:00 → 22:00",
          en ? "ends in 6 h 53" : "fin dans 6 h 53",
          true,
          2,
        ),
      ],
    },
    {
      title: en ? "To set up" : "À configurer",
      dot: "#EAB308",
      n: "2",
      nBg: "#FEF3C7",
      nFg: "#A16207",
      cards: [
        vcard(
          "LT 116 CM",
          en ? "No driver assigned" : "Aucun chauffeur affecté",
          "",
          en ? "No schedule" : "Aucun programme",
          en ? "just added" : "à l’instant",
          false,
          3,
        ),
        vcard(
          "CE 554 PA",
          en ? "No driver assigned" : "Aucun chauffeur affecté",
          "",
          en ? "No schedule" : "Aucun programme",
          en ? "just added" : "à l’instant",
          false,
          4,
        ),
      ],
    },
  ];
  // Vue d'ensemble › Tableau de bord
  const helloMets = (
    en
      ? [
          ["Revenue", 1248500],
          ["Total expenses", 342000],
          ["Amount to pay out", 906500],
        ]
      : [
          ["Chiffre d’affaires", 1248500],
          ["Total des dépenses", 342000],
          ["Montant à verser", 906500],
        ]
  ).map(([l, v]) => ({ l, v: fmt(v) }));
  const s2kpis = [
    [
      en ? "Paid today" : "Versé aujourd’hui",
      fmt(87500),
      (en ? "of " : "sur ") + fmt(120000) + (en ? " expected" : " attendus"),
      "transparent",
      "#6B7280",
      IC.wallet,
      "#DCFCE7",
      "#15803D",
    ],
    [
      en ? "Left to collect" : "Reste à encaisser",
      fmt(312000),
      en ? "14 unpaid revenues" : "14 recettes non versées",
      "#FEF08A",
      "#713F12",
      IC.clock,
      "#FEF3C7",
      "#B45309",
    ],
    [
      en ? "Available balance" : "Solde disponible",
      fmt(2450000),
      en ? "all accounts" : "tous comptes",
      "transparent",
      "#6B7280",
      IC.bank,
      "#E3EAF6",
      "#1F4FA9",
    ],
  ].map(([l, v, sub, cBg, cFg, ic, ibg, ifg], k) => ({
    l,
    v,
    sub,
    cBg,
    cFg,
    ic,
    ibg,
    ifg,
    d: 0.1 + k * 0.1 + "s",
  }));
  const days = en
    ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Yest."]
    : ["lun.", "mar.", "mer.", "jeu.", "ven.", "sam.", "Hier"];
  const s2bars = [62, 78, 55, 84, 70, 92, 73].map((v, i) => ({
    h: v + "%",
    x: days[i],
    c: i === 6 ? "#2554AE" : "#C7D5EE",
    w: i === 6 ? "700" : "400",
    tc: i === 6 ? "#111827" : "#94A3B8",
    d: 0.15 + i * 0.05 + "s",
  }));

  // Billing period: the monthly price shown is the discounted monthly equivalent.
  const P = en
    ? [
        ["Monthly", "", 1, "per month"],
        ["Quarterly", "−5%", 0.95, "per month, billed quarterly"],
        ["Yearly", "−15%", 0.85, "per month, billed yearly"],
      ]
    : [
        ["Mensuel", "", 1, "par mois"],
        ["Trimestriel", "−5 %", 0.95, "par mois, facturé au trimestre"],
        ["Annuel", "−15 %", 0.85, "par mois, facturé à l’année"],
      ];
  const periods = P.map(([label, badge], i) => ({
    label,
    badge,
    hasBadge: !!badge,
    sel: st.period === i ? "true" : "false",
    pick: () => setState({ period: i }),
  }));
  const per = P[st.period];
  const amt = (n) => fmt(Math.round((n * per[2]) / 500) * 500);
  const veh = en ? "vehicles" : "véhicules";
  const debit = en
    ? "Auto-debit, cancel anytime"
    : "Prélèvement auto, résiliable";
  const F = en
    ? {
        acc: "Accounting",
        ai: "AI assistant",
        ch: "Expenses",
        im: "Immobilisations",
        co: "Contracts",
        ma: "Breaches",
        pl: "Planning",
      }
    : {
        acc: "Comptabilité",
        ai: "Assistant IA",
        ch: "Charges",
        im: "Immobilisations",
        co: "Contrats",
        ma: "Manquements",
        pl: "Planning",
      };
  const plansDef = [
    {
      name: "Essentiel",
      nameEn: "Essential",
      from: false,
      price: 50000,
      tiers: ["1–5", "6–10"].map((r) => r + " " + veh),
      base: 50000,
      features: [debit, F.acc, F.ai, F.ch, F.co, F.ma, F.pl],
    },
    {
      name: "Performance",
      nameEn: "Performance",
      from: true,
      price: 150000,
      rec: true,
      tiers: ["11–15", "16–20", "21–25", "26–30"].map((r) => r + " " + veh),
      base: 150000,
      features: [debit, F.acc, F.ai, F.ch, F.im, F.co, F.ma],
    },
    {
      name: "Croissance",
      nameEn: "Growth",
      from: true,
      price: 200000,
      tiers: [
        "31–35",
        "36–40",
        "41–45",
        "46–50",
        "51–100",
        "101–200",
        "201–300",
        "301–400",
        "401–500",
      ].map((r) => r + " " + veh),
      base: 200000,
      features: [debit, F.acc, F.ai, F.ch, F.im, F.co, F.ma],
    },
    {
      name: "Sur mesure",
      nameEn: "Custom",
      quote: true,
      tiers: ["501–750", "751–1 000", en ? "1,000+" : "1 000 +"].map(
        (r) => r + " " + veh,
      ),
      features: en
        ? ["Everything in Growth", "A price set with you, based on your fleet"]
        : [
            "Tout ce que comprend Croissance",
            "Un prix fixé avec vous, selon votre parc",
          ],
    },
  ];
  const plans = plansDef.map((pl, k) => {
    const n = pl.tiers.length,
      i = Math.min(st.steps[k] || 0, n - 1);
    const setI = (j) => () => {
      const s2 = st.steps.slice();
      s2[k] = j;
      setState({ steps: s2 });
    };
    const name = en ? pl.nameEn : pl.name;
    return {
      name,
      rec: !!pl.rec,
      wrapCls: pl.rec ? "rd-plan-rec" : "",
      d: k * 0.12 + "s",
      from: pl.from ? (en ? "From" : "À partir de") : "",
      amt: pl.quote ? (en ? "Quote" : "Devis") : amt(pl.price),
      cur: pl.quote ? "" : "XOF",
      unit: pl.quote
        ? en
          ? "tailored to your fleet"
          : "adapté à votre parc"
        : per[3],
      tier: pl.tiers[i],
      dec: setI(Math.max(0, i - 1)),
      inc: setI(Math.min(n - 1, i + 1)),
      atMin: i === 0,
      atMax: i === n - 1,
      decOp: i === 0 ? 0.35 : 1,
      incOp: i === n - 1 ? 0.35 : 1,
      isContact: !!pl.quote,
      cta: pl.quote
        ? en
          ? "Contact us"
          : "Nous contacter"
        : (en ? "Choose " : "Choisir ") + name,
      ctaCls: pl.rec ? "rd-btn-y" : "rd-plan-cta-n",
      features: pl.features,
      hasBase: !!pl.base,
      baseAmt: pl.base ? fmt(pl.base) : "",
      shown: st.pAll ? pl.features : pl.features.slice(0, pl.base ? 3 : 4),
      hasMore: pl.features.length > (pl.base ? 3 : 4),
      moreExp: st.pAll ? "true" : "false",
      moreRot: st.pAll ? "180deg" : "0deg",
      moreLabel: st.pAll
        ? en
          ? "See less"
          : "Voir moins"
        : en
          ? "See all " + (pl.features.length + (pl.base ? 1 : 0)) + " features"
          : "Voir les " +
            (pl.features.length + (pl.base ? 1 : 0)) +
            " avantages",
      // one toggle for every card: opening one plan opens them all
      toggleMore: () => setState({ pAll: !st.pAll }),
    };
  });

  const faq = (
    en
      ? [
          [
            "Who is VTCControl for?",
            "Ride-hailing entrepreneurs, investors, fleet managers and transport companies who want more control over their business and better profitability.",
          ],
          [
            "What can I track with VTCControl?",
            "Your vehicles, drivers, payments, expenses and the key indicators you need to run your fleet.",
          ],
          [
            "How long does it take to get started?",
            "Getting started is quick. Once your vehicles and drivers are added, you can start using your data right away.",
          ],
          [
            "Is GPS required?",
            "No. Tracking can use a vehicle GPS or, in some cases, the driver’s phone with their consent.",
          ],
          [
            "Can I try it before paying?",
            "Yes. A trial period lets you discover the solution before subscribing.",
          ],
          [
            "Is my data secure?",
            "Yes. Strong authentication, data encryption and custom access rights help protect your information.",
          ],
          [
            "Which payment methods are available?",
            "Visa card and Mobile Money.",
          ],
        ]
      : [
          [
            "À qui s’adresse VTCControl ?",
            "Aux entrepreneurs VTC, investisseurs, gestionnaires de flotte et entreprises de transport qui veulent mieux contrôler leur activité et améliorer leur rentabilité.",
          ],
          [
            "Que puis-je suivre avec VTCControl ?",
            "Vos véhicules, vos chauffeurs, vos versements, vos dépenses et les principaux indicateurs utiles à la gestion de votre flotte.",
          ],
          [
            "Combien de temps faut-il pour démarrer ?",
            "La prise en main est rapide. Après ajout des véhicules et chauffeurs, vous pouvez commencer à exploiter vos données rapidement.",
          ],
          [
            "Le GPS est-il obligatoire ?",
            "Non. Le suivi peut se faire via un GPS véhicule ou, selon les cas, via le téléphone du chauffeur avec son accord.",
          ],
          [
            "Puis-je tester la solution avant de payer ?",
            "Oui. Une période d’essai vous permet de découvrir la solution avant abonnement.",
          ],
          [
            "Mes données sont-elles sécurisées ?",
            "Oui. Authentification renforcée, chiffrement des données et accès personnalisés contribuent à protéger vos informations.",
          ],
          [
            "Quels sont les moyens de paiement disponibles ?",
            "Carte Visa et Mobile Money.",
          ],
        ]
  ).map(([q, a], i) => ({ q, a, open: i === 0 }));

  const footCols = [
    {
      title: en ? "PRODUCT" : "PRODUIT",
      items: [
        [t.nav2, "#fonctionnalites"],
        [t.nav4, "#tarifs"],
        ["FAQ", "#faq"],
      ],
    },
    {
      title: en ? "COMPANY" : "ENTREPRISE",
      items: [
        [en ? "About us" : "À propos de nous", links.about],
        ["Contact", links.contact],
      ],
    },
    {
      title: en ? "LEGAL" : "LÉGAL",
      items: [
        [en ? "Legal notice" : "Mentions légales", links.legal],
        [en ? "Terms of use" : "CGU", links.terms],
        [en ? "WhatsApp support" : "Support WhatsApp", links.whatsapp],
      ],
    },
  ].map(({ title, items }) => ({
    title,
    items: items.map(([label, href]) => ({ label, href })),
  }));

  const slides = [
    [
      "./assets/hero-cars-poster.webp",
      "50% 50%",
      "50% 50%",
      1,
      "Voitures",
      "Cars",
      import.meta.env.VITE_HERO_VIDEO_URL || "./assets/hero-cars.mp4",
    ],
    [
      "./assets/hero-trucks-poster.webp",
      "50% 50%",
      "50% 50%",
      1,
      "Camions",
      "Trucks",
      "./assets/hero-trucks.mp4",
    ],
    [
      "./assets/hero-motorcycles-poster.webp",
      "50% 50%",
      "50% 50%",
      1,
      "Motos",
      "Motorbikes",
      "./assets/hero-motorcycles.mp4",
    ],
    [
      "./assets/hero-fleet-poster.webp",
      "50% 50%",
      "50% 50%",
      1,
      "Toute la flotte",
      "Whole fleet",
      "./assets/hero-fleet.mp4",
    ],
  ].map(([src, pos, origin, sc, fr, enl, video], i) => ({
    src,
    pos,
    origin,
    video,
    s: sc,
    label: en ? enl : fr,
    sel: st.slide === i ? "true" : "false",
    progCls: st.slide === i ? "is-on" : "",
    pick: () => setState({ slide: i }),
  }));

  const reelPlaying = st.heroActive && st.playing && !st.menu;
  return {
    slides,
    activeSlideIndex: st.slide,
    nextSlide: actions.nextSlide,
    reelPlaying,
    t,
    lang,
    yes: true,
    fr: { ...(en ? segOff : segOn), pressed: en ? "false" : "true" },
    en: { ...(en ? segOn : segOff), pressed: en ? "true" : "false" },
    frDark: en ? dOff : dOn,
    enDark: en ? dOn : dOff,
    setFr: setLang("fr"),
    setEn: setLang("en"),
    navCls: st.navSolid ? "rd-nav-solid" : "",
    navShadow: "0 10px 30px rgba(10, 26, 56, 0.10)",
    enterHero: () => actions.enterHero(),
    slideNum: "0" + (st.slide + 1),
    slideLabel: slides[st.slide].label,
    menuOpen: st.menu,
    menuExpanded: st.menu ? "true" : "false",
    toggleMenu: () => setState({ menu: !st.menu }),
    goProduit: goto("produit"),
    goFonc: goto("fonctionnalites"),
    goProcess: goto("process"),
    goTarifs: goto("tarifs"),
    goFaq: goto("faq"),
    goContact: (event) => {
      event.preventDefault();
      actions.navigate("contact");
    },
    playing: st.playing,
    notPlaying: !st.playing,
    pausedCls: reelPlaying ? "" : "rd-paused",
    playLabel: st.playing ? t.pause : t.play,
    togglePlay: actions.togglePlay,
    c1rows,
    c2toasts,
    c3bars,
    testiList,
    tcarPrev: () => actions.moveTestimonials(-1),
    tcarNext: () => actions.moveTestimonials(1),

    procSteps,
    proc: { s0: st.proc === 0, s1: st.proc === 1, s2: st.proc === 2 },
    procWinCls: st.proc === 0 ? "rd-pwin-auth" : "",
    s2kpis,
    procSide,
    s2bars,
    procFleetN: ["0", "12", "12"][st.proc],
    procDrvN: ["0", "10", "10"][st.proc],
    procGoal: ["0 %", "24 %", "73 %"][st.proc],
    procPaid: ["0", fmt(28500), fmt(87500)][st.proc],
    procRing: ["0 99", "15 99", "46 99"][st.proc],
    procBell: ["0", "2", "15"][st.proc],
    ui,
    revRows,
    todoRows,
    kbCols,
    vehCols,
    helloMets,
    icCar: IC.car,
    icUsers: IC.users,
    devSide: SIDE.map((d, i) => ({
      d,
      bg: i === 0 ? "#E3EAF6" : "transparent",
      fg: i === 0 ? "#1F4FA9" : "#4B5563",
    })),
    devTabs: [
      [IC.grid, en ? "Home" : "Accueil"],
      [IC.car, en ? "Fleet" : "Parc"],
      [IC.wallet, "Finances"],
      [IC.users, en ? "Drivers" : "Chauffeurs"],
    ].map(([d, l], i) => ({ d, l, c: i === 0 ? "#1F4FA9" : "#9CA3AF" })),
    periods,
    plans,
    faq,
    footCols,
  };
}
