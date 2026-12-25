# Phoenicia · plan du site

## Brief de design

**Le lieu.** Restaurant libanais de quartier, 9 place Philippe Lebon à Lille : comptoir de granit garni de mezzés, mur de briques, grande horloge aux chiffres romains, ampoules ambrées. On s'assied, on emporte, et on y vient le midi comme le soir.

**Preset : MAISON.** Un vrai restaurant assis, une salle en brique et en bois, un service du soir et un logo classique en capitales romaines : c'est le terrain de MAISON. Sa structure est reprise (2 pages, vidéo plein écran avec le logo en H1, avis sous une vidéo large, téléphone en grand, carte et fiche de visite), sauf la présentation des cinq signatures. Tout le reste vient de Phoenicia.

**Palette, relevée sur le logo, la carte imprimée et la salle**

| Rôle | Couleur | D'où elle vient |
|---|---|---|
| Charbon | `#16120e`, `#0d0b09` | disque noir du logo, papier noir de la carte |
| Or | `#dcb170`, `#eccf95`, texte `#704d15` | cèdre du logo, prix de la carte (`#EEAE57`) |
| Papier | `#f6f0e4`, `#ebe1cd` | houmous et pain, éclaircis |
| Brique | `#6e3b23`, `#48240f` | mur de la salle, assombri : bande des avis |
| Sable | `#ddcfba` | murs taupe rosé, éclaircis : bande des infos |

**Typographies, relevées sur la carte imprimée.** DM Serif Display pour les titres et les prix, italique pour la chute ; Josefin Sans pour les étiquettes et le texte. Ce sont les deux polices de leur carte. En arabe : Amiri et Noto Sans Arabic.

**Motifs.** Le filet qui s'efface autour d'un losange, sous le nom dans le logo. Les arcades en ogive au bord des bandes, soulignées d'un filet d'or là où le film rencontre la table : deux fonds sombres, une seule frontière. Les dessins au trait de la carte imprimée, très discrets, sur la page La Carte. L'ardoise noire de leurs photos de plats, pour les cinq signatures : une seule longue table, d'où les assiettes sortent de l'ombre.

**Champ lexical.** Les Phéniciens : la mer, l'alphabet.

**Pages et sections**

1. **Accueil** : vidéo et logo · signatures · avis · réserver · infos
2. **La Carte** : 11 catégories, onglets collants, photos en grand
3. **Mentions légales** : éditeur, hébergeur, données
4. Page 404 et page d'erreur dans la voix de la maison

**Titres**

| Section | Français | English | العربية |
|---|---|---|---|
| Hero (leur slogan) | Le vrai goût du Liban à Lille | The true taste of Lebanon in Lille | طعم لبنان الحقيقي في ليل |
| Signatures | Nos cinq *signatures.* | Our five *signatures.* | خمسة أطباق *بتوقيعنا.* |
| Avis | Vos mots, *à la lettre.* | Your words, *to the letter.* | كلماتكم، *بالحرف الواحد.* |
| Réserver | Un coup de fil, *une table.* | One phone call, *one table.* | مكالمة واحدة، *طاولة واحدة.* |
| Infos | Nous retrouver, *avec amour.* | Find us, *with love.* | نلقاكم هنا، *بكل حب.* |
| La Carte | La *Carte* | The *Menu* | قائمة *الطعام* |
| 404 | Cette page a pris *le large.* | This page has *set sail.* | هذه الصفحة *أبحرت بعيدًا.* |

## Architecture

| Dossier | Rôle |
|---|---|
| `src/config/site.ts` | Tous les faits : adresse, horaires, téléphone, note, mentions légales. Chaque fait incertain porte `confirmed: false` et sa source |
| `content/carte.json` | La carte, modifiée par le restaurateur dans Locabey Editor : voir le README |
| `src/content/` | Lecture de la carte (contrôlée par un schéma Zod), avis, photos |
| `src/i18n/` | Textes en français, anglais, arabe. Le français donne la forme ; un texte oublié ailleurs bloque la compilation |
| `src/components/` | `layout` (bandeau, en-tête, pied), `sections` (accueil, carte), `motion` (film, rideau, révélations), `ui` |
| `src/lib/` | Horaires et pastille d'ouverture, formats, référencement |
| `scripts/` | Photos, films, image de partage, contraste, captures, Lighthouse |
| `tests/` | Tests unitaires et tests dans un navigateur |

**Rendu.** Next.js 16 sur Cloudflare (OpenNext). Une seule adresse par page : la langue est gardée dans un cookie `lang`, le seul du site, posé uniquement quand on change de langue. Le choix de couper les animations reste dans l'onglet, le temps de la visite. L'arabe passe toute la page de droite à gauche.

**Pastille d'ouverture.** Calculée dans le navigateur à l'heure de Paris, toutes les 30 secondes : ouvert, ferme bientôt, fermé jusqu'à telle heure, demain ou tel jour. Les jours fériés remplacent les horaires de la semaine.

**Film d'accueil.** Monté à partir de vraies images du restaurant, avec une version pour l'ordinateur et une pour le téléphone. Il se charge après la page, s'arrête hors de l'écran, et ne se charge pas du tout en économie de données ou en animations réduites.

**Carte du quartier.** Plan OpenStreetMap chargé seulement quand on s'en approche. Si le plan ne répond pas, une carte avec l'adresse et l'itinéraire prend sa place.

