# À confirmer avec le restaurant

Tout ce qui est publié vient d'une source publique, relevée le 23 décembre 2026. Rien n'a été inventé. Cette liste dit ce qui reste incertain, ce que le site affiche en attendant, et où le changer.

Une fois un point confirmé, passer `confirmed` à `true` dans le fichier indiqué et rayer la ligne ici.

## 1. Urgent : l'ancien nom de domaine est détourné

`restaurant-phoenicia.fr` n'appartient plus au restaurant. L'enregistrement a expiré, puis un tiers l'a repris le 21 août 2026 (registre de l'AFNIC, valable jusqu'au 21 août 2027). L'adresse mène aujourd'hui à un site de jeux d'argent.

**La fiche Google du restaurant pointe toujours vers cette adresse** : un client qui clique sur « Site Web » arrive sur ce site de jeux.

| À faire | Qui | Quand |
|---|---|---|
| Retirer ou remplacer le lien « Site Web » de la fiche Google | Propriétaire de la fiche | Tout de suite |
| Vérifier les autres endroits où l'ancienne adresse est écrite : Instagram, cartes de visite, carte imprimée, vitrine | Restaurant | Tout de suite |
| Choisir un nouveau nom de domaine pour ce site | Restaurant | Avant la mise en ligne |
| Voir si l'ancien nom peut être récupéré (procédure SYRELI de l'AFNIC, pour les atteintes à un nom commercial) | Restaurant, avec un conseil | Quand vous voulez |

Le site ne contient aucun lien vers l'ancienne adresse, et un test automatique le vérifie.

## 2. Horaires

Fichier : `src/config/site.ts`, champ `hours`.

Deux sources se contredisent. Le site n'affiche que les heures communes aux deux, pour que personne ne trouve porte close.

| Jour | Porte du restaurant (vidéo Instagram) | Fiche Google | Affiché sur le site |
|---|---|---|---|
| Lundi | 11h30–15h | 9h–15h | 11h30–15h |
| Mardi, mercredi | 11h30–15h · 18h–23h | 11h30–15h · 18h–23h | 11h30–15h · 18h–23h |
| Jeudi à dimanche | 11h30–15h · 18h–23h | 11h30–15h · 18h30–23h | 11h30–15h · 18h30–23h |
| Jeudi 24 décembre | non précisé | 11h30–17h | 11h30–17h |
| Vendredi 25 décembre | non précisé | fermé | fermé |

- [ ] Le lundi, ouvrez-vous à 9h ou à 11h30 ?
- [ ] Du jeudi au dimanche, le service du soir commence-t-il à 18h ou à 18h30 ?
- [ ] Le 31 décembre et le 1er janvier : ouvert, fermé, horaires réduits ? Sans réponse, le site affiche les horaires habituels.

## 3. Carte et prix

Fichier : `content/carte.json`, que le restaurateur peut aussi modifier dans Locabey Editor.

| Point | Ce qu'on sait | Affiché |
|---|---|---|
| Tous les prix | Carte imprimée de **mai 2024**. Les mêmes prix figuraient sur l'ancien site en mars 2025. Rien de plus récent. | Ces prix |
| Kafta burger libanais, chich taouk burger | Annoncés sur Instagram en octobre 2026, **sans prix** | « Prix sur place » |
| Les cinq plats « signature » | Choix éditorial : assiette de mezzés, caviar de betteraves, Phoenicia mix, chawarma bœuf, mohalabia | Accueil et carte |
| Mentions « végétarien » et « vegan » | Recopiées de la carte imprimée, sans ajout | Seulement là où la carte le dit |
| Allergènes | Aucune information publique | « Allergènes et compositions : demandez à l'équipe » |

- [ ] Les prix sont-ils toujours les bons ? Envoyer la carte actuelle suffit.
- [ ] Prix des deux burgers.
- [ ] Des plats ajoutés ou retirés depuis 2024 ?
- [ ] La liste des allergènes par plat. Elle est obligatoire sur place ; je peux l'ajouter au site.

## 4. Infos pratiques

Fichier : `src/config/site.ts`.

| Point | Ce qu'on sait | Affiché |
|---|---|---|
| Réservation par téléphone | Le numéro est public ; rien ne dit que vous prenez les réservations | « Réserver » appelle le 09 83 97 42 88 |
| Viande halal | Uber Eats vous classe dans « Halal » ; vous ne l'avez écrit nulle part | Rien |
| Terrasse | Tables et chaises devant la porte dans une vidéo Instagram | Rien |
| Métro ou arrêt de bus | Non vérifié | Rien |
| Livraison | Page Uber Eats active. Une page Deliveroo existe, impossible à vérifier | Uber Eats seulement |
| Adresse e-mail | Introuvable | Rien |
| Note Google | 4,9/5 sur 341 avis, le 23/12/2026 | Cette note. À rafraîchir de temps en temps (`google.rating`) |
| Phoenicia Pizzeria, 203 rue de Solférino | Son site présente « Notre restaurant libanais » ; même gérant au registre | « La maison sœur », en bas de page |

