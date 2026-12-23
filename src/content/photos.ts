import type { Localized } from "./menu-schema.ts";

export type Photo = {
  id: string;
  /** Master, relative to photos/. */
  file: string;
  /** Point that must stay visible whatever the crop, 0–1 from the left and the top. */
  focal: { x: number; y: number };
  /** What is on the plate or in the room, never the people. */
  alt: Localized;
  /** Where it comes from (docs/PHOTO_SOURCES.md is generated from this file). */
  source: string;
  /** Largest width to produce. */
  max: number;
  /** Also produce square thumbnails, for the menu. */
  square: boolean;
};

const t = (fr: string, en: string, ar: string): Localized => ({ fr, en, ar });
const UBER = "Photo de la page Uber Eats du restaurant, 550 × 440, agrandie ×4 en local";

const plat = (id: string, x: number, y: number, alt: Localized, max = 1600): Photo => ({
  id,
  file: `plats/${id}.jpg`,
  focal: { x, y },
  alt,
  source: UBER,
  max,
  square: true,
});

/** Every photo of the site: real photos of this restaurant only, never stock, never a customer's, never generated. */
export const photos: readonly Photo[] = [
  {
    id: "comptoir",
    file: "lieu/comptoir.jpg",
    focal: { x: 0.5, y: 0.62 },
    alt: t(
      "Le comptoir de Phoenicia : mezzés dans leurs bacs, beignets, plan de granit et ampoules ambrées",
      "The counter at Phoenicia: mezze in their trays, fritters, granite top and amber light bulbs",
      "منضدة Phoenicia: أصناف المزة، معجّنات مقلية، سطح من الغرانيت ومصابيح عنبرية",
    ),
    source: "Photo publiée par le restaurant sur sa fiche Google (iPhone, 22/11/2026)",
    max: 2400,
    square: false,
  },
  plat(
    "assiette-mezzes",
    0.6,
    0.55,
    t(
      "Assiette de mezzés : taboulé, houmous, caviar de betteraves, chankliche, kebbé, samboussek et rakakat",
      "Mezze platter: tabbouleh, hummus, beetroot caviar, shanklish, kibbeh, sambousek and rakakat",
      "صحن مزة: تبولة، حمص، متبّل شمندر، شنكليش، كبة، سمبوسك ورقاقات",
    ),
    2200,
  ),
  plat(
    "caviar-betteraves",
    0.46,
    0.54,
    t(
      "Bol de caviar de betteraves rose vif, huile d'olive au paprika et jeunes pousses",
      "Bowl of bright pink beetroot caviar, paprika olive oil and young leaves",
      "وعاء متبّل الشمندر الوردي مع زيت زيتون بالبابريكا وأوراق خضراء",
    ),
    2200,
  ),
  plat(
    "phoenicia-mix",
    0.52,
    0.56,
    t(
      "Assiette Phoenicia mix : brochettes de kafta et de chich taouk, chawarma, frites, houmous et fattouche",
      "Phoenicia mix plate: kafta and shish taouk skewers, shawarma, fries, hummus and fattoush",
      "صحن Phoenicia ميكس: أسياخ كفتة وشيش طاووق، شاورما، بطاطا مقلية، حمص وفتوش",
    ),
    2200,
  ),
  plat(
    "sandwich-chawarma-boeuf",
    0.53,
    0.48,
    t(
      "Sandwich chawarma bœuf coupé en deux, grillé, avec cornichons, navets roses et sauce blanche",
      "Beef shawarma wrap cut in half, grilled, with pickles, pink turnips and white sauce",
      "سندويش شاورما لحمة مشوي ومقطوع نصفين مع مخلل ولفت وردي وصلصة بيضاء",
    ),
    2200,
  ),
  plat(
    "mohalabia",
    0.48,
    0.48,
    t(
      "Mohalabia, flan blanc couvert de pistaches concassées et de pétales de rose",
      "Muhallabia, a white flan topped with crushed pistachios and rose petals",
      "مهلبية بيضاء مغطاة بالفستق المجروش وبتلات الورد",
    ),
    2200,
  ),
  plat(
    "houmous",
    0.49,
    0.47,
    t(
      "Bol de houmous, pois chiches entiers, huile d'olive et jeunes pousses",
      "Bowl of hummus, whole chickpeas, olive oil and young leaves",
      "وعاء حمص مع حبوب حمص كاملة وزيت زيتون وأوراق خضراء",
    ),
  ),
  plat(
    "caviar-aubergines",
    0.43,
    0.48,
    t(
      "Bol de caviar d'aubergines, huile d'olive et grains de grenade",
      "Bowl of aubergine caviar, olive oil and pomegranate seeds",
      "وعاء متبّل باذنجان مع زيت زيتون وحبوب رمان",
    ),
  ),
  plat(
    "moussaka",
    0.52,
    0.48,
    t(
      "Bol de moussaka végétarienne, aubergines, tomates et pois chiches",
      "Bowl of vegetarian moussaka, aubergine, tomatoes and chickpeas",
      "وعاء مسقّعة نباتية: باذنجان، طماطم وحمص",
    ),
  ),
  plat(
    "feuilles-de-vignes",
    0.54,
    0.5,
    t(
      "Cinq feuilles de vignes farcies, grains de grenade et tomate",
      "Five stuffed vine leaves, pomegranate seeds and tomato",
      "خمس حبات ورق عنب مع حبوب رمان وطماطم",
    ),
  ),
  plat(
    "moudardara",
    0.5,
    0.5,
    t(
      "Moudardara : riz aux lentilles, oignons frits et citron",
      "Mudardara: rice with lentils, fried onions and lemon",
      "مدردرة: أرز بالعدس، بصل مقلي وليمون",
    ),
  ),
  plat(
    "boulgour",
    0.49,
    0.5,
    t(
      "Bol de boulgour à la tomate, jeunes pousses",
      "Bowl of tomato bulgur, young leaves",
      "وعاء برغل بالطماطم مع أوراق خضراء",
    ),
  ),
  plat(
    "assiette-vegetarienne",
    0.6,
    0.5,
    t(
      "Assiette végétarienne : fattouche, houmous, caviar, moudardara, falafel, fatayer et rakakat",
      "Vegetarian platter: fattoush, hummus, aubergine caviar, mudardara, falafel, fatayer and rakakat",
      "صحن نباتي: فتوش، حمص، متبّل، مدردرة، فلافل، فطيرة ورقاقات",
    ),
  ),
  plat(
    "taboule",
    0.46,
    0.58,
    t(
      "Bol de taboulé au persil, tomate et feuilles de salade",
      "Bowl of parsley tabbouleh, tomato and lettuce leaves",
      "وعاء تبولة بالبقدونس مع طماطم وأوراق خس",
    ),
  ),
  plat(
    "fattouche",
    0.48,
    0.5,
    t(
      "Bol de fattouche couvert de croûtons de pita, mélasse de grenade",
      "Bowl of fattoush covered with pita croutons, pomegranate molasses",
      "وعاء فتوش مغطى بالخبز المحمّص مع دبس الرمان",
    ),
  ),
  plat(
    "chankliche",
    0.45,
    0.5,
    t(
      "Bol de chankliche, fromage émietté, tomates, oignons et persil",
      "Bowl of shanklish, crumbled cheese, tomatoes, onions and parsley",
      "وعاء شنكليش: جبنة مفتّتة، طماطم، بصل وبقدونس",
    ),
  ),
  plat(
    "assiette-chawarma-viande",
    0.6,
    0.56,
    t(
      "Assiette de chawarma de bœuf, fattouche, frites et houmous",
      "Beef shawarma plate, fattoush, fries and hummus",
      "صحن شاورما لحمة مع فتوش وبطاطا مقلية وحمص",
    ),
  ),
  plat(
    "assiette-chawarma-poulet",
    0.5,
    0.58,
    t(
      "Assiette de chawarma de poulet, fattouche, frites, houmous et crème à l'ail",
      "Chicken shawarma plate, fattoush, fries, hummus and garlic cream",
      "صحن شاورما دجاج مع فتوش وبطاطا مقلية وحمص وكريما بالثوم",
    ),
  ),
  plat(
    "assiette-chich-taouk",
    0.52,
    0.62,
    t(
      "Deux brochettes de chich taouk, fattouche, frites, houmous et crème à l'ail",
      "Two shish taouk skewers, fattoush, fries, hummus and garlic cream",
      "سيخا شيش طاووق مع فتوش وبطاطا مقلية وحمص وكريما بالثوم",
    ),
  ),
  plat(
    "assiette-kafta",
    0.55,
    0.6,
    t(
      "Deux brochettes de kafta grillée, fattouche, frites, houmous et persil",
      "Two grilled kafta skewers, fattoush, fries, hummus and parsley",
      "سيخا كفتة مشوية مع فتوش وبطاطا مقلية وحمص وبقدونس",
    ),
  ),
  plat(
    "sandwich-chawarma-poulet",
    0.6,
    0.5,
    t(
      "Sandwich chawarma poulet coupé en deux, grillé, avec cornichons et navets roses",
      "Chicken shawarma wrap cut in half, grilled, with pickles and pink turnips",
      "سندويش شاورما دجاج مشوي ومقطوع نصفين مع مخلل ولفت وردي",
    ),
  ),
  plat(
    "sandwich-chich-taouk",
    0.52,
    0.52,
    t(
      "Sandwich chich taouk coupé en deux, grillé, avec cornichons et crème à l'ail",
      "Shish taouk wrap cut in half, grilled, with pickles and garlic cream",
      "سندويش شيش طاووق مشوي ومقطوع نصفين مع مخلل وكريما بالثوم",
    ),
  ),
  plat(
    "sandwich-kafta",
    0.52,
    0.5,
    t(
      "Sandwich kafta coupé en deux, grillé, avec radis, tomates et crème de sésame",
      "Kafta wrap cut in half, grilled, with radishes, tomatoes and sesame cream",
      "سندويش كفتة مشوي ومقطوع نصفين مع فجل وطماطم وطحينة",
    ),
  ),
  plat(
    "sandwich-falafel",
    0.6,
    0.5,
    t(
      "Sandwich falafel coupé en deux, avec radis, citron et crème de sésame",
      "Falafel wrap cut in half, with radishes, lemon and sesame cream",
      "سندويش فلافل مقطوع نصفين مع فجل وليمون وطحينة",
    ),
  ),
  plat(
    "sandwich-phoenicia",
    0.55,
    0.5,
    t(
      "Sandwich Phoenicia végétarien coupé en deux, grillé, légumes et sauce blanche",
      "Vegetarian Phoenicia wrap cut in half, grilled, vegetables and white sauce",
      "سندويش Phoenicia النباتي مشوي ومقطوع نصفين مع خضار وصلصة بيضاء",
    ),
  ),
];

export const photoById = (id: string): Photo | undefined => photos.find((p) => p.id === id);
