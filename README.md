# Phoenicia

Site du restaurant libanais Phoenicia, 9 place Philippe Lebon à Lille. Deux pages et les mentions légales, trois langues (français, anglais, arabe), sans traceur.

> **Avant la mise en ligne**, lire [docs/CONTENT_TO_CONFIRM.md](docs/CONTENT_TO_CONFIRM.md) : prix, horaires, mentions légales, et l'ancien nom de domaine, qui est détourné.

## Lancer le site

Il faut Node 22.18 ou plus récent et pnpm.

```bash
pnpm install
```

```bash
pnpm dev
```

Le site s'ouvre sur http://localhost:3000.

## Où changer quoi

| Pour changer | Fichier |
|---|---|
| Horaires, jours fériés, téléphone, adresse, note Google, liens, mentions légales | `src/config/site.ts` |
| Plats, prix, suppléments, catégories, plats de l'accueil | `content/carte.json`, que le restaurateur modifie dans Locabey Editor : voir plus bas |
| Avis | `src/content/reviews.ts` |
| Description et source des photos | `src/content/photos.ts` |
| Textes du site | `src/i18n/fr.ts`, `en.ts`, `ar.ts` |
| Couleurs, espacements, bandes | `src/app/globals.css` |
| Lumière autour des cinq plats de l'accueil | `src/app/globals.css`, blocs `[data-plat="…"]`, un par photo du site. Une photo envoyée depuis Locabey Editor reçoit un ovale simple |

Chaque fait n'est écrit qu'à un seul endroit. La pastille « Ouvert », le tableau des horaires, le pied de page et les données pour Google en découlent. `pnpm test` signale un oubli dans ces fichiers, et la compilation s'arrête si la carte n'est pas valide : le site en ligne reste alors tel quel.

**Fermeture exceptionnelle.** Ajouter une ligne dans `hours.exceptions` :

```ts
{ date: "2027-01-01", windows: [] },                                  // fermé
{ date: "2026-12-31", windows: [{ open: "11:30", close: "17:00" }] }, // horaires réduits
```

## La carte se modifie dans Locabey Editor

Le restaurateur change ses plats dans Locabey Editor, https://editor.locabey.com (dépôt `HadyCloud/locabey-editor`, qui fixe le format du fichier). Chaque publication est un commit ici, et Cloudflare republie le site.

- L'éditeur n'écrit que `content/carte.json` et `public/carte-photos/` : les photos envoyées, et `version.json`, qui lui dit qu'une publication est en ligne.
- `content/carte.json` se modifie aussi à la main : l'éditeur repart toujours de ce qui est sur GitHub. Les catégories se gèrent ainsi, avec la phrase sous leur titre (`note`), de même que `site`, ce que seul ce site connaît : bande noire, place sur la table de l'accueil (`home`, de 1 à 5).
- Les allergènes d'un plat s'affichent en icônes sous sa description, avec leurs noms en bas de la carte. Icônes et noms sont dans `src/content/allergens.ts`, le même fichier que dans l'éditeur.
- `content/carte-pdf.css` est le style de la carte que le restaurateur imprime depuis l'éditeur. Le site ne s'en sert pas.
- **Prix**, en centimes. `[{ "amount": 550 }]` s'affiche « 5,50 € », `[]` s'affiche « Prix sur place ». Plusieurs prix portent chacun un `label`, comme les frites.
- Un texte sans traduction à jour s'affiche en français. Un plat épuisé (`"hidden": true`) ou une catégorie vide ne s'affichent pas.
- L'accueil montre toujours cinq plats (`"featured": true`), chacun avec une photo.
- « Halal » et « Sans gluten » ne sont pas proposés au restaurateur tant que rien n'est confirmé par écrit. Ensuite, ajouter `HALAL` ou `SG` aux `tags` du fichier, et les retirer du test dans `tests/unit/menu.test.tsx`.
- Aucun test ne doit nommer un vrai plat : ils lisent le fichier, ou se servent de `tests/carte-fixture.ts`.

## Photos et films

Les originaux sont dans `photos/` et `video/`. Le site sert des versions allégées, à refaire après chaque changement :

```bash
pnpm assets:photos houmous
```

```bash
pnpm assets:video hero
```

Sans nom, la commande refait tout : une dizaine de minutes pour les photos. `pnpm assets:og` refait l'image de partage et les icônes, `pnpm assets:docs` le tableau des sources, `pnpm assets` l'ensemble. Les films demandent `ffmpeg`.

Pour ajouter une photo de plat, suivre la fin de [docs/PHOTO_REQUEST.md](docs/PHOTO_REQUEST.md).

