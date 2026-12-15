export type Section = {
  id: string;
  title: string;
  paragraphs?: string[];
  items?: string[];
};
export type Page = { title: string; introduction: string; sections: Section[] };
export const pages = {
  presentation: {
    title: "Le Tribunal de Commerce",
    introduction:
      "Le Tribunal de Commerce de Bamako statue sur les contestations entre commerçants, les litiges relatifs aux actes de commerce et les procédures collectives.",
    sections: [
      {
        id: "composition",
        title: "Composition du tribunal",
        items: [
          "Des magistrats de carrière, dont un président et des juges au siège.",
          "Des juges consulaires élus par un collège composé de membres de la Chambre de commerce et d’industrie du Mali inscrits au registre de commerce de Bamako.",
          "Un greffier en chef responsable du greffe, des greffiers en chef et des greffiers.",
          "Des secrétaires de greffe et de parquet ainsi que du personnel d’appui.",
        ],
      },
      {
        id: "president",
        title: "Le président du tribunal",
        paragraphs: [
          "Chef de la juridiction, le président organise le service intérieur et représente le tribunal.",
        ],
        items: [
          "Établir le roulement des magistrats du siège, distribuer les affaires et surveiller le rôle général.",
          "Pourvoir au remplacement des juges empêchés et organiser les périodes de vacances des magistrats du siège et des greffiers.",
          "Convoquer les assemblées générales, veiller à la discipline, proposer la notation des magistrats et noter le personnel d’appui.",
          "Convoquer les magistrats aux cérémonies publiques et organiser la conférence des magistrats du siège.",
        ],
      },
      {
        id: "administration",
        title: "Les fonctions administratives",
        paragraphs: [
          "Le président signe les certificats de nationalité des sociétés commerciales. Il cote et paraphe les registres du tribunal et des sociétés. Il peut déléguer son pouvoir de signature aux juges au siège.",
          "Il peut créer des chambres au sein du tribunal pour assurer la bonne diligence des affaires. Il répartit les affaires entre les juges et affecte les greffiers et les secrétaires aux services de la juridiction.",
        ],
      },
      {
        id: "juridiction",
        title: "Les fonctions juridictionnelles",
        paragraphs: [
          "La juridiction présidentielle porte sur les procédures de référé et les ordonnances sur requête.",
        ],
      },
      {
        id: "juges",
        title: "Les juges",
        paragraphs: [
          "Les juges au siège sont nommés par décret du président de la République en réunion du Conseil supérieur de la magistrature. Ils président à tour de rôle les audiences des chambres et exercent les fonctions de juge des référés par délégation du président.",
          "Les juges consulaires sont nommés par arrêté du ministre de la Justice. Ils complètent les formations de jugement, ont voix délibérative et sont soumis à la même déontologie que les magistrats de carrière.",
        ],
      },
      {
        id: "greffe",
        title: "Le greffe",
        paragraphs: [
          "Le greffier en chef conserve les minutes et archives, gère les recettes, délivre les grosses et les expéditions et fait enregistrer les jugements auprès du service des Domaines. Il assure la gestion du RCCM.",
          "Les greffiers tiennent les registres, établissent les rôles d’audience, délivrent les copies de jugements et les permis de citer, et dressent les procès-verbaux des tentatives de conciliation.",
        ],
      },
    ],
  },
  services: {
    title: "Les services du tribunal",
    introduction:
      "Identifiez la procédure qui concerne votre démarche et le secrétariat auprès duquel déposer votre dossier.",
    sections: [
      {
        id: "competences",
        title: "Compétences du tribunal",
        items: [
          "Contestations relatives aux transactions entre commerçants.",
          "Contestations relatives aux actes de commerce.",
          "Procédures collectives.",
          "Contentieux de l’immatriculation au Registre du commerce et du crédit mobilier.",
        ],
      },
      {
        id: "procedures",
        title: "Procédures devant le tribunal",
        items: [
          "Procédures contentieuses",
          "Procédures gracieuses",
          "Procédures de référé",
          "Procédures collectives",
          "Conciliation et médiation",
        ],
      },
      {
        id: "depot",
        title: "Dépôt des dossiers",
        paragraphs: [
          "Les dossiers sont déposés au secrétariat du président ou au secrétariat du greffier en chef, de 7 h 30 à 16 h 00.",
        ],
      },
    ],
  },
  rccm: {
    title: "Registre de commerce",
    introduction:
      "Le Registre du commerce et du crédit mobilier (RCCM) recense les personnes physiques et morales ayant la qualité de commerçant. Il permet également de contrôler la régularité des sociétés inscrites. Le greffe en assure la tenue sous la surveillance du président ou d’un juge délégué.",
    sections: [
      {
        id: "missions",
        title: "Les missions du registre",
        paragraphs: [
          "Le RCCM reçoit les immatriculations des personnes physiques commerçantes, des sociétés commerciales, des autres personnes morales assujetties et des succursales de sociétés étrangères exerçant sur le territoire de l’État partie.",
          "Le greffe y inscrit les modifications de situation et de capacité juridique survenues depuis l’immatriculation. Il reçoit les actes dont le dépôt est prévu par l’Acte uniforme portant sur le droit commercial général et par l’Acte uniforme relatif au droit des sociétés commerciales et du groupement d’intérêt économique.",
          "Un fichier national centralise les renseignements des registres. Le fichier régional, tenu auprès de la Cour commune de justice et d’arbitrage, centralise à son tour les renseignements de chaque fichier national.",
        ],
      },
      {
        id: "inscriptions",
        title: "Les inscriptions au RCCM",
        paragraphs: ["Le registre reçoit également les inscriptions relatives aux opérations suivantes :"],
        items: [
          "Nantissement des actions et des parts sociales.",
          "Nantissement du fonds de commerce et privilège du vendeur de fonds de commerce.",
          "Nantissement du matériel professionnel et des véhicules automobiles.",
          "Nantissement des stocks.",
          "Privilèges du Trésor, des douanes et des institutions sociales.",
          "Réserve de propriété.",
          "Contrats de crédit-bail.",
        ],
      },
    ],
  },
  audiences: {
    title: "Calendrier des audiences",
    introduction:
      "Consultez les audiences à venir et sélectionnez une chambre pour affiner la liste.",
    sections: [],
  },
  contact: {
    title: "Nous contacter",
    introduction:
      "Retrouvez les coordonnées du tribunal et adressez votre demande au service concerné.",
    sections: [],
  },
} satisfies Record<string, Page>;
export const documents = {
  title: "Les pièces à fournir",
  groups: [
    {
      title: "Société (personne morale)",
      items: [
        "Statuts établis par acte notarié",
        "Justificatif du versement du capital",
        "Casier judiciaire du gérant",
      ],
    },
    {
      title: "Commerçant (personne physique)",
      items: [
        "Demande motivée adressée au greffier en chef",
        "Casier judiciaire",
        "Certificat de nationalité",
        "Certificat de résidence",
        "Acte de naissance",
        "Acte de mariage, si nécessaire",
      ],
    },
  ],
  deposit: "Dépôt au Tribunal de Commerce de Bamako, de 7 h 30 à 16 h 00.",
  rates: "Tarifs d’immatriculation",
  api: "Agence pour la promotion des investissements du Mali",
};
