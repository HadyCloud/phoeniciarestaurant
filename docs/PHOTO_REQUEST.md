# Photos à fournir

Le site n'a aucun trou : quand une photo manque, le plat s'affiche sans image. Voici ce qui le rendrait plus beau, dans l'ordre.

Un téléphone récent suffit : lumière du jour près de la vitrine, sans flash, sans filtre, fichier d'origine (pas une capture ni un envoi WhatsApp).

## 1. Le lieu

| Photo | Cadrage | Où elle ira |
|---|---|---|
| **Façade** avec l'enseigne, porte ouverte, en fin de journée | Horizontal | Infos, image de partage |
| **Salle** avec quelques tables dressées, mur de briques et horloge | Horizontal et vertical | Réserver, film d'accueil |
| **Terrasse**, si elle existe | Horizontal | Infos |
| Comptoir plein, avant le service | Horizontal, un pas en arrière | Film d'accueil |

La façade est la plus urgente : celle de la fiche Google a été générée par ChatGPT, et le site n'utilise que de vraies photos.

## 2. Une vraie vidéo de 15 secondes

Pour remplacer peu à peu les photos animées du film d'accueil. Filmer à l'horizontale **et** à la verticale, téléphone posé ou tenu à deux mains, 4 à 5 secondes par plan :

- la broche de chawarma qui tourne et la coupe ;
- l'huile d'olive versée sur le houmous ;
- une grande assiette posée sur une table ;
- la salle, un soir de service, avec l'accord des personnes visibles.

## 3. Les plats sans photo

Même cadrage pour tous : l'assiette entière, vue de trois quarts, sur la même table sombre que les autres photos.

| Catégorie | Plats |
|---|---|
| Mezzés | Laban bi khyar · Batata coriandre · Labné |
| Assiettes mezzés | Mezzés au choix |
| Sandwichs | Makanek |
| Burgers | Kafta burger libanais · Chich taouk burger |
| Pièces | Kebbé · Falafel · Samboussek · Rakakat · Fatayer · Safihat (une photo de groupe suffit) |
| Desserts | Mohalabia cheesecake · Baklawa · Tiramisu · Pâtisserie orientale |

## 4. Les plats à refaire en haute définition

Les 24 photos de plats viennent d'Uber Eats et ne font que 550 pixels de large. Si le photographe a gardé les originaux, les envoyer tels quels. Priorité aux cinq plats de l'accueil : assiette de mezzés, caviar de betteraves, Phoenicia mix, chawarma bœuf, mohalabia.

## 5. Le logo

Le fichier d'origine, en AI, SVG ou PDF.

## Ajouter une photo de plat

Le plus simple : l'envoyer depuis « Ma carte », sur locabey.com. Pour choisir le point à garder visible et servir plusieurs tailles, passer par le dépôt :

1. Déposer le fichier dans `photos/plats/`, par exemple `labne.jpg`.
2. La décrire dans `src/content/photos.ts` : point à garder visible, texte de remplacement dans les trois langues, source.
3. Lancer `pnpm assets:photos labne`.
4. Dans `content/carte.json`, donner la photo au plat : `"photo": { "small": "public/images/labne-480.webp", "large": "public/images/labne-1200.webp" }`.
5. Lancer `pnpm assets:docs`.
