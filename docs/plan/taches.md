# Tâches — espace administrateurs et mise en ligne

| Id | Tâche | État | Critères |
|---|---|---|---|
| A-1 | Espace administrateurs Keystatic, mode local (ADR 0002) | fait, 2026-12-18 | Les cinq rubriques se modifient dans `/keystatic` et s'affichent sur le site ; lint, build et export statique verts. Non vérifié : l'envoi d'une nouvelle image ou d'un nouveau PDF depuis l'admin. |
| A-2 | Passer Keystatic en mode Cloud | à faire, attend le porteur | Le porteur crée l'équipe et le projet sur keystatic.cloud, installe l'application GitHub sur `tijjanismk/tribunal-bamako` et invite les administrateurs. Ensuite : `storage: { kind: "cloud" }` dans `keystatic.config.ts`. Une modification faite depuis un compte du greffe arrive sur `main`. |
| A-3 | Administration sans serveur | à faire | `/keystatic` en mode Cloud fonctionne depuis l'export statique (Apache), sinon il reste sur Vercel. À vérifier avant A-4. |
| A-4 | Mise en ligne automatique chez l'hébergeur | à faire, attend le choix de l'hébergeur | Une poussée sur `main` reconstruit l'export statique et le dépose chez l'hébergeur (GitHub Actions, accès FTP saisis par le porteur dans GitHub). ADR 0003 à écrire au moment du choix. |
| A-5 | Chiffres du tribunal dans l'administration | à faire | `src/content/statistics.ts` modifiable dans `/keystatic`. Les valeurs réelles, leur période et leur source viennent du tribunal. |
| A-6 | Formulaire de contact sur hébergement PHP | à faire, après A-4 | Le formulaire de l'export statique envoie le message par un script PHP de l'hébergeur (`NEXT_PUBLIC_CONTACT_ENDPOINT`). Destinataire à confirmer par le porteur. |
