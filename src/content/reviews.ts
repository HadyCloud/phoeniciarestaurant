export type Review = {
  id: string;
  /** First name and initial, as on every site of the house. */
  author: string;
  rating: 4 | 5;
  /** Date of the review on Google. */
  date: string;
  text: string;
};

/**
 * Real Google reviews, copied from the listing on 23 December 2026 (4,9/5, 341 reviews). Kept in their original
 * language; only accents and spacing are tidied, and nothing is cut except at the end of a sentence.
 */
export const reviews: readonly Review[] = [
  {
    id: "margaux",
    author: "Margaux D.",
    rating: 5,
    date: "2026-08-14",
    text: "C'est la deuxième fois que je mange chez Phoenicia, et sûrement pas la dernière ! Tous les mezze étaient absolument excellents, frais, variés et savoureux.",
  },
  {
    id: "karim",
    author: "Karim F.",
    rating: 5,
    date: "2026-12-12",
    text: "Très bonne adresse ! Les plats sont délicieux et les portions très généreuses, on ne repart pas avec la faim.",
  },
  {
    id: "joseph",
    author: "Joseph T.",
    rating: 5,
    date: "2026-06-24",
    text: "Excellent restaurant libanais, tenu par des personnes très chaleureuses (Phéniciens d'où le nom). Découverte pour moi du vin libanais fruité et doux, j'y retournerai sans hésiter.",
  },
  {
    id: "marc",
    author: "Marc B.",
    rating: 5,
    date: "2026-05-20",
    text: "Les assiettes sont copieuses et le dessert est incroyable ! Le tout pour un prix très abordable en 2026. De plus, les employés sont très gentils, serviables et disponibles.",
  },
  {
    id: "mohamed-ali",
    author: "Mohamed Ali K.",
    rating: 4,
    date: "2026-04-12",
    text: "Les falafels sont très bons, ils ne laissent pas cet arrière-goût amer. Le shawarma était super bon et bien mariné.",
  },
  {
    id: "sergio",
    author: "Sergio L.",
    rating: 5,
    date: "2026-09-30",
    text: "Chaque fois que je suis entré dans ce restaurant, je me suis vraiment senti comme à la maison. L'ambiance, l'hospitalité et la cuisine sont 100 % authentiquement libanaises.",
  },
  {
    id: "clea",
    author: "Clea",
    rating: 5,
    date: "2026-10-15",
    text: "Le menu étudiant est une excellente surprise : non seulement il est très copieux, mais son rapport qualité-prix est imbattable.",
  },
  {
    id: "kevin",
    author: "Kévin",
    rating: 5,
    date: "2026-11-13",
    text: "Une véritable pépite libanaise à Lille ! L'équipe est incroyablement accueillante, toujours avec le sourire et d'excellents conseils pour guider nos choix.",
  },
  {
    id: "soumia",
    author: "Soumia E.",
    rating: 5,
    date: "2025-09-11",
    text: "La viande est incroyablement tendre et de grande qualité. Les ingrédients sont toujours frais, et l'accueil est tout simplement parfait. À tester sans hésiter !",
  },
  {
    id: "mael",
    author: "Maël U.",
    rating: 5,
    date: "2026-10-11",
    text: "Super ambiance, qualité au top et très bon rapport qualité prix. Un restaurant idéal pour un dimanche midi au soleil.",
  },
  {
    id: "m-v",
    author: "M. V.",
    rating: 5,
    date: "2026-07-28",
    text: "On y mange très bien, la nourriture est excellente et traditionnelle. Il y a aussi beaucoup de possibilités sans viande.",
  },
  {
    id: "peggy",
    author: "Peggy B.",
    rating: 4,
    date: "2026-10-29",
    text: "Accueil des plus sympathiques !! Service ultra rapide (à notre demande, nous n'avions que 20 min !). Les plats/mezze très bons !",
  },
  {
    id: "david",
    author: "David D.",
    rating: 5,
    date: "2026-05-20",
    text: "Excellent restaurant libanais. Service vraiment très chaleureux, produits frais et plusieurs options végétariennes.",
  },
];