- [ ] Prenez-vous les réservations par téléphone ? Sinon, on change le bouton.
- [ ] La viande est-elle halal ? Toute, ou une partie ?
- [ ] Terrasse : oui ou non, et combien de places ?
- [ ] Peut-on citer la pizzeria comme maison sœur ?

## 5. Mentions légales

Page `/mentions-legales`, liée en bas de toutes les pages. Fichier : `src/config/site.ts`, champ `legal`.

| Affiché | Source |
|---|---|
| LINA, SARL à associé unique, SIRET 922 466 305 00013, RCS Lille Métropole 922 466 305, siège 9 place Philippe Lebon | Annuaire des entreprises, 01/01/2027 |
| Capital de 1 000 € | BODACC A n° 20230045, annonce 1025, 5 mars 2023 : l'achat par LINA du fonds de restauration de cette adresse |
| TVA FR82 922466305 | Registre européen VIES, valide le 24/12/2026, au nom de SARL LINA |
| Directeur de la publication : Nicolas Greige | Gérant de LINA, Annuaire des entreprises, 01/01/2027 |
| Cloudflare, Inc., adresse et téléphone | Pages officielles de Cloudflare |

- [ ] Le gérant est-il toujours Nicolas Greige ? À vérifier sur un Kbis récent.
- [ ] Médiateur de la consommation : adhésion obligatoire, avec nom, adresse et site à publier. La page affiche `[MEDIATEUR]` en attendant (champ `legal.mediator`).
- [ ] Adresse e-mail de contact : obligatoire, et introuvable publiquement. La page affiche `[EMAIL]` en attendant (champ `email`).
- [ ] Le capital est-il toujours de 1 000 € ?
- [ ] L'hébergeur est Cloudflare. À corriger si le site est mis en ligne ailleurs.
- [ ] Faire relire la page par la personne qui suit les questions juridiques du restaurant.

## 6. Droits sur les images et le logo

Détail dans [PHOTO_SOURCES.md](PHOTO_SOURCES.md).

- [ ] Accord écrit pour utiliser les photos et vidéos de vos pages Uber Eats, Google et Instagram.
- [ ] Les photos Uber Eats : qui les a prises ? Si c'est un photographe envoyé par Uber Eats, vérifier que vous pouvez les utiliser ailleurs.
- [ ] Le fichier d'origine du logo (AI, SVG ou PDF). Celui du site est un tracé refait à partir de l'image publique.
- [ ] Les dessins de la carte imprimée (bol, sandwich, rouleaux) : à qui sont-ils ? Peut-on les reprendre ?

## 7. Avis et prénoms

- Les 13 avis affichés sont de vrais avis Google, recopiés le 23/12/2026, avec le prénom et l'initiale. Seuls les accents et les espaces sont corrigés ; les coupes tombent en fin de phrase.
- Certains avis citent des membres de l'équipe par leur prénom. Ces avis-là ne sont pas repris : il faudrait l'accord des personnes.

## 8. Faits vérifiés

Relevés le 23 décembre 2026, affichés tels quels.

| Fait | Valeur | Source |
|---|---|---|
| Nom | Phoenicia | Logo, porte, fiche Google |
| Adresse | 9 place Philippe Lebon, 59000 Lille | Fiche Google, Base Adresse Nationale |
| Position | 50.62832, 3.06183 | Fiche Google, recoupée avec la Base Adresse Nationale et OpenStreetMap (écart de quelques mètres) |
| Téléphone | 09 83 97 42 88 | Porte du restaurant et fiche Google |
| Sur place ou à emporter | Oui | Porte du restaurant |
| Slogan « Le vrai goût du Liban à Lille » | Mot pour mot | Votre Instagram, publication du 28 octobre 2026 |
| « Tous nos sandwichs et desserts sont faits maison », « Nos frites sont fraîches » | Mot pour mot | Carte imprimée, mai 2024 |
| Instagram | @phoenicia.lille | Compte public |
| Note Google | 4,9/5, 341 avis | Fiche Google |
| Livraison | Uber Eats | Page Uber Eats active |
| Société à cette adresse | LINA, SARL, SIREN 922 466 305 | Annuaire des entreprises (rôle à confirmer, partie 5) |
