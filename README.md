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
| Plats, prix, catégories, plats de l'accueil | `src/content/menu.ts` |
| Avis | `src/content/reviews.ts` |
| Description et source des photos | `src/content/photos.ts` |
| Textes du site | `src/i18n/fr.ts`, `en.ts`, `ar.ts` |
| Couleurs, espacements, bandes | `src/app/globals.css` |
| Lumière autour des cinq plats de l'accueil | `src/app/globals.css`, blocs `[data-plat="…"]`. Un nouveau plat reçoit un ovale simple, à régler si besoin |

Chaque fait n'est écrit qu'à un seul endroit. La pastille « Ouvert », le tableau des horaires, le pied de page et les données pour Google en découlent. `pnpm test` signale un oubli : traduction manquante, photo inconnue, prix invalide.

**Fermeture exceptionnelle.** Ajouter une ligne dans `hours.exceptions` :

```ts
{ date: "2027-01-01", windows: [] },                                  // fermé
{ date: "2026-12-31", windows: [{ open: "11:30", close: "17:00" }] }, // horaires réduits
```

**Prix.** `price: 5.5` s'affiche « 5,50 € ». `price: null` s'affiche « Prix sur place ».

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

Autre solution, sans ordinateur : dans Cloudflare, ouvrir le Worker `phoenicia`, puis Settings → Builds → Connect, et choisir ce dépôt. Commande de déploiement : `pnpm cf:deploy`. Variable de compilation : `NEXT_PUBLIC_SITE_URL`. Le site se republie alors à chaque modification. Pas encore essayé.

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
