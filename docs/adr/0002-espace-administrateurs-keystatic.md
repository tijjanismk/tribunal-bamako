# ADR 0002 — Espace administrateurs : Keystatic, CMS « git »

Statut : proposé le 2026-12-18 ; accepté le 2026-12-18 par le porteur
(« on fusionne option A »). Remplace l'ADR 0001 (back-office Supabase).

Un ADR s'écrit avant la mise en œuvre, est numéroté dans l'ordre, et ne
se réécrit jamais : pour changer d'avis, on écrit un nouvel ADR qui
remplace celui-ci et on le dit dans les deux statuts.

## Contexte

Le site n'a pas de vrai espace administrateurs. La seule page de gestion,
`/actualites/gestion`, est ouverte à tous par le lien public « Gérer les
publications » et enregistre dans le navigateur (`localStorage`) : les
visiteurs ne voient rien, et les saisies restent sur un poste.

Besoins du porteur (2026-12-18), repris de l'ADR 0001 :

- 2 à 3 personnes, chacune avec son compte, toutes avec les mêmes droits ;
- actualités, audiences, tarifs et frais, textes juridiques (PDF de
  `public/textes-juridiques/`) et coordonnées, chiffres du tribunal ;
- hébergement final pas encore décidé.

Faits du dépôt :

- Next.js 16.5.1, React 19.3.1, build webpack, déployé sur Vercel depuis
  `main` : chaque poussée part en production ;
- `npm run build:static` produit aussi un export statique pour Apache ;
- les contenus sont des fichiers de `src/content/`, dans git ;
- le dépôt `tijjanismk/tribunal-bamako` est sur un compte GitHub personnel.

Le porteur a demandé de construire l'option A en parallèle de l'option B
pour comparer les deux sur pièce.

## Options

| | A. Keystatic + Keystatic Cloud | B. Back-office sur mesure + Supabase (ADR 0001) | C. Keystatic en mode GitHub |
|---|---|---|---|
| Principe | Interface `/keystatic` générée depuis `keystatic.config.ts`. Les contenus restent des fichiers JSON du dépôt ; chaque enregistrement est un commit, puis Vercel reconstruit le site. | Pages `/admin` écrites dans le projet ; comptes, base et fichiers chez Supabase. | Comme A, mais chaque personne se connecte avec son propre compte GitHub. |
| Apprentissage (greffe) | Faible. Interface en français, avec des restes en anglais. Pas de compte GitHub. | Le plus faible : courriel et mot de passe, écrans faits pour le tribunal. | Moyen : un compte GitHub par personne. |
| Exploitation | Gratuit jusqu'à 3 utilisateurs par équipe. Une publication visible après la reconstruction Vercel (quelques minutes). | Formule gratuite : pause après une semaine sans activité, pas de sauvegarde. Publication immédiate. | Gratuit. Une application GitHub à créer et ses secrets à garder sur Vercel. |
| Maturité, support | `@keystatic/core` encore en 0.x, une seule équipe (Thinkmill). | Supabase répandu ; le code d'administration est le nôtre, sans support. | Comme A. |
| Facilité pour un agent de code | Bonne : un schéma, peu de code. | Moyenne : beaucoup de code et de sécurité à écrire. | Bonne. |
| Plus gros risque | Chaque enregistrement part en production sans relecture ; dépendance à keystatic.cloud pour les comptes. | Une faille dans notre code, ou des règles d'accès trop larges. | Des personnes qui ont un accès en écriture à tout le dépôt. |

Écartées, comme dans l'ADR 0001 : garder la page actuelle ; WordPress
headless (deux systèmes à tenir) ; Decap ou Sveltia CMS (relais OAuth et
un compte GitHub par administrateur).

## Décision

Les contenus restent des fichiers JSON dans `src/content/`, gérés par
Keystatic à l'adresse `/keystatic` : en mode `local` pour le prototype
(servi seulement par `npm run dev`), puis en mode Cloud quand le porteur
aura créé l'équipe Keystatic Cloud et installé l'application GitHub.

Ce que couvre le prototype :

- **Actualités** : une collection, un fichier JSON par publication dans
  `src/content/actualites/`, l'identifiant servant de nom de fichier
  (les liens `?article=` existants restent valables) ; images dans
  `public/images/actualites/<identifiant>/` ;
