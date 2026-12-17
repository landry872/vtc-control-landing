import { links } from "./links.js";

export function getLandingData(st, setState, actions) {
  const goto = (id) => () => actions.navigate(id);
  const lang = st.lang;
  const en = lang === "en";
  const fmt = (n) =>
    Math.round(n)
      .toString()
      .replace(/\B(?=(\d{3})+(?!\d))/g, " ");

  const FR = {
    siteTitle: "VTC Control | Gestion de flotte VTC, taxi et livraison",
    siteDescription: "Pilotez vos véhicules, vos chauffeurs et vos recettes depuis un seul tableau de bord avec VTC Control.",
    navLabel: "Navigation principale",
    navHome: "VTC Control, retour à l'accueil",
    storeApple: "Télécharger VTC Control sur l'App Store",
    storeGoogle: "Télécharger VTC Control sur Google Play",
    langLabel: "Langue",
    menuOpen: "Ouvrir le menu",
    menuClose: "Fermer le menu",
    nav1: "Produit",
    nav2: "Fonctionnalités",
    nav3: "Comment ça marche",
    nav4: "Tarifs",
    navAudience: "Pour qui",
    audienceTitle: "Ce que VTC Control change pour vous.",
    audienceCarousel: "carrousel",
    audienceInstructions: "Utilisez les flèches gauche et droite pour changer de carte",
    audiencePagination: "Choisir un profil",
    audiencePrevious: "Profil précédent",
    audienceNext: "Profil suivant",
    audienceCards: [
      {
        title: "Entrepreneur, investisseur",
        copy: "Même à distance, voyez ce que chaque véhicule a rapporté aujourd’hui et repérez les versements qu’il reste à encaisser.",
        points: [
          "Vos recettes du jour et ce qui reste à encaisser.",
          "Une alerte dès qu'un versement manque ou est incomplet.",
          "Avec le suivi GPS, localisez et bloquez à distance les véhicules équipés.",
          "Le suivi des pannes et des entretiens.",
        ],
      },
      {
        title: "Entreprise de flotte",
        copy: "Votre équipe voit les versements attendus sur toute la flotte et sait quels chauffeurs relancer et pour quel montant.",
        points: [
          "Un tableau de bord pour toute la flotte.",
          "Les chauffeurs à relancer et les montants encore dus.",
          "Le rapprochement des courses et versements Yango.",
          "La comptabilité et la marge de chaque véhicule.",
        ],
      },
      {
        title: "Et vos chauffeurs ?",
        copy: "Chaque chauffeur consulte son objectif et déclare son versement dans VTC Driver. Vous pouvez le valider dans votre espace.",
        points: [
          "Leurs objectifs de recette et leur progression.",
          "La déclaration de leurs versements, validée par vous.",
          "Le signalement d'une panne ou d'un sinistre en quelques secondes.",
          "Les missions et consignes que vous leur confiez.",
        ],
      },
    ],
    login: "Se connecter",
    ctaContact: "Demander une démo",
    heroAward: "Lauréat Orange Fab 2026",
    h1a: "Reprenez le contrôle de la rentabilité de ",
    h1c: "chaque véhicule.",
    reelLabel: "Types de véhicules",
    heroSub:
      "Suivez les versements de vos chauffeurs, les dépenses et les entretiens de votre flotte. Voyez ce que chaque véhicule vous rapporte.",
    heroProcess: "Voir comment ça marche",
    partnersTitle: "Nos clients et partenaires",
    constatTitle: "Une flotte gérée sur WhatsApp perd de l'argent sans le voir.",
    constatIntro: "Appels, messages, fichiers Excel : l'information est partout, et les pertes passent inaperçues.",
    constatMessage: "Patron, je verse demain.",
    constatLate: "Versement en retard",
    constatVehicleStatus: (days) => `Immobilisé depuis ${days} ${days === 1 ? "jour" : "jours"}`,
    constatMapStatus: "Position inconnue",
    constatLastSignal: "Dernier signal il y a 3 jours",
    constatCards: [
      ["Des versements qui manquent.", "Un chauffeur verse moins que prévu, un autre saute un jour. À la fin du mois, l'écart est là."],
      ["Des véhicules à l'arrêt.", "Une panne mal suivie, un entretien oublié : chaque jour d'arrêt est un jour sans recette."],
      ["Des véhicules qu'on ne voit pas.", "Où est la voiture ? Qui la conduit ? Sans suivi, impossible de le savoir."],
    ],
    trust1: "Sans engagement",
    trust2: "Mise en place rapide",
    trust3: "Support inclus",
    tagPaid: "Versement reçu",
    tagGps: "En service · 32 km/h",
    tagLate: "Retard de versement",
    pause: "Mettre la vidéo en pause",
    play: "Lire la vidéo",
    featuresTitle: "Tout ce qu'il faut pour gagner plus avec chaque véhicule.",
    featureTiles: [
      {
        title: "Vos recettes, sans angle mort.",
        points: [
          "Versements en espèces, Orange Money ou MTN MoMo.",
          "Retards et écarts repérés tout de suite.",
          "Dettes et avances suivies par chauffeur.",
          "Soldes mis à jour automatiquement.",
        ],
      },
      {
        title: "Votre marge, véhicule par véhicule.",
        points: [
          "Recettes moins dépenses : la rentabilité réelle de chaque véhicule.",
          "Comptabilité intégrée.",
        ],
      },
      {
        title: "Moins de jours à l'arrêt.",
        points: [
          "Pannes et sinistres suivis jusqu'à la réparation.",
          "Rappels d'entretien avant l'échéance.",
          "Assurances et documents à jour.",
          "Historique complet de chaque véhicule.",
        ],
      },
      {
        title: "Des règles claires pour vos chauffeurs.",
        points: [
          "Objectifs de recette.",
          "Pénalités de retard.",
          "Classement des chauffeurs et des véhicules.",
        ],
      },
      {
        title: "Suivez vos véhicules avec Ewatrack.",
        label: "Service complémentaire · GPS",
        points: [
          "Position et trajets en temps réel.",
          "Alerte si un véhicule sort de sa zone ou reste trop longtemps à l'arrêt.",
          "Alarme et blocage à distance.",
        ],
      },
      {
        title: "Yango, sans double saisie.",
        points: [
          "Connectez votre compte partenaire Yango pour synchroniser vos courses.",
          "Commissions suivies.",
          "Versements rapprochés.",
        ],
      },
      {
        title: "Un assistant IA.",
        description: "Posez une question sur votre flotte, il vous répond en quelques secondes.",
      },
    ],
    c3head: "Marge par véhicule",
    c4ring: "objectif",
    bAalt: "Tableau des revenus et synthèse du jour",
    bCalt: "État de parc",
    bDalt: "Carte des véhicules",
    resTitle: "Ils pilotent leur flotte avec VTC Control.",
    portrait: "Portrait de ",
    ebProc: "Comment ça marche",
    procTitle: "Prenez en main la gestion de votre flotte.",
    procIntro: "Configurez votre espace avec l’aide de notre équipe, puis retrouvez au même endroit les données dont vous avez besoin au quotidien.",
    procGpsTitle: "Suivi GPS avec Ewatrack",
    procGpsLabel: "Service complémentaire",
    procGpsCopy: "Si vous souhaitez localiser vos véhicules en temps réel et recevoir des alertes, nos techniciens peuvent installer un boîtier Ewatrack. Si votre flotte est déjà équipée, nous vérifions la compatibilité de vos boîtiers.",
    procPhotoAlt: "Un technicien installe un boîtier GPS dans un véhicule.",
    pGoal: "Objectif",
    pFleet: "Flotte Douala",
    pPlate: "Plaque",
    pModel: "Modèle",
    pDriver: "Chauffeur",
    pStatus: "Statut",
    pWeek: "Cette semaine",
    pMonth: "Ce mois",
    pChart: "Chiffre d’affaires par jour",
    s1head: "Véhicules",
    s1count: "12 ajoutés",
    s1tag: "Importé",
    s2head: "Tableau de bord",
    s2alert: "Retard de versement · CE 221 KD · 2 jours",
    priceTitle: "Choisissez la formule adaptée à votre flotte.",
    priceSub: "Un abonnement adapté au nombre de véhicules que vous gérez.",
    priceBilling: "L’abonnement est réglé par prélèvement automatique et peut être résilié.",
    priceGps: "Le boîtier GPS Ewatrack et son installation sont proposés en plus de l'abonnement.",
    periodLabel: "Période de facturation",
    recommended: "Recommandé",
    vehicles: "véhicules",
    less: "Moins de véhicules",
    more2: "Plus de véhicules",
    subscribe: "S'abonner",
    faqTitle: "Questions fréquentes.",
    faqMore: "Vous avez d’autres questions ?",
    faqMoreSub: "Notre équipe répond sous 24 h.",
    helpName: "Support VTC Control",
    helpMsg:
      "Bonjour ! Une question sur VTC Control, vos tarifs ou la mise en place ? Écrivez-nous, on vous répond.",
    helpOr: "ou par e-mail :",
    contactTitle: "Prêt à voir ce que rapporte vraiment chaque véhicule ?",
    contactIntro: "Demandez une démo : un conseiller vous montre VTC Control avec des exemples adaptés à votre flotte.",
    contactAssurances: ["Accompagnement à la prise en main.", "Une équipe basée en Côte d’Ivoire.", "Installation du GPS par nos techniciens, si vous choisissez cette option."],
    contactName: "Nom complet",
    contactPhone: "Téléphone / WhatsApp",
    contactDialCode: "Indicatif téléphonique",
    contactCompany: "Entreprise",
    contactFleet: "Taille de la flotte",
    contactFleetPrompt: "Sélectionnez une taille",
    contactFleetOptions: ["1 à 10 véhicules","11 à 50 véhicules","51 à 100 véhicules","Plus de 100 véhicules"],
    contactCity: "Ville",
    contactMessage: "Message",
    contactOptional: "(facultatif)",
    contactSubmit: "Demander ma démo",
    contactSubject: "Demande de démo VTC Control",
    contactEmpty: "Veuillez renseigner ce champ.",
    contactPhoneInvalid: "Saisissez un numéro de téléphone valide.",
    contactHandoff: "Envoyez le message depuis votre messagerie pour transmettre votre demande.",
    contactOpenEmail: "Ouvrir le message",
    contactConfirm: "J’ai envoyé le message",
    contactThanks: "Merci ! Un conseiller vous rappelle sous 24 h.",
    contactPlan: "Je suis intéressé par la formule ",
    faqBtn: "Nous contacter",
    footContact: "CONTACT",
    footBlurb: "La gestion de flotte qui vous montre ce que rapporte chaque véhicule.",
  };
  const EN = {
    siteTitle: "VTC Control | Fleet management for ride-hailing, taxi and delivery",
    siteDescription: "Manage your vehicles, drivers and revenue from a single dashboard with VTC Control.",
    navLabel: "Main navigation",
    navHome: "VTC Control, back to home",
    storeApple: "Download VTC Control on the App Store",
    storeGoogle: "Download VTC Control on Google Play",
    langLabel: "Language",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    nav1: "Product",
    nav2: "Features",
    nav3: "How it works",
    nav4: "Pricing",
    navAudience: "Who it's for",
    audienceTitle: "What VTC Control changes for you.",
    audienceCarousel: "carousel",
    audienceInstructions: "Use the left and right arrow keys to switch cards",
    audiencePagination: "Choose a profile",
    audiencePrevious: "Previous profile",
    audienceNext: "Next profile",
    audienceCards: [
      {
        title: "Entrepreneur, investor",
        copy: "See what each vehicle earned today and which payments are still outstanding, wherever you are.",
        points: [
          "Today's revenue and what you still need to collect.",
          "An alert when a payment is missing or incomplete.",
          "With GPS tracking, locate and remotely immobilise equipped vehicles.",
          "Breakdown and maintenance tracking.",
        ],
      },
      {
        title: "Fleet company",
        copy: "Your team can see expected payments across the fleet, which drivers to follow up with and how much is still due.",
        points: [
          "One dashboard for the entire fleet.",
          "Which drivers to follow up with and how much they still owe.",
          "Reconciliation of Yango trips and payments.",
          "Accounts and profit margins for each vehicle.",
        ],
      },
      {
        title: "What about your drivers?",
        copy: "Drivers check their targets and report payments in VTC Driver. You can then approve those payments in your workspace.",
        points: [
          "Their revenue targets and progress.",
          "Payment reports for you to approve.",
          "Breakdown and incident reporting in seconds.",
          "The jobs and instructions you assign to them.",
        ],
      },
    ],
    login: "Log in",
    ctaContact: "Request a demo",
    heroAward: "Orange Fab 2026 laureate",
    h1a: "Take back control of the profitability of ",
    h1c: "every vehicle.",
    reelLabel: "Vehicle types",
    heroSub:
      "Track driver payments, fleet expenses and maintenance. See what each vehicle actually earns.",
    heroProcess: "See how it works",
    partnersTitle: "Our clients and partners",
    constatTitle: "A fleet run on WhatsApp can lose money without noticing.",
    constatIntro: "Calls, messages and Excel files scatter the information, and losses go unnoticed.",
    constatMessage: "Boss, I'll pay tomorrow.",
    constatLate: "Late payment",
    constatVehicleStatus: (days) => `Off the road for ${days} ${days === 1 ? "day" : "days"}`,
    constatMapStatus: "Location unknown",
    constatLastSignal: "Last signal 3 days ago",
    constatCards: [
      ["Missing payments.", "One driver pays less than expected, another skips a day. By the end of the month, the shortfall is there."],
      ["Vehicles off the road.", "A breakdown left unresolved or a missed service means another day without revenue."],
      ["Vehicles you can't see.", "Where's the car? Who's driving it? Without tracking, there's no way to know."],
    ],
    trust1: "No commitment",
    trust2: "Quick setup",
    trust3: "Support included",
    tagPaid: "Payment received",
    tagGps: "In service · 32 km/h",
    tagLate: "Late payment",
    pause: "Pause the video",
    play: "Play the video",
    featuresTitle: "Everything you need to earn more with each vehicle.",
    featureTiles: [
      {
        title: "See every payment.",
        points: [
          "Log payments in cash, Orange Money or MTN MoMo.",
          "Spot late payments and shortfalls right away.",
          "Track debts and advances by driver.",
          "Keep balances up to date automatically.",
        ],
      },
      {
        title: "See the margin on each vehicle.",
        points: [
          "Subtract expenses from revenue to see the actual profit on each vehicle.",
          "Manage accounts in the same tool.",
        ],
      },
      {
        title: "Keep vehicles on the road.",
        points: [
          "Track breakdowns and incidents through to repair.",
          "Get reminders before maintenance is due.",
          "Keep insurance and documents up to date.",
          "Review the full history of each vehicle.",
        ],
      },
      {
        title: "Set clear rules for drivers.",
        points: [
          "Set revenue targets.",
          "Apply penalties for late payments.",
          "Rank drivers and vehicles.",
        ],
      },
      {
        title: "Track vehicles with Ewatrack.",
        label: "Optional service · GPS",
        points: [
          "Track locations and trips in real time.",
          "Get an alert when a vehicle leaves its zone or stays stopped for too long.",
          "Trigger the alarm or immobilise a vehicle remotely.",
        ],
      },
      {
        title: "Sync Yango without re-entering data.",
        points: [
          "Connect your Yango partner account to sync trips.",
          "Track commissions.",
          "Reconcile payments.",
        ],
      },
      {
        title: "An AI assistant.",
        description: "Ask a question about your fleet and get an answer in seconds.",
      },
    ],
    c3head: "Margin per vehicle",
    c4ring: "target",
    bAalt: "Revenue table and daily summary",
    bCalt: "Fleet status",
    bDalt: "Vehicle map",
    resTitle: "They run their fleet with VTC Control.",
    portrait: "Portrait of ",
    ebProc: "How it works",
    procTitle: "Get started with fleet management.",
    procIntro: "Set up your workspace with help from our team, then find the information you need every day in one place.",
    procGpsTitle: "GPS tracking with Ewatrack",
    procGpsLabel: "Optional service",
    procGpsCopy: "If you want to see vehicle locations in real time and receive alerts, our technicians can install an Ewatrack device. If your fleet already has GPS devices, we will check whether they are compatible.",
    procPhotoAlt: "A technician installs a GPS device in a vehicle.",
    pGoal: "Target",
    pFleet: "Douala fleet",
    pPlate: "Plate",
    pModel: "Model",
    pDriver: "Driver",
    pStatus: "Status",
    pWeek: "This week",
    pMonth: "This month",
    pChart: "Daily revenue",
    s1head: "Vehicles",
    s1count: "12 added",
    s1tag: "Imported",
    s2head: "Dashboard",
    s2alert: "Late payment · CE 221 KD · 2 days",
    priceTitle: "Choose the right plan for your fleet.",
    priceSub: "A subscription based on the number of vehicles you manage.",
    priceBilling: "Subscriptions are paid by automatic debit and can be cancelled.",
    priceGps: "The Ewatrack GPS device and installation are available at an additional cost.",
    periodLabel: "Billing period",
    recommended: "Recommended",
    vehicles: "vehicles",
    less: "Fewer vehicles",
    more2: "More vehicles",
    subscribe: "Subscribe",
    faqTitle: "Frequently asked questions.",
    faqMore: "Any other questions?",
    faqMoreSub: "Our team replies within 24 hours.",
    helpName: "VTC Control support",
    helpMsg:
      "Hello! A question about VTC Control, pricing or setup? Write to us and we will get back to you.",
    helpOr: "or by email:",
    contactTitle: "Ready to see what each vehicle really earns?",
    contactIntro: "Request a demo. An adviser will show you VTC Control with examples tailored to your fleet.",
    contactAssurances: ["Support to help you get started.", "A team based in Côte d’Ivoire.", "If you choose GPS tracking, our technicians can install it."],
    contactName: "Full name",
    contactPhone: "Phone / WhatsApp",
    contactDialCode: "Country calling code",
    contactCompany: "Company",
    contactFleet: "Fleet size",
    contactFleetPrompt: "Select a fleet size",
    contactFleetOptions: ["1 to 10 vehicles","11 to 50 vehicles","51 to 100 vehicles","More than 100 vehicles"],
    contactCity: "City",
    contactMessage: "Message",
    contactOptional: "(optional)",
    contactSubmit: "Request my demo",
    contactSubject: "VTC Control demo request",
    contactEmpty: "Please fill in this field.",
    contactPhoneInvalid: "Enter a valid phone number.",
    contactHandoff: "Send the message from your email app to complete your request.",
    contactOpenEmail: "Open the message",
    contactConfirm: "I sent the message",
    contactThanks: "Thank you! An adviser will call you back within 24 hours.",
    contactPlan: "I am interested in the ",
    faqBtn: "Contact us",
    footContact: "CONTACT",
    footBlurb: "Fleet management that shows you what each vehicle earns.",
  };
  const t = en ? EN : FR;

  const segOn = {
    bg: "#FFFFFF",
    fg: "#111827",
  };
  const segOff = { bg: "transparent", fg: "#64748B" };
  const dOn = { bg: "#FFFFFF", fg: "#111827" },
    dOff = { bg: "transparent", fg: "#64748B" };
  const setLang = (lang) => () => setState({ lang });

  const c3bars = [
    ["LT 482 AB", "92 %", "92%", "#2554AE", "#2554AE"],
    ["CE 554 PA", "74 %", "74%", "#8DABE0", "#111827"],
    ["LT 907 FT", "66 %", "66%", "#8DABE0", "#111827"],
    ["LT 330 BN", "58 %", "58%", "#8DABE0", "#111827"],
    ["LT 116 CM", "44 %", "44%", "#8DABE0", "#111827"],
    ["CE 221 KD", "31 %", "31%", "#F87171", "#DC2626"],
  ].map(([p, v, w, c, tc], i) => ({ p, v, w, c, tc, d: 0.2 + i * 0.15 + "s" }));

  const T = [
    {
      name: "Ricardo Boti",
      company: "Urban Drivers",
      role: en
        ? "Fleet manager, Urban Drivers"
        : "Responsable flotte chez Urban Drivers",
      photo: "/assets/eca6e8f2ee0e5a4f24f5d60815d825e8.webp",
      quote: en
        ? "VTC Control helps us manage vehicles and collect revenue for owners more effectively. It has allowed us to reduce unpaid amounts, track repairs better and limit certain losses. We have also seen our revenue improve."
        : "VTC Control nous aide à mieux gérer les véhicules et la collecte des recettes pour les propriétaires. La solution nous a permis de réduire les impayés, de mieux suivre les réparations et de limiter certaines pertes. Nous avons aussi constaté une amélioration de notre chiffre d’affaires.",
    },
    {
      name: "Dominique Gnamba",
      company: "Veep",
      role: en ? "Founder, Veep" : "Fondateur, Veep",
      photo: "/assets/d66e5b180d4028a09390cd1db61c2c12.webp",
      quote: en
        ? "In electric mobility, we needed a clear view of the revenue generated by our vehicles. VTC Control gives us an overview of our business and helps us see what to improve. The tool is simple to use, and we are following the upcoming features closely."
        : "Dans le secteur de la mobilité électrique, nous recherchions une solution capable de nous donner une vision claire des recettes générées par nos véhicules. VTC Control nous aide à avoir une vue d’ensemble de notre activité et à mieux identifier les points à améliorer. L’outil est simple à utiliser, et nous suivons avec intérêt les prochaines fonctionnalités.",
    },
    {
      name: "Felly Bapapa",
      company: "Yfleet Kinshasa",
      role: en
        ? "Fleet manager, Yfleet Kinshasa"
        : "Responsable flotte chez Yfleet Kinshasa",
      photo: "/assets/26a8b46074083c6e2ae00d981aaa086d.webp",
      quote: en
        ? "Bringing VTC Control into our daily operations makes us more responsive. Real-time tracking and alerts, especially for vehicle maintenance and unpaid revenue, help us follow our activity day to day."
        : "L’intégration de VTC Control dans nos opérations quotidiennes nous aide à être plus réactifs. Le suivi en temps réel et les alertes, notamment pour l’entretien des véhicules et les recettes impayées, nous permettent de mieux suivre notre activité au quotidien.",
    },
  ];
  const testiList = T.map((q) => ({ ...q, alt: t.portrait + q.name }));

  const stepsTxt = en
    ? [
        [
          "You set up your workspace.",
          "Add your vehicles and drivers, then set their revenue targets. Our team guides you through the setup.",
        ],
        [
          "You run your fleet.",
          "See which payments came in, spot shortfalls and check each vehicle’s expenses on your computer or phone.",
        ],
      ]
    : [
        [
          "Vous configurez votre espace.",
          "Ajoutez vos véhicules et vos chauffeurs, puis fixez leurs objectifs de recette. Notre équipe vous accompagne à chaque étape.",
        ],
        [
          "Vous pilotez.",
          "Vérifiez les versements reçus, repérez les écarts et consultez les dépenses de chaque véhicule sur ordinateur ou sur téléphone.",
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
      op: on ? 1 : 0.84,
      lineF: "var(--pl" + i + ", " + (done ? 1 : 0) + ")",
      dotBg: on || done ? "#2554AE" : "#FFFFFF",
      dotFg: on || done ? "#FFFFFF" : "#94A3B8",
      dotBd: on || done ? "#2554AE" : "#CBD5E1",
    };
  });
  // ---- mock-ups of the new VTC Control web app (staging, 12/2026): same labels, layout and states ----
  const IC = {
    sync: "M20 7h-9M14 17H5m5-14L6 7l4 4m4 2 4 4-4 4",
    assistant: "M11 3.5 12.9 9l5.6 2-5.6 1.9L11 18.5 9.1 13 3.5 11l5.6-1.9L11 3.5ZM19 3v4m2-2h-4m2 12v4m2-2h-4",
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
        paidCount: "Revenue paid",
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
        paidCount: "Recettes versées",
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
  const F = en
    ? {
        acc: "Manage your fleet accounts in the same tool",
        ai: "Ask the AI assistant about your fleet",
        ch: "Track expenses by vehicle",
        im: "See which vehicles are off the road and for how long",
        co: "Keep track of contracts",
        ma: "Keep track of breaches",
        pl: "Organise your schedule",
      }
    : {
        acc: "Gérez la comptabilité de votre flotte dans le même outil",
        ai: "Interrogez l’assistant IA sur votre flotte",
        ch: "Suivez les dépenses par véhicule",
        im: "Voyez quels véhicules sont immobilisés et depuis quand",
        co: "Retrouvez vos contrats",
        ma: "Suivez les manquements enregistrés",
        pl: "Organisez votre planning",
      };
  const plansDef = [
    {
      name: "Essentiel",
      nameEn: "Essential",
      from: false,
      price: 50000,
      tiers: ["1–5", "6–10"].map((r) => r + " " + veh),
      features: [F.ch, F.acc, F.pl, F.co, F.ma, F.ai],
    },
    {
      name: "Performance",
      nameEn: "Performance",
      from: true,
      price: 150000,
      rec: true,
      tiers: ["11–15", "16–20", "21–25", "26–30"].map((r) => r + " " + veh),
      features: [F.ch, F.im, F.acc, F.co, F.ma, F.ai],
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
      features: [F.ch, F.im, F.acc, F.co, F.ma, F.ai],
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
          ? "tailored to your fleet."
          : "adapté à votre parc."
        : per[3],
      tier: pl.tiers[i],
      dec: setI(Math.max(0, i - 1)),
      inc: setI(Math.min(n - 1, i + 1)),
      atMin: i === 0,
      atMax: i === n - 1,
      decOp: i === 0 ? 0.35 : 1,
      incOp: i === n - 1 ? 0.35 : 1,
      isContact: !!pl.quote,
      cta: pl.quote ? t.ctaContact : (en ? "Choose " : "Choisir ") + name,
      ctaCls: pl.rec ? "rd-btn-y" : "rd-plan-cta-n",
      shown: st.pAll ? pl.features : pl.features.slice(0, 4),
      hasMore: pl.features.length > 4,
      moreExp: st.pAll ? "true" : "false",
      moreRot: st.pAll ? "180deg" : "0deg",
      moreLabel: st.pAll
        ? en
          ? "See less"
          : "Voir moins"
        : en
          ? "See all " + pl.features.length + " features"
          : "Voir les " +
            pl.features.length +
            " avantages",
      // one toggle for every card: opening one plan opens them all
      toggleMore: () => setState({ pAll: !st.pAll }),
    };
  });

  const faq = (
    en
      ? [
          [
            "Who is VTC Control for?",
            "Owners, investors, managers and fleet companies operating ride-hailing vehicles, taxis, motorcycles and delivery vehicles, from 2 to more than 300 vehicles.",
          ],
          [
            "What can I track with VTC Control?",
            "See revenue, payments and expenses, follow breakdowns and maintenance, and check how much each vehicle earns.",
          ],
          [
            "How do I spot missing payments?",
            "Compare the amount expected with the amount received to see what is outstanding and which drivers to follow up with.",
          ],
          [
            "How do I get started?",
            "Add your vehicles and drivers, then set their revenue targets. Our team can help you set up your workspace.",
          ],
          [
            "Can I connect my Yango account?",
            "Connect your Yango partner account to sync trips, track commissions and reconcile payments.",
          ],
          [
            "Can I see the tool before buying?",
            "Yes. Request a demo and an adviser will show you VTC Control with examples tailored to your fleet.",
          ],
          [
            "Which countries do you operate in?",
            "We operate in Côte d'Ivoire.",
          ],
          [
            "Is my data secure?",
            "Yes. Strong authentication, data encryption and custom access rights help protect your information.",
          ],
          [
            "Which payment methods are available?",
            "Visa card and Mobile Money.",
          ],
          [
            "Do I need GPS to use VTC Control?",
            "You can manage drivers, payments and expenses without GPS. The optional Ewatrack service adds live vehicle tracking, alerts and remote immobilisation for equipped vehicles.",
          ],
          [
            "How do I get GPS tracking if my vehicles are already equipped or need a device?",
            "We can check whether your existing devices are compatible. If a new device is needed, fitting takes 30 minutes to an hour per car, motorcycle, van or truck.",
          ],
        ]
      : [
          [
            "À qui s'adresse VTC Control ?",
            "Aux propriétaires, investisseurs, gestionnaires et entreprises de flotte VTC, taxi, moto et livraison, de 2 à plus de 300 véhicules.",
          ],
          [
            "Que puis-je suivre avec VTC Control ?",
            "Suivez vos recettes, vos versements et vos dépenses, retrouvez les pannes et les entretiens, et voyez ce que chaque véhicule vous rapporte.",
          ],
          [
            "Comment repérer les versements manquants ?",
            "Comparez le montant attendu au montant encaissé pour savoir combien il reste à percevoir et quels chauffeurs relancer.",
          ],
          [
            "Comment démarrer ?",
            "Ajoutez vos véhicules et vos chauffeurs, puis fixez leurs objectifs de recette. Notre équipe vous accompagne dans la configuration de votre espace.",
          ],
          [
            "Puis-je connecter mon compte Yango ?",
            "Reliez votre compte partenaire Yango pour synchroniser vos courses, suivre les commissions et rapprocher les versements.",
          ],
          [
            "Puis-je voir l'outil avant d'acheter ?",
            "Oui. Demandez une démo : un conseiller vous présente VTC Control avec des exemples adaptés à votre flotte.",
          ],
          [
            "Dans quels pays êtes-vous présents ?",
            "Nous sommes présents en Côte d'Ivoire.",
          ],
          [
            "Mes données sont-elles sécurisées ?",
            "Oui. Authentification renforcée, chiffrement des données et accès personnalisés contribuent à protéger vos informations.",
          ],
          [
            "Quels sont les moyens de paiement disponibles ?",
            "Carte Visa et Mobile Money.",
          ],
          [
            "Le GPS est-il nécessaire pour utiliser VTC Control ?",
            "Vous pouvez gérer vos chauffeurs, vos versements et vos dépenses sans GPS. Le service complémentaire Ewatrack permet de localiser les véhicules équipés, de recevoir des alertes et de les bloquer à distance.",
          ],
          [
            "Comment activer le suivi GPS si mes véhicules sont déjà équipés ou doivent l’être ?",
            "Nous pouvons vérifier la compatibilité des boîtiers déjà installés. Si un nouveau boîtier est nécessaire, la pose prend de 30 minutes à 1 heure par voiture, moto, utilitaire ou camion.",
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
      "/assets/hero-cars-poster.webp",
      "50% 50%",
      "50% 50%",
      1,
      "Voitures",
      "Cars",
      import.meta.env.VITE_HERO_VIDEO_URL || "/assets/hero-cars.mp4",
    ],
    [
      "/assets/hero-trucks-poster.webp",
      "50% 50%",
      "50% 50%",
      1,
      "Camions",
      "Trucks",
      "/assets/hero-trucks.mp4",
    ],
    [
      "/assets/hero-motorcycles-poster.webp",
      "50% 50%",
      "50% 50%",
      1,
      "Motos",
      "Motorbikes",
      "/assets/hero-motorcycles.mp4",
    ],
    [
      "/assets/hero-fleet-poster.webp",
      "50% 50%",
      "50% 50%",
      1,
      "Toute la flotte",
      "Whole fleet",
      "/assets/hero-fleet.mp4",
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
    navHidden: st.navHidden,
    slideNum: "0" + (st.slide + 1),
    slideLabel: slides[st.slide].label,
    menuOpen: st.menu,
    menuExpanded: st.menu ? "true" : "false",
    toggleMenu: () => setState({ menu: !st.menu }),
    goProduit: goto("fonctionnalites"),
    goFonc: goto("fonctionnalites"),
    goProcess: goto("process"),
    goPourQui: goto("pour-qui"),
    goTarifs: goto("tarifs"),
    goFaq: goto("faq"),
    goPlanContact: (event, name) => {
      event.preventDefault();
      actions.prefillContact(t.contactPlan + name + (en ? " plan." : "."));
      actions.navigate("contact");
    },
    goContact: (event) => {
      event.preventDefault();
      actions.navigate("contact");
    },
    playing: st.playing,
    notPlaying: !st.playing,
    pausedCls: reelPlaying ? "" : "rd-paused",
    playLabel: st.playing ? t.pause : t.play,
    togglePlay: actions.togglePlay,
    c3bars,
    testiList,

    procSteps,
    procSetup: st.proc === 0,
    s2kpis,
    procSide,
    s2bars,
    procFleetN: "12",
    procDrvN: "10",
    procGoal: ["24 %", "73 %"][st.proc],
    procPaid: [fmt(28500), fmt(87500)][st.proc],
    procRing: ["15 99", "46 99"][st.proc],
    procBell: ["2", "15"][st.proc],
    ui,
    revRows,
    kbCols,
    vehCols,
    helloMets,
    icAssistant: IC.assistant,
    icSync: IC.sync,
    icCar: IC.car,
    icUsers: IC.users,
    periods,
    plans,
    faq,
    footCols,
  };
}
