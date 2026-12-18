import keystaticConfig from "../../keystatic.config";

// Le mode local n'a ni comptes ni contrôle d'accès : l'admin et son API ne
// sont servis qu'avec `next dev`. En mode Cloud ou GitHub, Keystatic
// authentifie chaque personne et ils restent ouverts en production.
export function adminAvailable() {
  const kind: string = keystaticConfig.storage.kind;
  return kind !== "local" || process.env.NODE_ENV === "development";
}
