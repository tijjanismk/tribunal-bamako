import { collection, config, fields, singleton } from "@keystatic/core";

const tarif = fields.object({
  act: fields.text({ label: "Acte", validation: { isRequired: true } }),
  amount: fields.text({
    label: "Montant",
    description: "Avec l’unité, par exemple : 2 000 FCFA",
    validation: { isRequired: true },
  }),
  note: fields.text({
    label: "Précision",
    description: "Facultatif, par exemple : + 250 FCFA par rôle supplémentaire",
  }),
});
const tarifs = (label: string, description?: string) =>
  fields.array(tarif, {
    label,
    description,
    itemLabel: (props) =>
      `${props.fields.act.value} · ${props.fields.amount.value}`,
  });

// Espace administrateurs (option A, ADR 0002).
// Mode local : l'admin écrit directement dans les fichiers du dépôt. Il n'a
// pas de comptes et n'est servi qu'avec `npm run dev` (src/lib/keystatic.ts).
//
// Passage en mode Cloud (comptes individuels, jusqu'à 3 personnes gratuites),
// une fois l'équipe Keystatic Cloud créée et l'application GitHub installée
// sur le dépôt par le porteur : remplacer `storage` par les deux lignes
// ci-dessous, avec l'identifiant affiché par keystatic.cloud.
//   storage: { kind: "cloud" },
//   cloud: { project: "<equipe>/<projet>" },
export default config({
  storage: { kind: "local" },
  locale: "fr-FR",
  ui: {
    brand: { name: "Tribunal de commerce de Bamako" },
    navigation: {
      Publications: ["actualites"],
      "Informations du tribunal": [
        "audiences",
        "tarifs",
        "textes",
        "coordonnees",
      ],
    },
  },
  singletons: {
    audiences: singleton({
      label: "Calendrier des audiences",
      path: "src/content/donnees/audiences",
      format: { data: "json" },
      schema: {
        audiences: fields.array(
          fields.object({
            date: fields.date({
              label: "Date",
              validation: { isRequired: true },
            }),
            heure: fields.text({
              label: "Heure",
              description: "Au format 09:30",
              validation: {
                isRequired: true,
                pattern: {
                  regex: /^([01]\d|2[0-3]):[0-5]\d$/,
                  message: "Écrivez l’heure au format 09:30.",
                },
              },
            }),
            chambre: fields.text({
              label: "Chambre",
              validation: { isRequired: true },
            }),
            salle: fields.text({
              label: "Salle",
              validation: { isRequired: true },
            }),
            nature: fields.text({
              label: "Nature de l’affaire",
              validation: { isRequired: true },
            }),
            observations: fields.text({
              label: "Observations",
              multiline: true,
            }),
          }),
          {
            label: "Audiences publiées",
            description:
              "Tant que la liste est vide, la page Audiences affiche une note d’attente.",
            itemLabel: (props) =>
              `${props.fields.date.value ?? "Sans date"} · ${props.fields.heure.value} · ${props.fields.chambre.value}`,
          },
        ),
      },
    }),
    tarifs: singleton({
      label: "Tarifs et frais",
      path: "src/content/donnees/tarifs",
      format: { data: "json" },
      schema: {
        familles: fields.array(
          fields.object({
            title: fields.text({
              label: "Famille d’actes",
              validation: { isRequired: true },
            }),
            rows: tarifs("Actes"),
          }),
          {
            label: "Familles d’actes",
            description:
              "Affichées sur l’accueil dans cet ordre, deux par ligne, avant l’immatriculation au RCCM.",
            itemLabel: (props) => props.fields.title.value,
          },
        ),
        rccm: tarifs(
          "Immatriculation au RCCM",
          "Affichée sur l’accueil et sur la page RCCM.",
        ),
      },
    }),
    textes: singleton({
      label: "Textes juridiques",
      path: "src/content/donnees/textes",
      format: { data: "json" },
      schema: {
        textes: fields.array(
          fields.object({
            id: fields.text({
              label: "Identifiant",
              description: "Court, en minuscules, sans espace ni accent.",
              validation: {
                isRequired: true,
                pattern: {
                  regex: /^[a-z0-9-]+$/,
                  message: "Minuscules, chiffres et tirets seulement.",
                },
              },
            }),
            type: fields.select({
              label: "Type de texte",
              options: [
                { label: "Loi", value: "Loi" },
                { label: "Ordonnance", value: "Ordonnance" },
                { label: "Décret", value: "Décret" },
                { label: "Acte OHADA", value: "Acte OHADA" },
                { label: "Code", value: "Code" },
              ],
              defaultValue: "Loi",
            }),
            title: fields.text({
              label: "Titre",
              validation: { isRequired: true },
            }),
            date: fields.text({
              label: "Date",
              description: "En toutes lettres, par exemple : 13 décembre 2024",
              validation: { isRequired: true },
            }),
            theme: fields.select({
              label: "Origine",
              options: [
                { label: "Mali", value: "Mali" },
                { label: "OHADA", value: "OHADA" },
              ],
              defaultValue: "Mali",
            }),
            summary: fields.text({
              label: "Résumé",
              multiline: true,
              validation: { isRequired: true },
            }),
            pdf: fields.conditional(
              fields.select({
                label: "PDF",
                options: [
                  { label: "Déposé sur le site", value: "fichier" },
                  { label: "Lien vers un autre site", value: "lien" },
                ],
                defaultValue: "fichier",
              }),
              {
                fichier: fields.file({
                  label: "Fichier PDF",
                  directory: "public/textes-juridiques",
                  publicPath: "/textes-juridiques/",
                  validation: { isRequired: true },
                }),
                lien: fields.url({
                  label: "Adresse du PDF",
                  validation: { isRequired: true },
                }),
              },
            ),
            page: fields.integer({
              label: "Page à ouvrir dans le PDF",
              description: "Facultatif.",
              validation: { min: 1 },
            }),
            source: fields.url({
              label: "Source officielle",
              validation: { isRequired: true },
            }),
            note: fields.text({
              label: "Note de lecture",
              description: "Facultatif, affichée sous le résumé.",
              multiline: true,
            }),
          }),
          {
            label: "Textes",
            description: "Affichés dans cet ordre sur la page Textes juridiques.",
            slugField: "id",
            itemLabel: (props) => props.fields.title.value,
          },
        ),
      },
    }),
    coordonnees: singleton({
      label: "Coordonnées",
      path: "src/content/donnees/coordonnees",
      format: { data: "json" },
      schema: {
        address: fields.text({
          label: "Adresse",
          validation: { isRequired: true },
        }),
        phone: fields.text({
          label: "Téléphone du standard",
          description: "Tel qu’il s’affiche, par exemple : +223 87 64 10 00",
          validation: {
            isRequired: true,
            pattern: {
              regex: /^\+?[\d ]{8,}$/,
              message: "Chiffres et espaces seulement, avec + en tête.",
            },
          },
        }),
        hours: fields.text({
          label: "Horaires de dépôt",
          description: "Par exemple : 7 h 30 – 16 h 00",
          validation: { isRequired: true },
        }),
      },
    }),
  },
  collections: {
    actualites: collection({
      label: "Actualités",
      path: "src/content/actualites/*",
      format: { data: "json" },
      entryLayout: "form",
      slugField: "title",
      columns: ["title", "date"],
      schema: {
        title: fields.slug({
          name: { label: "Titre", validation: { isRequired: true } },
          slug: {
            label: "Identifiant dans l’adresse",
            description:
              "Sert dans le lien de la publication. Ne le changez plus une fois publié.",
          },
        }),
        category: fields.conditional(
          fields.select({
            label: "Catégorie",
            options: [
              { label: "Article", value: "Article" },
              { label: "Communiqué", value: "Communiqué" },
              { label: "Événement", value: "Événement" },
            ],
            defaultValue: "Article",
          }),
          {
            Article: fields.empty(),
            Communiqué: fields.empty(),
            Événement: fields.object({
              start: fields.date({
                label: "Début de l’événement",
                validation: { isRequired: true },
              }),
              end: fields.date({
                label: "Fin de l’événement",
                description: "Laisser vide pour un événement d’un seul jour.",
              }),
              location: fields.text({
                label: "Lieu",
                validation: { isRequired: true },
              }),
            }),
          },
        ),
        published: fields.checkbox({
          label: "Publié sur le site",
          description: "Décoché : brouillon, invisible pour le public.",
          defaultValue: false,
        }),
        date: fields.date({
          label: "Date de publication",
          defaultValue: { kind: "today" },
          validation: { isRequired: true },
        }),
        summary: fields.text({
          label: "Résumé",
          description: "Une ou deux phrases, affichées dans les listes.",
          multiline: true,
          validation: { isRequired: true },
        }),
        body: fields.text({
          label: "Contenu",
          description: "Laisser une ligne vide entre deux paragraphes.",
          multiline: true,
          validation: { isRequired: true },
        }),
        image: fields.image({
          label: "Image",
          description: "JPG, PNG ou WebP.",
          directory: "public/images/actualites",
          publicPath: "/images/actualites/",
        }),
        alt: fields.text({
          label: "Description de l’image",
          description:
            "Obligatoire si vous ajoutez une image : elle est lue aux personnes aveugles.",
        }),
        source: fields.url({
          label: "Source",
          description: "Adresse web commençant par https://",
        }),
      },
    }),
  },
});
