# En cours — 2026-12-18
Tâche : A-1 — Espace administrateurs Keystatic        Branche : main (dernier commit : voir git log ; af7c7e5 poussé, démo Vercel à jour)
Fait : Keystatic fusionné (ADR 0002) : `/keystatic` en mode local, servi seulement par `npm run dev` ; actualités, audiences, tarifs, textes et coordonnées en JSON (`src/content/actualites`, `src/content/donnees`) ; `/actualites/gestion` supprimée. Menus déroulants et chiffres du tribunal commités (cc3c327).
Reste : tâches A-2 à A-6 de `docs/plan/taches.md` (Keystatic Cloud, admin sans serveur, mise en ligne chez l'hébergeur, chiffres dans l'admin, formulaire de contact en PHP).
Bloqué : pas d'hébergeur choisi (probablement PHP, sans Node.js) et pas d'équipe Keystatic Cloud — ni mise en ligne ni comptes possibles. Pas essayé : export statique de `/keystatic` en mode Cloud (le code de Keystatic semble n'utiliser l'API serveur qu'en modes local et GitHub).
À ne pas refaire :
- `npm ci` dans ce dossier pendant qu'un `next dev` tourne (port 3048) : EPERM et `node_modules` à moitié effacé → `npm install`.
- Laisser `out/` (suivi par git) réécrit par `npm run build:static` dans un commit : `git restore out && git clean -fdq out`.
- `tsc` juste après la suppression d'une page sans effacer `.next/dev` : erreurs fantômes.
Non fusionné : `admin-supabase` (b2eb19b) — prototype B, back-office Supabase, archivé, jamais poussé ni essayé sur un vrai projet.
Décisions de la session :
- Option B (Supabase) choisie, puis remplacée par A : hébergement payant seul, administration gratuite, Vercel réservé aux démos — décision du porteur, 2026-12-18.
- Travail en cours (menus, chiffres) commité à part avant la fusion, puis `main` poussé — décision du porteur, 2026-12-18.
- Conflit `Header.tsx` : masquage sous `/keystatic` placé après tous les hooks (règle des hooks React) — choix de l'assistant, 2026-12-18.
- `out/` exclu des commits de fonctionnalité : c'est un artefact de déploiement — choix de l'assistant, 2026-12-18.
Hypothèses de l'assistant, à valider : nouvelles adresses des PDF (`/textes-juridiques/textes/<id>/pdf/value.pdf`, anciens liens cassés) ; règles de saisie Keystatic (résumé et contenu exigés dès le brouillon, description d'image facultative).
Décisions à prendre : l'hébergeur (vérifier s'il accepte Node.js) ; créer l'équipe Keystatic Cloud et inviter les 2-3 administrateurs.
