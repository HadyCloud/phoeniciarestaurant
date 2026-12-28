/** French dictionary: the reference shape. `*word*` renders as the italic half of a headline, `{x}` is filled in. */
export const fr = {
  lang: "fr",
  meta: {
    title: "Phoenicia — Restaurant libanais à Lille · Mezzés, grillades, chawarma",
    description:
      "Restaurant libanais place Philippe Lebon, à Lille : mezzés, grillades, sandwichs et desserts faits maison, sur place ou à emporter. Réservation par téléphone.",
    menuTitle: "La Carte de Phoenicia — Restaurant libanais à Lille · Mezzés, chawarma",
    menuDescription:
      "La carte de Phoenicia, restaurant libanais à Lille : mezzés, salades, grillades, sandwichs, formules et desserts faits maison, avec les photos et les prix.",
    ogAlt: "Phoenicia, restaurant libanais à Lille",
  },
  a11y: {
    skip: "Aller au contenu",
    primaryNav: "Navigation principale",
    language: "Langue",
    langNames: { fr: "Français", en: "English", ar: "العربية" },
    home: "Phoenicia, accueil",
    call: "Appeler Phoenicia",
    categories: "Catégories de la carte",
    reviews: "Avis de clients",
    stars: "{n} étoiles sur 5",
    newTab: "nouvel onglet",
    pause: "Mettre les animations en pause",
    play: "Relancer les animations",
  },
  nav: { home: "Accueil", carte: "La Carte", info: "Infos", reserve: "Réserver" },
  hero: {
    kind: "restaurant libanais à Lille",
    tagline: "Le vrai goût du Liban à Lille",
    reserve: "Réserver une table",
    menu: "Découvrir la carte",
  },
  status: {
    open: "Ouvert maintenant · jusqu'à {time}",
    soon: "Ferme bientôt · {time}",
    today: "Fermé · ouvre à {time}",
    tomorrow: "Fermé · ouvre demain à {time}",
    day: "Fermé · ouvre {day} à {time}",
    openShort: "Ouvert · jusqu'à {time}",
    soonShort: "Ouvert · jusqu'à {time}",
    closedShort: "Fermé · {time}",
    dayShort: "Fermé · {day} {time}",
  },
  ticker: {
    facts: [
      "Spécialités libanaises",
      "Mezzés, grillades, sandwichs",
      "Sandwichs et desserts faits maison",
      "Sur place ou à emporter",
      "Place Philippe Lebon, Lille",
    ],
    everyDay: "Ouvert tous les jours",
  },
  days: ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"],
  daysShort: ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"],
  signatures: {
    title: "Nos cinq *signatures.*",
    all: "Toute la carte",
  },
  reviews: {
    eyebrow: "Avis Google",
    title: "Vos mots, *à la lettre.*",
    rating: "{score}/5 sur {count} avis Google",
    write: "Laisser un avis Google",
  },
  reservation: {
    eyebrow: "Réserver",
    title: "Un coup de fil, *une table.*",
    delivery: "En livraison sur Uber Eats",
    today: "Aujourd'hui",
    platformTitle: "Votre heure, *votre table.*",
    platformLead:
      "Choisissez le jour, l'heure et le nombre de couverts : votre table est confirmée tout de suite, par e-mail.",
    frameTitle: "Formulaire de réservation",
  },
  info: {
    title: "Nous retrouver, *avec amour.*",
    address: "Adresse",
    hours: "Horaires",
    phone: "Téléphone",
    instagram: "Instagram",
    delivery: "Livraison",
    directions: "Itinéraire",
    google: "Voir la fiche Google",
    today: "Aujourd'hui",
    closed: "Fermé",
    exceptional: "Horaires exceptionnels",
    map: "Plan du quartier : Phoenicia, 9 place Philippe Lebon, Lille",
  },
  footer: {
    sister: "La maison sœur :",
  },
  carte: {
    title: "La *Carte*",
    printed: ["Tous nos sandwichs et desserts sont faits maison", "Nos frites sont fraîches"],
    priceTbd: "Prix sur place",
    extras: "En supplément :",
    enlarge: "Agrandir la photo",
    viewer: "Photos des plats",
    close: "Fermer",
    previous: "Plat précédent",
    next: "Plat suivant",
    note: "Allergènes et compositions : demandez à l'équipe. Prix service compris.",
    tags: {
      V: "Végétarien",
      VG: "Vegan",
      SG: "Sans gluten",
      EPICE: "Épicé",
      HALAL: "Halal",
      A_PARTAGER: "À partager",
      SIGNATURE: "Signature",
    },
  },
  legal: {
    link: "Mentions légales",
    title: "Mentions *légales*",
    metaTitle: "Mentions légales · Phoenicia, restaurant libanais à Lille",
    metaDescription:
      "Éditeur et hébergeur du site de Phoenicia, restaurant libanais à Lille, et vos données.",
    publisher: "Éditeur du site",
    company: "Société",
    companyLine: "{form} au capital de {capital}",
    seat: "Siège social",
    register: "Immatriculation",
    vat: "TVA intracommunautaire",
    director: "Directeur de la publication",
    directorDefault: "Le gérant de la société",
    host: "Hébergeur",
    hostName: "Nom",
    data: "Vos données",
    dataTexts: [
      "Ce site ne mesure pas votre visite et ne contient aucun formulaire.",
      "Il pose un seul cookie, gardé un an, pour retenir votre langue si vous en changez.",
      "Le plan du quartier vient d'OpenStreetMap, qui reçoit votre adresse IP quand il s'affiche. L'hébergeur la reçoit aussi, pour vous envoyer les pages.",
      "Pour toute question sur vos données, appelez le restaurant. Vous pouvez aussi vous adresser à la CNIL.",
    ],
  },
  notFound: {
    eyebrow: "Page introuvable",
    title: "Cette page a pris *le large.*",
    lead: "Revenons à table.",
    home: "Retour à l'accueil",
    menu: "Voir la carte",
  },
  error: {
    eyebrow: "Un imprévu",
    title: "Petite houle *en cuisine.*",
    lead: "La page n'a pas pu s'afficher. Réessayez, ou appelez-nous.",
    retry: "Réessayer",
  },
} as const;

type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly Widen<U>[]
    : T extends object
      ? { readonly [K in keyof T]: Widen<T[K]> }
      : T;

export type Dictionary = Widen<typeof fr>;
