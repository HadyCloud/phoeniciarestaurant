import { type Localized, type Menu, type MenuItem, menuSchema } from "./menu-schema.ts";

/** A quantity stays on the line of what it counts: "1 kebbé", "25 cl". */
const tied = (text: string) => text.replace(/(^|\s)(\d+) (?=\p{L})/gu, "$1$2\u00a0");
const t = (fr: string, en: string, ar: string): Localized => ({ fr: tied(fr), en: tied(en), ar: tied(ar) });

/**
 * The menu, copied from the restaurant's printed menu (PDF, May 2024; same prices on its own site in March 2025).
 * The two burgers come from their Instagram (October 2026), without a price: `price: null` shows "Prix sur place".
 * Vegetarian and vegan tags only where the printed menu says so. Prices to confirm: docs/CONTENT_TO_CONFIRM.md.
 */
export const menu: Menu = menuSchema.parse({
  updatedAt: "2024-05-01",
  pricesConfirmed: false,
  source: "Carte imprimée du restaurant (PDF, mai 2024)",
  categories: [
    {
      id: "mezzes",
      layout: "cards",
      title: t("Mezzés", "Mezze", "المزة"),
      items: [
        {
          id: "houmous",
          name: t("Houmous", "Hummus", "حمص"),
          description: t(
            "Caviar de pois chiches, crème de sésame, citron et huile d'olive",
            "Chickpea purée, sesame cream, lemon and olive oil",
            "حمص مهروس، طحينة، ليمون وزيت زيتون",
          ),
          price: 5.5,
          photo: "houmous",
        },
        {
          id: "caviar-aubergines",
          name: t("Caviar d'aubergines", "Aubergine caviar", "متبّل الباذنجان"),
          description: t(
            "Caviar d'aubergines, crème de sésame, citron et huile d'olive",
            "Aubergine purée, sesame cream, lemon and olive oil",
            "باذنجان مهروس، طحينة، ليمون وزيت زيتون",
          ),
          price: 6,
          photo: "caviar-aubergines",
        },
        {
          id: "caviar-betteraves",
          name: t("Caviar de betteraves", "Beetroot caviar", "متبّل الشمندر"),
          description: t(
            "Caviar d'aubergines, betteraves, crème de sésame, citron, huile d'olive",
            "Aubergine purée, beetroot, sesame cream, lemon, olive oil",
            "باذنجان مهروس، شمندر، طحينة، ليمون، زيت زيتون",
          ),
          price: 6,
          tags: ["SIGNATURE"],
          photo: "caviar-betteraves",
        },
        {
          id: "moussaka",
          name: t("Moussaka végétarienne", "Vegetarian moussaka", "مسقّعة نباتية"),
          description: t(
            "Aubergines grillées, tomates et pois chiches",
            "Grilled aubergine, tomatoes and chickpeas",
            "باذنجان مشوي، طماطم وحمص",
          ),
          price: 5.5,
          tags: ["V"],
          photo: "moussaka",
        },
        {
          id: "feuilles-de-vignes",
          name: t("Feuilles de vignes", "Stuffed vine leaves", "ورق عنب"),
          description: t(
            "Feuilles de vignes farcies au riz",
            "Vine leaves stuffed with rice",
            "ورق عنب محشو بالأرز",
          ),
          price: 5.5,
          photo: "feuilles-de-vignes",
        },
        {
          id: "moudardara",
          name: t("Moudardara", "Mudardara", "مدردرة"),
          description: t(
            "Mélange de riz aux lentilles, oignons rissolés",
            "Rice with lentils, fried onions",
            "أرز بالعدس وبصل مقلي",
          ),
          price: 5.5,
          photo: "moudardara",
        },
        {
          id: "boulgour",
          name: t("Boulgour", "Bulgur", "برغل"),
          description: t(
            "Blé concassé aux tomates, poivrons et oignons",
            "Cracked wheat with tomatoes, peppers and onions",
            "برغل بالطماطم والفلفل والبصل",
          ),
          price: 5.5,
          photo: "boulgour",
        },
        {
          id: "laban-bi-khyar",
          name: t("Laban bi khyar", "Laban bi khyar", "لبن بخيار"),
          description: t(
            "Yaourt libanais frais, concombres finement coupés, menthe séchée",
            "Fresh Lebanese yoghurt, finely cut cucumber, dried mint",
            "لبن طازج، خيار مفروم ناعمًا، نعناع يابس",
          ),
          price: 4.5,
        },
        {
          id: "batata-coriandre",
          name: t("Batata coriandre", "Coriander potatoes", "بطاطا بالكزبرة"),
          description: t(
            "Pommes de terre sautées à la coriandre",
            "Potatoes sautéed with coriander",
            "بطاطا مقلّبة بالكزبرة",
          ),
          price: 5.5,
        },
        {
          id: "labne",
          name: t("Labné", "Labneh", "لبنة"),
          description: t(
            "Fromage crémeux à base de yaourt égoutté, huile d'olive",
            "Creamy cheese made from strained yoghurt, olive oil",
            "جبنة كريمية من اللبن المصفّى، زيت زيتون",
          ),
          price: 5,
        },
      ],
    },
    {
      id: "assiettes-mezzes",
      layout: "cards",
      title: t("Assiettes mezzés", "Mezze platters", "صحون المزة"),
      items: [
        {
          id: "assiette-mezzes",
          name: t("Assiette de mezzés", "Mezze platter", "صحن مزة"),
          description: t(
            "Houmous, caviar de betteraves, taboulé, chankliche, 1 kebbé, 1 sambousik viande, 1 rakakat fromage",
            "Hummus, beetroot caviar, tabbouleh, shanklish, 1 kibbeh, 1 meat sambousek, 1 cheese rakakat",
            "حمص، متبّل شمندر، تبولة، شنكليش، حبة كبة، سمبوسك لحمة، رقاقة جبنة",
          ),
          price: 12.9,
          tags: ["SIGNATURE"],
          photo: "assiette-mezzes",
        },
        {
          id: "assiette-vegetarienne",
          name: t("Assiette végétarienne", "Vegetarian platter", "صحن مزة نباتي"),
          description: t(
            "Houmous, caviar, fattouche, chankliche, 1 fatayer épinard, 1 falafel, 1 rakakat fromage",
            "Hummus, aubergine caviar, fattoush, shanklish, 1 spinach fatayer, 1 falafel, 1 cheese rakakat",
            "حمص، متبّل، فتوش، شنكليش، فطيرة سبانخ، حبة فلافل، رقاقة جبنة",
          ),
          price: 12.9,
          tags: ["V"],
          photo: "assiette-vegetarienne",
        },
        {
          id: "mezzes-au-choix",
          name: t("Mezzés au choix", "Mezze of your choice", "مزة على ذوقك"),
          description: t(
            "4 mezzés et 3 pièces, à choisir vous-même",
            "4 mezze and 3 bites, you choose",
            "4 أصناف مزة و3 قطع من اختيارك",
          ),
          price: 12.9,
        },
      ],
    },
    {
      id: "salades",
      layout: "cards",
      title: t("Salades", "Salads", "السلطات"),
      items: [
        {
          id: "taboule",
          name: t("Taboulé", "Tabbouleh", "تبولة"),
          description: t(
            "Persil et boulgour fin assaisonné, jus de citron et huile d'olive",
            "Parsley and seasoned fine bulgur, lemon juice and olive oil",
            "بقدونس وبرغل ناعم متبّل، عصير ليمون وزيت زيتون",
          ),
          price: 6.5,
          photo: "taboule",
        },
        {
          id: "fattouche",
          name: t("Fattouche", "Fattoush", "فتوش"),
          description: t(
            "Salade méditerranéenne, croûtons de pita",
            "Mediterranean salad, pita croutons",
            "سلطة متوسطية مع خبز محمّص",
          ),
          price: 6.5,
          photo: "fattouche",
        },
        {
          id: "chankliche",
          name: t("Chankliche", "Shanklish", "شنكليش"),
          description: t(
            "Salade de feta affinée aux herbes et épices",
            "Salad of feta matured with herbs and spices",
            "سلطة فيتا معتّقة بالأعشاب والبهارات",
          ),
          price: 5.5,
          photo: "chankliche",
        },
      ],
    },
    {
      id: "grillades",
      layout: "cards",
      title: t("Grillades", "Grills", "المشاوي"),
      note: t("En assiette, avec accompagnement", "Served as a plate, with sides", "تُقدَّم في صحن مع المقبلات"),
      items: [
        {
          id: "phoenicia-mix",
          name: t("Phoenicia mix", "Phoenicia mix", "Phoenicia ميكس"),
          description: t(
            "1 brochette de kafta, 1 brochette de chich taouk, chawarma bœuf ou poulet, crème à l'ail, houmous, frites et salade au choix",
            "1 kafta skewer, 1 shish taouk skewer, beef or chicken shawarma, garlic cream, hummus, fries and a salad of your choice",
            "سيخ كفتة، سيخ شيش طاووق، شاورما لحمة أو دجاج، كريما بالثوم، حمص، بطاطا مقلية وسلطة من اختيارك",
          ),
          price: 16.9,
          tags: ["SIGNATURE"],
          photo: "phoenicia-mix",
        },
        {
          id: "assiette-chawarma-viande",
          name: t("Chawarma viande", "Beef shawarma", "شاورما لحمة"),
          description: t(
            "Émincé de bœuf aux épices, sauce sésame, frites et salade au choix",
            "Thinly sliced spiced beef, sesame sauce, fries and a salad of your choice",
            "شرائح لحم بقر بالبهارات، صلصة طحينة، بطاطا مقلية وسلطة من اختيارك",
          ),
          price: 15.9,
          photo: "assiette-chawarma-viande",
        },
        {
          id: "assiette-chawarma-poulet",
          name: t("Chawarma poulet", "Chicken shawarma", "شاورما دجاج"),
          description: t(
            "Émincé de poulet mariné aux épices, crème à l'ail et frites",
            "Thinly sliced chicken marinated in spices, garlic cream and fries",
            "شرائح دجاج متبّلة بالبهارات، كريما بالثوم وبطاطا مقلية",
          ),
          price: 14.9,
          photo: "assiette-chawarma-poulet",
        },
        {
          id: "assiette-chich-taouk",
          name: t("Chich taouk, 2 brochettes", "Shish taouk, 2 skewers", "شيش طاووق، سيخان"),
          description: t(
            "Filet de poulet mariné aux épices, crème à l'ail, frites et salade au choix",
            "Chicken fillet marinated in spices, garlic cream, fries and a salad of your choice",
            "فيليه دجاج متبّل بالبهارات، كريما بالثوم، بطاطا مقلية وسلطة من اختيارك",
          ),
          price: 13.9,
          photo: "assiette-chich-taouk",
        },
        {
          id: "assiette-kafta",
          name: t("Kafta, 2 brochettes", "Kafta, 2 skewers", "كفتة، سيخان"),
          description: t(
            "Bœuf et agneau, herbes, oignons, houmous, frites et salade au choix",
            "Beef and lamb, herbs, onions, hummus, fries and a salad of your choice",
            "لحم بقر وغنم، أعشاب، بصل، حمص، بطاطا مقلية وسلطة من اختيارك",
          ),
          price: 14.9,
          photo: "assiette-kafta",
        },
      ],
    },
    {
      id: "sandwichs",
      layout: "cards",
      title: t("Sandwichs", "Wraps", "السندويشات"),
      items: [
        {
          id: "sandwich-chawarma-boeuf",
          name: t("Chawarma bœuf", "Beef shawarma", "شاورما لحمة"),
          description: t(
            "Émincé de bœuf, crudités, crème de sésame",
            "Thinly sliced beef, raw vegetables, sesame cream",
            "شرائح لحم بقر، خضار، طحينة",
          ),
          price: 8,
          tags: ["SIGNATURE"],
          photo: "sandwich-chawarma-boeuf",
        },
        {
          id: "sandwich-chawarma-poulet",
          name: t("Chawarma poulet", "Chicken shawarma", "شاورما دجاج"),
          description: t(
            "Émincé de poulet, crudités, crème à l'ail",
            "Thinly sliced chicken, raw vegetables, garlic cream",
            "شرائح دجاج، خضار، كريما بالثوم",
          ),
          price: 7.5,
          photo: "sandwich-chawarma-poulet",
        },
        {
          id: "sandwich-chich-taouk",
          name: t("Chich taouk", "Shish taouk", "شيش طاووق"),
          description: t(
            "Filet de poulet mariné, crudités, crème à l'ail",
            "Marinated chicken fillet, raw vegetables, garlic cream",
            "فيليه دجاج متبّل، خضار، كريما بالثوم",
          ),
          price: 7.5,
          photo: "sandwich-chich-taouk",
        },
        {
          id: "sandwich-kafta",
          name: t("Kafta", "Kafta", "كفتة"),
          description: t(
            "Brochette de bœuf et d'agneau, crudités, houmous, crème de sésame",
            "Beef and lamb skewer, raw vegetables, hummus, sesame cream",
            "سيخ لحم بقر وغنم، خضار، حمص، طحينة",
          ),
          price: 8,
          photo: "sandwich-kafta",
        },
        {
          id: "sandwich-falafel",
          name: t("Falafel", "Falafel", "فلافل"),
          description: t(
            "Falafels, crudités, crème de sésame",
            "Falafel, raw vegetables, sesame cream",
            "فلافل، خضار، طحينة",
          ),
          price: 7,
          tags: ["V"],
          photo: "sandwich-falafel",
        },
        {
          id: "sandwich-phoenicia",
          name: t("Phoenicia végétarienne", "Vegetarian Phoenicia", "Phoenicia نباتي"),
          description: t(
            "Aubergine, choux-fleurs, crudités, crème de sésame et frites",
            "Aubergine, cauliflower, raw vegetables, sesame cream and fries",
            "باذنجان، قرنبيط، خضار، طحينة وبطاطا مقلية",
          ),
          price: 7,
          tags: ["V"],
          photo: "sandwich-phoenicia",
        },
        {
          id: "sandwich-makanek",
          name: t("Makanek", "Makanek", "مقانق"),
          description: t(
            "Saucisses de bœuf, crudités, houmous",
            "Beef sausages, raw vegetables, hummus",
            "نقانق لحم بقر، خضار، حمص",
          ),
          price: 8,
        },
      ],
    },
    {
      id: "burgers",
      layout: "cards",
      title: t("Burgers", "Burgers", "البرغر"),
      items: [
        {
          id: "burger-kafta",
          name: t("Kafta burger libanais", "Lebanese kafta burger", "برغر كفتة لبناني"),
          description: t(
            "Kafta grillée, sauce maison, oignons caramélisés, champignons, frites, fromage fondant et mélasse de grenade",
            "Grilled kafta, house sauce, caramelised onions, mushrooms, fries, melted cheese and pomegranate molasses",
            "كفتة مشوية، صلصة البيت، بصل مكرمل، فطر، بطاطا مقلية، جبنة ذائبة ودبس رمان",
          ),
          price: null,
        },
        {
          id: "burger-chich-taouk",
          name: t("Chich taouk burger", "Shish taouk burger", "برغر شيش طاووق"),
          description: t(
            "Taouk mariné aux épices libanaises, sauce à l'ail, frites, salade de choux, cornichons, mayonnaise et ketchup",
            "Chicken marinated in Lebanese spices, garlic sauce, fries, coleslaw, pickles, mayonnaise and ketchup",
            "طاووق متبّل بالبهارات اللبنانية، صلصة ثوم، بطاطا مقلية، سلطة ملفوف، مخلل، مايونيز وكاتشب",
          ),
          price: null,
        },
      ],
    },
    {
      id: "formules",
      layout: "formules",
      band: "noir",
      title: t("Formules", "Set menus", "وجبات كاملة"),
      items: [
        {
          id: "formule-vegetarienne",
          name: t("Végétarienne", "Vegetarian", "الوجبة النباتية"),
          description: t(
            "Sandwich falafel ou Phoenicia + frites + boisson",
            "Falafel or Phoenicia wrap + fries + drink",
            "سندويش فلافل أو Phoenicia + بطاطا مقلية + مشروب",
          ),
          price: 10.5,
          tags: ["V"],
        },
        {
          id: "formule-viandes",
          name: t("Sandwich viandes", "Meat wrap", "وجبة سندويش اللحوم"),
          description: t(
            "Chawarma bœuf ou poulet, chich taouk ou kafta + frites + boisson",
            "Beef or chicken shawarma, shish taouk or kafta + fries + drink",
            "شاورما لحمة أو دجاج، شيش طاووق أو كفتة + بطاطا مقلية + مشروب",
          ),
          price: 11.5,
        },
        {
          id: "formule-etudiants",
          name: t("Étudiants", "Students", "وجبة الطلاب"),
          description: t(
            "Un sandwich au choix, végé ou viande + frites + boisson + sauce ketchup ou mayo",
            "Any wrap, veggie or meat + fries + drink + ketchup or mayo",
            "سندويش من اختيارك، نباتي أو لحمة + بطاطا مقلية + مشروب + كاتشب أو مايونيز",
          ),
          price: 10,
        },
      ],
    },
    {
      id: "pieces",
      layout: "list",
      band: "noir",
      title: t("Pièces", "Bites", "قطع"),
      note: t("Prix à la pièce", "Price per piece", "السعر للقطعة الواحدة"),
      items: [
        {
          id: "kebbe",
          name: t("Kebbé", "Kibbeh", "كبة"),
          description: t("Boulette de boulgour à la viande", "Bulgur and meat ball", "كرة برغل باللحمة"),
          price: 1.75,
        },
        {
          id: "falafel",
          name: t("Falafel", "Falafel", "فلافل"),
          description: t(
            "Boulette vegan à base de pois chiches",
            "Vegan chickpea ball",
            "كرة نباتية من الحمص",
          ),
          price: 1,
          tags: ["VG"],
        },
        {
          id: "samboussek",
          name: t("Samboussek viande", "Meat sambousek", "سمبوسك لحمة"),
          description: t("Chausson fourré à la viande", "Turnover filled with meat", "معجّنة محشوة باللحمة"),
          price: 1.5,
        },
        {
          id: "rakakat",
          name: t("Rakakat fromage", "Cheese rakakat", "رقاقات جبنة"),
          description: t("Cigare fourré au fromage", "Crisp roll filled with cheese", "أصابع محشوة بالجبنة"),
          price: 1.5,
        },
        {
          id: "fatayer",
          name: t("Fatayer", "Fatayer", "فطاير"),
          description: t(
            "Triangle farci aux épinards citronnés",
            "Triangle filled with lemony spinach",
            "مثلثات محشوة بالسبانخ والليمون",
          ),
          price: 1.25,
        },
        {
          id: "safihat",
          name: t("Safihat", "Sfiha", "صفيحة"),
          description: t(
            "Mini pizza libanaise à la viande",
            "Small Lebanese meat pizza",
            "بيتزا لبنانية صغيرة باللحمة",
          ),
          price: 1.5,
        },
      ],
    },
    {
      id: "accompagnements",
      layout: "list",
      band: "noir",
      title: t("Accompagnements", "Sides", "المقبلات الجانبية"),
      items: [
        {
          id: "minis-mezzes",
          name: t("Minis mezzés", "Mini mezze", "ميني مزة"),
          description: t("Houmous, caviar ou taboulé", "Hummus, caviar or tabbouleh", "حمص أو متبّل أو تبولة"),
          price: 2.5,
        },
        {
          id: "frites",
          name: t("Frites", "Fries", "بطاطا مقلية"),
          price: 3.5,
          variants: [
            { label: t("petite", "small", "صغيرة"), price: 3.5 },
            { label: t("grande", "large", "كبيرة"), price: 4.5 },
          ],
        },
        {
          id: "sauce",
          name: t("Sauce au choix", "Sauce of your choice", "صلصة على ذوقك"),
          description: t(
            "Mayonnaise, ketchup, sésame ou ail",
            "Mayonnaise, ketchup, sesame or garlic",
            "مايونيز أو كاتشب أو طحينة أو ثوم",
          ),
          price: 0.5,
        },
      ],
    },
    {
      id: "desserts",
      layout: "cards",
      title: t("Desserts", "Desserts", "الحلويات"),
      items: [
        {
          id: "mohalabia",
          name: t("Mohalabia", "Muhallabia", "مهلبية"),
          description: t(
            "Flan à la fleur d'oranger et à l'eau de rose",
            "Flan with orange blossom and rose water",
            "مهلبية بماء الزهر وماء الورد",
          ),
          price: 3.5,
          tags: ["SIGNATURE"],
          photo: "mohalabia",
        },
        {
          id: "mohalabia-cheesecake",
          name: t("Mohalabia cheesecake", "Muhallabia cheesecake", "تشيزكيك المهلبية"),
          description: t(
            "Flan à la fleur d'oranger, à l'eau de rose et au sirop de fraise",
            "Flan with orange blossom, rose water and strawberry syrup",
            "مهلبية بماء الزهر وماء الورد وشراب الفراولة",
          ),
          price: 4.5,
        },
        {
          id: "baklawa",
          name: t("Baklawa", "Baklava", "بقلاوة"),
          description: t(
            "Pâte feuilletée aux pistaches ou noix de cajou",
            "Filo pastry with pistachios or cashews",
            "رقائق عجين بالفستق أو الكاجو",
          ),
          price: 1.3,
        },
        {
          id: "tiramisu",
          name: t("Tiramisu fait maison", "Homemade tiramisu", "تيراميسو محضّر في المطعم"),
          price: 3.5,
        },
        {
          id: "patisserie-orientale",
          name: t("Pâtisserie orientale", "Oriental pastry", "حلويات شرقية"),
          price: 2.5,
        },
      ],
    },
    {
      id: "boissons",
      layout: "list",
      title: t("Boissons", "Drinks", "المشروبات"),
      items: [
        { id: "verre-de-vin", name: t("Verre de vin", "Glass of wine", "كأس نبيذ"), price: 3.5 },
        { id: "bouteille-de-vin", name: t("Bouteille de vin", "Bottle of wine", "زجاجة نبيذ"), price: 15 },
        { id: "biere", name: t("Bière, 25 cl", "Beer, 25 cl", "بيرة، 25 سل"), price: 3.5 },
        { id: "soda", name: t("Soda, 33 cl", "Soft drink, 33 cl", "مشروب غازي، 33 سل"), price: 1.8 },
        { id: "red-bull", name: t("Red Bull", "Red Bull", "ريد بول"), price: 2.5 },
        { id: "eau", name: t("Eau", "Water", "ماء"), price: 1.5 },
      ],
    },
  ],
});

export const menuItems: readonly MenuItem[] = menu.categories.flatMap((c) => c.items);

export const menuItemById = (id: string): MenuItem | undefined => menuItems.find((i) => i.id === id);

/** The five dishes of the home page, in serving order. */
export const SIGNATURE_IDS = [
  "assiette-mezzes",
  "caviar-betteraves",
  "phoenicia-mix",
  "sandwich-chawarma-boeuf",
  "mohalabia",
] as const;
