# Tribunal de Commerce de Bamako

Vitrine en français réalisée avec Next.js App Router, React, TypeScript et Tailwind CSS. La page d’accueil donne accès au registre de commerce, au calendrier et aux frais des actes.

## Lancement sur un poste de travail

Utiliser Node.js 22 LTS ou une version ultérieure compatible avec Next.js, puis exécuter ces commandes dans le répertoire du projet.

```sh
npm install
npm run dev
```

Ouvrir [l’aperçu local](http://localhost:3000). Le contrôle ESLint s’exécute avec `npm run lint`. Utiliser `npm run build` puis `npm start` pour exécuter la version de production.

## Contenus

- `src/content/site.ts` contient les coordonnées, la navigation et les textes de l’accueil.
- `src/content/pages.ts` regroupe les rubriques de présentation, les compétences, les procédures et les justificatifs RCCM.
- `src/content/tarifs.ts` contient les montants, regroupés en familles dans `tarifGroups` pour l’accueil. La page RCCM et le bloc RCCM de l’accueil partagent les tarifs d’immatriculation `rccmRates`.
- Dans `src/content/audiences.ts`, ajouter les audiences confirmées au tableau `audiences`, avec la date au format AAAA-MM-JJ et l’heure au format HH:MM. Les six exemples de démonstration s’affichent uniquement lorsque le visiteur active cette option. Tant que ce tableau est vide, la page Audiences affiche une note invitant à se renseigner auprès du greffe ; elle disparaît dès qu’une audience y est ajoutée.
- Dans `src/content/site.ts`, `portalOpen` vaut `false` tant que l’Espace usagers n’est pas ouvert : le bouton mène alors à la page d’attente `/espace-usagers`. Le passer à `true` rétablit le lien vers l’adresse `portal`.
- Les photos et le logo proviennent du site initial. Les pictogrammes de navigation sont fournis par Lucide.

Pour raccorder WordPress, les fonctions de lecture de `src/lib/content.ts` peuvent appeler l’API REST `/wp-json/wp/v2/` côté serveur. Convertir la réponse aux types du projet, ajouter une durée de revalidation et attendre les données dans les pages serveur. Les composants de présentation peuvent conserver leurs propriétés actuelles. Pour un export statique, reconstruire le site après chaque modification du contenu.

## Effets et mise en page

- `src/app/effects.css` regroupe les effets à l’appui et au survol, l’apparition des sections au défilement, l’animation des accordéons et le sommaire de la page Présentation. `ScrollEffects.tsx` déclenche les apparitions et `Toc.tsx` suit la rubrique en cours de lecture.
- Les déplacements sont désactivés pour les visiteurs qui demandent à réduire les animations.
- Les blocs à bandeau bleu marine (frais, tarifs RCCM, audiences par jour, coordonnées) partagent le même aspect. Vérifier toute nouvelle mise en page à 375, 700 et 1440 px de large.
- Le favicon et les icônes sont les fichiers `favicon.ico`, `icon.png` et `apple-icon.png` de `src/app/`.

## Formulaire et déploiement

Le site est déployé sur Vercel à l’adresse https://tribunal-bamako.vercel.app, depuis la branche `main` : chaque poussée déclenche un nouveau déploiement. `NEXT_PUBLIC_SITE_URL` y est renseignée ; les variables SMTP de `.env.example` restent à saisir pour que le formulaire envoie les messages. Pour un autre projet Vercel, importer ce répertoire comme projet Next.js, conserver la commande de build et renseigner les variables de `.env.example`. Pour un serveur Node classique, utiliser `npm run build` et `npm start` derrière le proxy HTTPS du domaine. Indiquer le domaine canonique dans `NEXT_PUBLIC_SITE_URL` avant la compilation.

Le formulaire valide les champs avec Zod. Le serveur envoie les messages par SMTP avec Nodemailer et utilise l’adresse du visiteur pour la réponse. Copier `.env.example` dans `.env.local` pour configurer le serveur SMTP, le port, les identifiants et le destinataire. En développement, si les identifiants manquent, le serveur consigne les messages de test dans le terminal. En production, une configuration incomplète produit une erreur explicite.

La limitation est fixée à cinq soumissions par période de quinze minutes et par IP sur chaque instance Node. Configurer le proxy de confiance pour réécrire l’en-tête X-Forwarded-For. Pour partager la limite entre plusieurs instances, utiliser un stockage commun.

### Hébergement statique Apache ou Sites

`npm run build:static` compile une copie isolée avec `output: "export"` et produit le dossier `out/`. Publier son contenu à la racine du domaine. Apache doit servir `index.html` comme document d’index. Les pages disposent d’une URL de répertoire. Utiliser `ErrorDocument 404 /404.html` pour la page d’erreur.

En export statique, le formulaire prépare un courriel dans la messagerie du visiteur, qui en contrôle l’envoi. Pour activer la transmission directe, configurer `NEXT_PUBLIC_CONTACT_ENDPOINT` à la compilation avec un service HTTPS compatible, hébergé sur Node ou chez un prestataire. Ce service doit accepter le JSON du formulaire et autoriser l’origine du site si elle est différente.

## Choix de conception

Le site commencé à Bamako fournit les coordonnées, les images, le mot du président, les pièces et les tarifs. Ces informations sont reprises pour une proposition de refonte. Le greffe pourra confirmer les montants, les horaires de dépôt et les coordonnées avant diffusion officielle. La carte est centrée sur la ville de Bamako, sans attribuer une position précise au bâtiment. [Site initial](https://tcom.mylogineo.com/)

Les accès directs sur l’accueil s’inspirent du ministère malien de la Justice. La rubrique Audiences reprend l’idée d’une destination facilement identifiable, comme au tribunal de commerce de Cotonou. Le classement des informations par démarche s’inspire de Service Public. Les textes de procédure de Bamako proviennent des contenus locaux. [Ministère de la Justice du Mali](https://justice.gouv.ml/) · [Tribunal de commerce de Cotonou](https://tcc.justice.bj/publications/role-audience) · [Service Public](https://www.service-public.gouv.fr/)