- **Calendrier des audiences, Tarifs et frais, Textes juridiques,
  Coordonnées** (adresse, téléphone, horaires) : un fichier JSON chacun
  dans `src/content/donnees/`, importé par les modules `.ts` existants ;
- **hors prototype** : les chiffres du tribunal (`statistics.ts`
  n'existe pas sur `main`) ; `contact.ts`, qui ne contient que les
  libellés du formulaire de contact ; le courriel du tribunal, qui sert
  aussi de destinataire du formulaire quand `CONTACT_TO` est vide.

| Brique | Version retenue | Support | Relais prévu |
|---|---|---|---|
| `@keystatic/core` | 0.6.10 (17/11/2026), figée | Pas de calendrier publié (0.x) | 0.6.9 (26/08/2026) en repli si 0.6.10 pose problème ; versions suivantes après un mois de recul |
| `@keystatic/next` | 5.0.5 (18/08/2026), figée | Pas de calendrier publié | Idem |
| `@keystar/ui` (dépendance de `@keystatic/core`, `~0.10.1`) | 0.10.2 (01/12/2026), figée par `package-lock.json` | Pas de calendrier publié | Suit `@keystatic/core` |
| `react-aria` / `react-stately` (exigées à l'identique par `@keystatic/core`) | 3.50.0 / 3.48.0 | Adobe, pas de calendrier | Suivent `@keystatic/core` |
| Next.js (existant) | 16.5.1 | Support actif fini le 2026-10-22, correctifs de sécurité jusqu'au 2027-10-22 (endoflife.date) | Passer à Next 17 avant le 2027-10-22, hors de cet ADR |

Vérifié le 2026-12-18 :

- versions et dates sur registry.npmjs.org ; fin de support de Next sur
  endoflife.date ;
- `@keystatic/next` 5.0.5 accepte `next >= 14` : essayé avec 16.5.1 ici,
  `npm run lint`, `npm run build` et `npm run build:static` passent ;
  en mode local, l'admin crée, modifie et supprime une actualité, et
  modifie les quatre autres contenus ; les pages publiques et le pied de
  page affichent le résultat ; un brouillon n'apparaît dans aucune page
  construite ;
- sous `next start`, `/keystatic` et `/api/keystatic/*` (lecture et
  écriture) répondent 404 ;
- l'admin s'ouvre sur `http://localhost:<port>/keystatic` ; sur
  `127.0.0.1`, Next 16 bloque ses ressources de développement et la page
  reste blanche ;
- Keystatic Cloud gratuit jusqu'à 3 utilisateurs par équipe, membres
  sans compte GitHub (keystatic.com/docs/cloud, vérifié par la session
  parente) ;
- langue `fr-FR` : l'essentiel est en français, mais des boutons et
  fenêtres restent en anglais (« Save » des singletons, « Add item »,
  « Edit item », « Done », « Regenerate », « Choose file », « Delete
  entry… Yes, delete »), ainsi que les messages de validation par défaut
  (« … is required ») ; « branch » est traduit par « filiale » ;
- au premier enregistrement des textes juridiques, Keystatic a déplacé
  les 6 PDF de `/textes-juridiques/<nom>.pdf` vers
  `/textes-juridiques/textes/<identifiant>/pdf/value.pdf` (contenu
  identique). Le prototype garde ce rangement, et le bouton Télécharger
  nomme le fichier `<identifiant>.pdf` ;
- dans le code installé : en mode `local`, l'API `/api/keystatic` n'a
  ni authentification ni restriction au développement.

Non vérifié :

- le mode Cloud, qui demande l'équipe et l'application GitHub du
  porteur ;
- l'auteur des commits en mode Cloud : probablement l'application, pas
  la personne ; le message est « Update <chemin> » ;
- l'envoi d'une nouvelle image ou d'un nouveau PDF depuis l'admin : le
  bouton ouvre le sélecteur de fichiers du système, que l'essai
  automatisé ne pilote pas. La relecture d'une image et des PDF
  existants a été vérifiée ;
- la lecture à la demande sur Vercel : les fichiers de contenu ne sont
  pas dans la trace des fonctions serveur. Seule `/keystatic` est rendue
  à la demande ; le lecteur y renvoie une liste vide, sous un pied de
  page masqué.

## Justification

1. Les deux besoins du porteur, des comptes individuels et des droits
   égaux, sont couverts par Keystatic Cloud, gratuit à 3 personnes.
2. Les contenus restent des fichiers du dépôt : chaque version est dans
   git, une erreur se défait par un retour en arrière, et aucune base
   n'est à sauvegarder ni à réveiller.
3. Très peu de code à nous : un schéma, trois fichiers de route, et la
   lecture côté serveur. Peu de surface de sécurité à maintenir.
4. Le site reste statique : l'export Apache continue de marcher, sans
   service à appeler au chargement des pages.
5. Contre B, le coût : une publication attend la reconstruction Vercel,
   et les écrans sont ceux de Keystatic, pas faits sur mesure.

## Conséquences

Positives :

- la page ouverte `/actualites/gestion`, son lien public et l'écriture
  dans le navigateur disparaissent ;
- les actualités sont lues côté serveur depuis `src/content/actualites/`
  et figurent dans les pages construites ;
- historique complet dans git, sans base ni sauvegarde à part ;
- aucune donnée personnelle chez nous : les comptes sont chez
  keystatic.cloud.

Négatives :

- en mode `local`, il n'y a pas de comptes : l'admin n'est utilisable
  que par un développeur, sur son poste. Le site le coupe hors de
  `next dev` (`src/lib/keystatic.ts`) ;
- chaque enregistrement en mode Cloud est un commit sur `main`, donc une
  mise en production sans relecture, et un historique git chargé ;
- le journal dira « Update src/content/… », probablement sans le nom de
  la personne ;
- une publication n'apparaît qu'après la reconstruction Vercel. Sur
  l'export Apache, il faut en plus relancer `npm run build:static` et
  envoyer les fichiers, à la main ou par une CI à écrire ;
- Keystatic ne valide qu'un champ à la fois. Les règles croisées de
  l'ancienne page sont perdues ou changées : résumé et contenu sont
  obligatoires dès le brouillon ; début et lieu d'un événement aussi ;
  la description d'image n'est plus exigée quand il y a une image ; une
  fin antérieure au début est ignorée à l'affichage ;
- l'admin partage le layout du site : l'en-tête et le pied de page s'y
  masquent selon l'adresse, et la feuille de style du site s'y applique ;
- les anciennes adresses des 6 PDF ne répondent plus : un lien extérieur
  vers l'une d'elles mène à une erreur 404 ;
- l'adresse modifiée dans l'admin n'atteint pas les données structurées
  de `src/app/layout.tsx` (« SE-103 33 » y est écrit en dur) ;
- `@keystatic/core` impose des versions exactes de `react-aria` et
  `react-stately`, et reste en 0.x : une mise à jour de React ou de Next
  peut attendre Keystatic ;
- le dépôt et l'équipe Keystatic Cloud sont sur des comptes personnels :
  à transférer à un compte du tribunal si la personne part.

## Contre-argument conservé

Le back-office Supabase (ADR 0001) publie immédiatement, connecte chaque
personne par courriel et mot de passe, et inscrit son nom dans un
journal. Pour un greffe, voir sa publication en ligne tout de suite et
savoir qui a modifié quoi peut compter plus que l'historique git.
Il n'a pas gagné ici parce qu'il demande beaucoup plus de code à nous,
une base sans sauvegarde en formule gratuite, et un hébergement Node
pour l'administration.

## Conditions de reconsidération

- Les administrateurs ne supportent pas le délai de reconstruction, ou
  il faut savoir nommément qui a modifié quoi : revenir à B.
- Plus de 3 administrateurs : Keystatic Cloud devient payant.
- Un circuit rédaction puis validation est demandé : branches et
  relectures Keystatic, ou B avec des rôles.
- `@keystatic/core` n'a plus de version depuis un an, ou bloque une
  mise à jour de Next ou de React nécessaire à la sécurité.
- L'hébergement retenu est Apache seul, sans CI de déploiement : chaque
  publication demande une intervention, à chiffrer avant de choisir.