## Écarts avec le modèle

| Écart | Raison |
|---|---|
| Les cinq signatures sur une longue table sombre, au lieu de l'accordéon du modèle | Une présentation propre à Phoenicia. Les photos n'ont plus de cadre : leur fond d'ardoise se fond dans le noir. Les plats s'allument l'un après l'autre ; sur ordinateur, la lumière suit celui qu'on pointe et ses ingrédients se déplient. Sur téléphone, les cinq plats se voient sans balayer |
| Pas de note Google dans les données structurées (`aggregateRating`) | Google n'accepte pas qu'un commerce publie sa propre note, et peut pénaliser la page. La note reste visible sur le site |
| Pas de balises `hreflang` | Elles demandent une adresse par langue. Ici la langue est dans un cookie |
| « Réserver » appelle le restaurant, sans formulaire | Phoenicia n'est pas sur la plateforme de réservation. Le site est prêt : voir le README, partie Réservation |
| Bouton « itinéraire » dans l'en-tête du téléphone | Appel et itinéraire restent à un geste, où que l'on soit |
| Bouton « Mettre les animations en pause » visible au clavier seulement, à la deuxième touche Tab | Retiré du pied de page à la demande du client. Un moyen d'arrêter ce qui tourne seul reste nécessaire pour l'accessibilité |
| Mentions légales sur une page à part, `/mentions-legales` | Le pied de page reste épuré, à la demande du client ; un lien discret y mène |
| Pas de cadre « PHOTO · … » à la place des photos manquantes | Les plats sans photo s'affichent en texte, comme sur la carte imprimée. La liste est dans PHOTO_REQUEST.md |
| Premier plat en grand dans certaines catégories | Les meilleures photos méritent plus qu'une vignette |
| Photos et films gardés une semaine par les navigateurs, pas un an | Le nom du fichier ne change pas quand on remplace une photo |
| Film fait en partie de photos animées par un mouvement de caméra | Peu de vidéos publiques, et aucune image générée |

## Contrôles des 23 et 24 décembre 2026

| Contrôle | Résultat |
|---|---|
| Types, style du code, compilation | Aucune erreur |
| Tests unitaires | 35 sur 35 |
| Tests dans un navigateur | 34 sur 34 : accessibilité (axe) en trois langues, table des signatures, liens, clavier, 404, données structurées, plan et repli, film, animations réduites, écrans de 320 à 768 px, adresses d'essai masquées de Google |
| Contraste | 41 paires de couleurs, toutes conformes AA. Textes posés sur le film : 4,8 au minimum sur 20 images |
| Captures en 390 × 844 et 1440 × 900 | 120 images : toutes les sections, trois langues. Aucun débordement, aucune erreur de console |
| Table des signatures, refaite le 24 décembre | 84 mises en page, de 320 à 2560 px de large, en trois langues, et 165 fois un plat pointé : aucun nom sur un autre ni trop près du bord, hauteur stable. Contraste mesuré sur l'image, derrière chaque mot : 4,5 au minimum au repos, 5,4 quand un plat est pointé |
| Défilement, sur un téléphone simulé au processeur ralenti quatre fois | Une image toutes les 17 ms dans la table des signatures, comme dans les autres sections |
| Jonctions des arcades | 288 mesurées, sur huit densités d'écran : aucun filet clair |
| Pastille d'ouverture | Dix moments simulés : ouvert, ferme bientôt, fermé, demain, 24 et 25 décembre, lundi soir |
| Version Cloudflare (OpenNext), lancée en local dans le moteur de Cloudflare | Tous les tests passent. En-têtes de sécurité et de cache corrects |
| Version d'essai publiée chez Cloudflare | 33 tests passent sur l'adresse réelle (le 34e ne concerne que la version locale). Dans la minute qui suit une publication, Cloudflare peut encore répondre 404 sur un fichier de style ou de script : attendre avant de contrôler. 459 fichiers identiques à l'octet près |
| Lighthouse téléphone, sur l'adresse publiée, 3 mesures | Version actuelle : accueil 94, 95, 97 · La Carte 96, 97, 98. Avant le titre sur la table : 96, 96, 97 · 96, 96, 97. Avant la table des signatures : 97, 98, 97 · 95, 97, 97. Le 23 : 99, 99, 100 · 97, 99, 99. À chaque fois, accessibilité et bonnes pratiques à 100, et référencement à 69 car l'essai est masqué de Google |
| Adresses absolues, compilé avec un domaine fictif | Page canonique, image de partage, plan du site et données structurées portent toutes ce domaine |
| Réservation en ligne, avec un faux formulaire | Il remplace le numéro et prend sa hauteur, en trois langues |
| Lighthouse téléphone, servi comme chez Cloudflare (HTTP/2, brotli), 3 mesures | Accueil 97, 98, 97 · La Carte 97, 98, 99 |
| Lighthouse téléphone, serveur local (HTTP/1.1), 6 mesures par page | Accueil 92 à 96 · La Carte 95 à 97 · accessibilité, bonnes pratiques et référencement : 100 |

Non vérifié : l'envoi par `pnpm cf:deploy` (l'essai passe par `pnpm cf:trial`), et le rendu sur de vrais appareils (iPhone, Android).