## Réservation

Aujourd'hui, « Réserver » appelle le restaurant sur téléphone et affiche le numéro sur ordinateur.

Pour prendre les réservations en ligne :

1. Créer Phoenicia sur la plateforme, et y ajouter l'adresse du site parmi celles qui peuvent afficher le formulaire. Sinon le cadre reste vide.
2. Dans `src/config/site.ts`, champ `reservations` : remplacer `"phone"` par `"platform"` au début de la ligne `mode`, et donner le code du restaurant dans `slug`.

Le formulaire prend alors la place du numéro dans la section Réserver, et les boutons y mènent.

## Contrôles

| Commande | Ce qu'elle vérifie |
|---|---|
| `pnpm typecheck` et `pnpm lint` | Types et style du code |
| `pnpm test` | Horaires, carte, traductions, composants |
| `pnpm contrast` | Contraste de toutes les paires de couleurs (WCAG AA) |
| `pnpm e2e` | Le site dans un navigateur : liens, langues, clavier, carte, film, accessibilité, petits écrans |
| `pnpm screens` | Une capture de chaque section dans `reports/screens` |
| `pnpm lighthouse` | Note Lighthouse sur téléphone |

Les trois derniers contrôlent la version compilée : faire d'abord `pnpm build`. `pnpm e2e` lance ensuite le site tout seul ; pour `screens` et `lighthouse`, lancer `pnpm start` dans un autre terminal.

Pour tester une adresse déjà publiée : `E2E_URL=https://adresse-du-site.fr pnpm e2e`.

La première fois, `pnpm exec playwright install chromium` installe le navigateur. Pour en utiliser un autre, donner son chemin dans `CHROMIUM_PATH`.

Une adresse finissant par `?motion=reduce` montre le site sans animation.

## Mettre en ligne sur Cloudflare

1. Choisir l'adresse définitive. **Pas** `restaurant-phoenicia.fr`, qui n'appartient plus au restaurant.
2. La donner au site, puis publier :

```bash
NEXT_PUBLIC_SITE_URL=https://adresse-du-site.fr pnpm cf:deploy
```

La commande refuse de partir sans adresse : sinon l'image de partage et les liens pour Google seraient faux. Depuis un ordinateur, se connecter d'abord avec `pnpm exec wrangler login`.

Autre solution, sans ordinateur : dans Cloudflare, ouvrir le Worker `phoenicia`, puis Settings → Builds → Connect, et choisir ce dépôt. Commande de construction : vide. Commande de déploiement : `pnpm cf:deploy`. Commande de déploiement des autres branches : `pnpm exec opennextjs-cloudflare build && pnpm exec opennextjs-cloudflare upload` (celle que Cloudflare propose échoue, car le site n'est pas construit). Variable de compilation : `NEXT_PUBLIC_SITE_URL`. Le site se republie alors à chaque modification. Pas encore essayé. **Le restaurateur en a besoin** : sans cette liaison, ce qu'il publie depuis Locabey Editor arrive dans ce dépôt mais pas en ligne.

3. Dans Cloudflare, relier le domaine au Worker `phoenicia` (nom dans `wrangler.jsonc`).
4. Mettre la nouvelle adresse sur la fiche Google et sur Instagram.
5. Envoyer `https://adresse-du-site.fr/sitemap.xml` dans la Search Console.

`pnpm cf:preview` montre le résultat sur votre machine avant de publier.

### La version d'essai

Une adresse en `workers.dev` est toujours masquée de Google ; le vrai domaine ne l'est pas. Pour mettre l'essai à jour depuis une session Claude Code :

```bash
NEXT_PUBLIC_SITE_URL=https://phoenicia.votre-compte.workers.dev pnpm cf:trial
```

Ces sessions ne peuvent pas envoyer les photos et les films à part, comme le fait `pnpm cf:deploy` : ils voyagent dans le Worker, limité à 64 Mio (57 aujourd'hui). À garder pour les essais, car chaque fichier compte alors comme une demande au Worker, et la première visite après une pause est plus lente.

`pnpm cf:deploy` remplace l'essai : c'est le même Worker.

## Documentation

- [docs/PLAN.md](docs/PLAN.md) : brief de design, architecture, choix et contrôles
- [docs/CONTENT_TO_CONFIRM.md](docs/CONTENT_TO_CONFIRM.md) : ce qui reste à confirmer, et la source de chaque fait
- [docs/PHOTO_REQUEST.md](docs/PHOTO_REQUEST.md) : photos à fournir
- [docs/PHOTO_SOURCES.md](docs/PHOTO_SOURCES.md) : origine et droits des images
