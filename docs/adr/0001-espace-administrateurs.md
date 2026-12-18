# ADR 0001 — Espace administrateurs : back-office sur mesure avec Supabase

Statut : accepté le 2026-12-18 par le porteur. L'assistant recommandait
l'option A (Keystatic) ; le porteur a choisi B. Remplacé par l'ADR 0002 le
2026-12-18 : le site sera chez un hébergeur payant, probablement de type
WordPress (PHP), et l'administration ne doit rien coûter. Le prototype B
reste sur la branche `admin-supabase`, non fusionnée.

Un ADR s'écrit avant la mise en œuvre, est numéroté dans l'ordre, et ne
se réécrit jamais : pour changer d'avis, on écrit un nouvel ADR qui
remplace celui-ci et on le dit dans les deux statuts.

## Contexte

Le site n'a pas de vrai espace administrateurs. La seule page de gestion,
`/actualites/gestion` (`NewsManager.tsx`), ne gère que les actualités.
Elle est ouverte à tous, sans mot de passe, par le lien public « Gérer les
publications » (`News.tsx:192`). Elle enregistre dans le navigateur
(`localStorage`, images en data URL jusqu'à 1 Mo) : les visiteurs ne
voient rien et les saisies restent sur un seul poste. Les autres contenus
sont des fichiers TypeScript de `src/content/`, modifiés par un
développeur puis redéployés.

Réponses du porteur (2026-12-18) :

- **Qui** : 2 à 3 personnes, chacune avec son compte, toutes avec les
  mêmes droits.
- **Quoi** : actualités, audiences, tarifs et frais, textes juridiques et
  coordonnées, chiffres du tribunal.
- **Hébergement final** : pas encore décidé.
- **Formule Supabase** : gratuite seulement. Le porteur accepte la mise en
  pause et l'absence de sauvegarde.
- **Propriétaire du projet Supabase** : le compte personnel du porteur.
- **Rangement des données** : accepté (voir la décision).

Contenus concernés :

- **Dans le périmètre** : `news.ts`, `audiences.ts`, `tarifs.ts`,
  `statistics.ts`, `textes.ts` (avec les PDF de
  `public/textes-juridiques/`), `contact.ts` et les coordonnées de
  `site.ts` (adresse, téléphone, horaires).
- **Hors périmètre**, sauf demande : `pages.ts` (présentation,
  compétences, procédures, pièces du RCCM), la navigation, les libellés et
  les textes de l'accueil de `site.ts`.

Faits du dépôt :

- Le site est sur Vercel, et chaque poussée sur `main` part en production.
- `npm run build:static` (`scripts/export.mjs`) produit un export
  statique, sans serveur. Il retire déjà `src/app/api`.
- Next.js 16.5.1 et React 19.3.1 sont installés, et le build utilise
  webpack.
- Pas de Docker sur le poste : aucune base Supabase ne peut tourner en
  local.

## Options

| | A. Keystatic, CMS « git » | B. Back-office sur mesure + Supabase | C. WordPress headless |
|---|---|---|---|
| Principe | Interface `/keystatic` générée à partir d'un schéma. Chaque enregistrement est un commit, puis Vercel redéploie. | Pages d'administration écrites dans le site. Connexion, base Postgres et stockage des fichiers chez Supabase. | Back-office WordPress. Le site lit `/wp-json/wp/v2/`. |
| Apprentissage (greffe) | Faible. Interface en français approximatif. Pas de compte GitHub avec Keystatic Cloud. | Le plus faible : courriel et mot de passe, écrans en français faits pour le tribunal. | Moyen : les contenus structurés demandent des extensions. |
| Exploitation | Gratuit jusqu'à 3 utilisateurs. Publication après redéploiement. | Formule gratuite : pause après une semaine sans activité, 500 Mo de base, 1 Go de fichiers, pas de sauvegarde. Pro à 25 $/mois. Publication immédiate. | Hébergement PHP et MySQL à payer et à tenir à jour. |
| Maturité, support | `@keystatic/core` 0.6.10, encore en 0.x. | Supabase est répandu. Le code d'administration est le nôtre, sans support. | Très mûr, mais deux systèmes à faire vivre. |
| Facilité pour un agent de code | Bonne. | Moyenne : beaucoup de code et de la sécurité à écrire. | Faible. |
| Plus gros risque | Chaque enregistrement part en production sans relecture. | Une faille dans notre propre code, ou des règles d'accès trop larges. | Un WordPress que personne ne suit. |

Écartées : garder la page actuelle (contenus non partagés) ; Decap CMS ou
Sveltia CMS (relais OAuth séparé et un compte GitHub par administrateur).

## Décision

L'espace administrateurs est une partie `/admin` du site, écrite dans le
projet, qui garde ses données, ses comptes et ses fichiers dans un projet
Supabase.

Rangement des données, accepté par le porteur :

- `administrateurs` : les 2 ou 3 courriels autorisés. Les inscriptions
  libres sont fermées, et seules ces personnes peuvent écrire.
- `publications` : une ligne par actualité, en brouillon ou publiée. Les
  visiteurs ne lisent que les publiées.
- `contenus` : une fiche par bloc (audiences, tarifs, chiffres, textes,
  coordonnées).
- `journal` : qui a modifié quoi, et quand. Rempli par la base elle-même.
- Un espace de fichiers `medias` pour les images et les PDF, lisible par
  tous, modifiable par les administrateurs seulement.

| Brique | Version retenue | Support | Relais prévu |
|---|---|---|---|
| `@supabase/supabase-js` | 2.119.2 (19/11/2026), figée | Pas de calendrier publié | Les versions 2.x suivantes, après un mois de recul |
| `@supabase/ssr` | 0.12.7 (08/09/2026), figée | Pas de calendrier publié (0.x) | Idem |
| Next.js (existant) | 16.5.1 | Support actif fini le 2026-10-22, correctifs de sécurité jusqu'au 2027-10-22 (endoflife.date) | Passer à Next 17 avant le 2027-10-22, hors de cet ADR |

Vérifié le 2026-12-18 :

- versions sur registry.npmjs.org ; `@supabase/ssr` 0.12.7 demande
  `@supabase/supabase-js ^2.114.0` ;
- formule gratuite (pause après une semaine sans activité, 2 projets
  actifs, 500 Mo de base, 1 Go de fichiers, sans sauvegarde) sur
  supabase.com/pricing ;
- noms des variables (`NEXT_PUBLIC_SUPABASE_URL`,
  `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`) et usage de `getClaims()` côté
  serveur sur supabase.com/docs/guides/auth/server-side.

Non vérifié :

- tout ce qui touche à la base : la connexion, l'écriture et les règles
  d'accès ne pourront être essayées que sur le projet du porteur ;
- les limites d'envoi de courriels de Supabase Auth en formule gratuite.

## Justification

1. Le choix est celui du porteur : une connexion par courriel et mot de
   passe, et une publication immédiate.
2. Chaque modification porte le nom de son auteur, inscrit par la base.
3. Le site ne lit que la clé publique ; les droits d'écriture sont
   vérifiés par la base, qui connaît la liste des administrateurs.
4. Tant que Supabase n'est pas configuré, le site lit encore les fichiers
   de `src/content/` : le développement et l'export statique continuent
   de marcher.

## Conséquences

Positives :

- publication immédiate, sans redéploiement ;
- journal des modifications avec le nom de la personne ;
- la page ouverte `/actualites/gestion`, son lien public et l'écriture
  dans le navigateur disparaissent.

Négatives :

- formule gratuite : après une semaine sans activité, le projet se met en
  pause. L'administration ne répond plus, et un nouveau déploiement échoue
  tant que le porteur ne l'a pas réactivé dans le tableau de bord
  Supabase. Les pages déjà en cache restent servies ;
- aucune sauvegarde : une erreur ou une suppression est définitive. Un
  export manuel des contenus est à prévoir ;
- le projet est sur un compte personnel : si cette personne part, le site
  perd son back-office. Il faudra le transférer à un compte du tribunal ;
- le code d'administration, ses droits et sa sécurité sont à notre charge ;
- la partie `/admin` ne fonctionne pas sur l'export statique Apache.
  `scripts/export.mjs` doit la retirer, avec `proxy.ts` ;
- `News.tsx` et `Footer.tsx` lisent aujourd'hui les actualités dans le
  navigateur (`useNews`) : ils devront les recevoir du serveur ;
- les publications saisies dans un navigateur ne migrent pas seules : un
  script d'amorçage reprend les contenus de `src/content/`, le reste est à
  ressaisir ;
- comptes des administrateurs (nom et courriel) : données personnelles
  stockées chez Supabase.

## Contre-argument conservé

L'option A (Keystatic), recommandée par l'assistant, demandait beaucoup
moins de code, ne liait les contenus à aucun service et gardait chaque
version dans git. Elle a été écartée par le porteur, qui préfère une
connexion par courriel et une publication immédiate.

## Conditions de reconsidération

- La pause de la formule gratuite gêne en pratique, ou une perte de
  données survient : passer à la formule Pro, ou ajouter une sauvegarde.
- Plus de 3 administrateurs, ou un circuit rédaction puis validation :
  ajouter des rôles à `administrateurs`.
- L'hébergement retenu est statique, sans Node : l'administration doit
  rester sur un hébergement Node, sinon revenir à A ou à Decap CMS.
- Supabase change ses conditions gratuites, ou `@supabase/ssr` casse la
  compatibilité avec Next.js.
