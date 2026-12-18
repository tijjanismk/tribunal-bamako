import coordonnees from "./donnees/coordonnees.json";

// Adresse, téléphone et horaires : gérés dans /keystatic (Coordonnées).
export const site = {
  name: "Tribunal de Commerce de Bamako",
  brand: "Tribunal de Commerce",
  city: "Bamako, Mali",
  republic: "République du Mali",
  phone: coordonnees.phone,
  tel: "tel:" + coordonnees.phone.replace(/[^\d+]/g, ""),
  email: "contact@tcombamako.org",
  address: coordonnees.address,
  hours: coordonnees.hours,
  portal: "https://requetes.tcombamako.org",
  // Passer à true à l’ouverture du portail : le bouton « Espace usagers »
  // renverra alors vers l’adresse ci-dessus au lieu de la page d’attente.
  portalOpen: false,
  portalSoon: "/espace-usagers",
  api: "https://apimali.gov.ml/",
  credit: "Site réalisé avec Logineo",
  creditUrl: "https://logineo.com",
  logoAlt: "Logo du Tribunal de Commerce de Bamako",
  presidentAlt: "Youssouf FOFANA, Président du tribunal",
  photoAlt: "Vue de Bamako",
  defaultUrl: "https://tcom.mylogineo.com",
};
export const nav = [
  { href: "/", label: "Accueil" },
  { href: "/actualites", label: "Actualités" },
  { href: "/presentation", label: "Présentation" },
  { href: "/services", label: "Services" },
  { href: "/rccm", label: "RCCM" },
  { href: "/audiences", label: "Audiences" },
  { href: "/textes-juridiques", label: "Textes juridiques" },
  { href: "/contact", label: "Contact" },
] as const;
export const labels = {
  skip: "Aller au contenu",
  nav: "Navigation principale",
  menu: "Menu",
  calendar: "Calendrier",
  location: "Localisation",
  requests: "Nous adresser vos requêtes",
  space: "Espace usagers",
  contact: "Nous contacter",
  spaceText:
    "Formulez une requête ou suivez vos dossiers en cours depuis votre espace en ligne.",
  portal: "Accéder à mon espace",
  soon: "Bientôt disponible",
  soonTitle: "L’espace usagers ouvrira prochainement",
  soonText:
    "Ce service en ligne est en cours de préparation. D’ici là, adressez vos demandes au tribunal par le formulaire de contact ou au standard.",
  home: "Accueil",
  contents: "Sur cette page",
  notFound: "Page introuvable",
  missing: "Cette page a peut-être été déplacée.",
  back: "Revenir à l’accueil",
  phone: "Standard",
  email: "Courriel",
  address: "Adresse",
  hours: "Horaires de dépôt",
  map: "Carte de Bamako",
  mapUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=-8.059%2C12.595%2C-7.947%2C12.677&layer=mapnik",
  tariff: "Tarif",
  act: "Acte délivré",
  tariffTitle: "Frais des actes délivrés par le Tribunal",
  tariffIntro: "Consultez les montants des actes et certificats délivrés par le greffe, en francs CFA.",
  contactForm: "Écrire au tribunal",
  coordinates: "Coordonnées",
  required: "* Champs obligatoires",
  openMap: "Agrandir la carte",
  mapLink: "https://www.openstreetmap.org/#map=13/12.6360/-8.0030",
};
export const home = {
  title: ["Tribunal de Commerce", "de Bamako"],
  intro:
    "Retrouvez les services du tribunal, préparez vos démarches et consultez le calendrier des audiences.",
  services: "Découvrir les services",
  about: "Présentation du tribunal",
  caption: "Bamako, sur les rives du Niger",
  access: "Accès rapides",
  accessList: [
    {
      title: "Registre de commerce",
      text: "Pièces à fournir et tarifs pour votre immatriculation au RCCM.",
      href: "/rccm",
      link: "Consulter le RCCM",
    },
    {
      title: "Calendrier des audiences",
      text: "Retrouvez les audiences à venir et les informations par chambre.",
      href: "/audiences",
      link: "Consulter le calendrier",
    },
    {
      title: "Frais des actes",
      text: "Consultez les tarifs des actes et certificats délivrés par le greffe.",
      href: "/#tarifs",
      link: "Voir les tarifs",
    },
  ],
  president: "Le mot du président",
  presidentName: "Youssouf FOFANA",
  role: "Président du tribunal",
  more: "Lire la suite",
  speech: [
    "L’un des objectifs assignés au tribunal de commerce est d’offrir aux organismes publics, parapublics, privés et aux usagers une large possibilité d’informations commerciales pour faciliter les échanges et surtout attirer les investisseurs.",
    "Pour atteindre cet objectif, il est nécessaire de satisfaire aux exigences de célérité et de transparence indispensables au développement économique par la mise en place d’un outil électronique approprié.",
  ],
};
