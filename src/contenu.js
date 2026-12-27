// Tous les textes et données de la page d'accueil.
// Pour changer une mission, un diplôme ou une compétence, modifier uniquement ce fichier.
// \u00a0 est un espace insécable (devant ? et !).
import adeo from './assets/logos-site/adeo.webp'
import artapisserie from './assets/logos-site/artapisserie.webp'
import cofidis from './assets/logos-site/cofidis.webp'
import easypanel from './assets/logos-site/easypanel.webp'
import efficom from './assets/logos-site/efficom.webp'
import iveco from './assets/logos-site/iveco.webp'
import laCapsule from './assets/logos-site/la-capsule.webp'
import leroyMerlin from './assets/logos-site/leroy-merlin.webp'
import vaat from './assets/logos-site/vaat.webp'

// Les papiers du bazar : le message en désordre, puis sa version claire.
// x et y vont de 0 à 1 (position à l'écran), angle est en degrés.
// Dans l'ordre : 4 pour Écouter, 4 pour Trancher, 4 pour Livrer.
export const papiers = [
  {
    brouillon: 'On avait dit quoi, déjà\u00a0?',
    clair: 'Expression de besoins',
    couleur: 'yel',
    type: '',
    x: 0.13,
    y: 0.24,
    angle: -14,
  },
  { brouillon: 'Re: Re: Re: Fwd: réunion', clair: 'Ateliers métiers', couleur: 'w', type: 'mail', x: 0.4, y: 0.2, angle: 7 },
  {
    brouillon: "Et la compta, on l'a prévenue\u00a0?",
    clair: 'Parties prenantes embarquées',
    couleur: 'pink',
    type: '',
    x: 0.9,
    y: 0.19,
    angle: 12,
  },
  { brouillon: "J'ai pas eu l'info", clair: 'Plan de communication', couleur: 'sky', type: '', x: 0.09, y: 0.56, angle: 10 },
  { brouillon: 'Qui valide\u00a0?', clair: 'Gouvernance claire', couleur: 'yel', type: '', x: 0.66, y: 0.17, angle: -9 },
  { brouillon: 'TOUT est prioritaire', clair: 'Backlog priorisé', couleur: 'pink', type: '', x: 0.31, y: 0.37, angle: -19 },
  {
    brouillon: "C'est URGENT\u00a0!!!",
    clair: 'Arbitrage des urgences',
    couleur: 'w',
    type: 'tick',
    x: 0.61,
    y: 0.37,
    angle: 16,
  },
  {
    brouillon: 'planning_v12 _FINAL_vrai',
    clair: 'Planning de release',
    couleur: 'w',
    type: 'file',
    x: 0.57,
    y: 0.69,
    angle: -8,
  },
  { brouillon: 'Ticket 4812 : bug (ou pas)', clair: 'Recette', couleur: 'w', type: 'tick', x: 0.27, y: 0.68, angle: 9 },
  { brouillon: 'Ça marchait hier…', clair: 'Tests de non-régression', couleur: 'sky', type: '', x: 0.91, y: 0.68, angle: -12 },
  { brouillon: 'On lance quand\u00a0?', clair: 'Mise en production', couleur: 'yel', type: '', x: 0.74, y: 0.87, angle: 13 },
  {
    brouillon: "Personne n'utilise l'outil",
    clair: 'Formation des utilisateurs',
    couleur: 'pink',
    type: '',
    x: 0.44,
    y: 0.62,
    angle: 21,
  },
]

// Les expériences de la frise, de la plus ancienne à la plus récente.
// debut et fin sont des années décimales (2020.67 = septembre 2020).
// domaine : 'com' (barre jaune) ou 'tech' (barre rouge). Prévu pour 8 postes.
export const experiences = [
  {
    entreprise: 'Iveco',
    logo: iveco,
    poste: 'Assistante communication et marketing',
    dates: '2015 à 2017',
    debut: 2015.67,
    fin: 2017.67,
    domaine: 'com',
    missions: [
      'Développement et pilotage de la communication interne',
      "Animation de l'intranet, contenus et supports visuels",
      'Événements clients et coordination des événements internes',
    ],
  },
  {
    entreprise: 'EasyPanel',
    logo: easypanel,
    poste: 'Chargée de communication 360°',
    dates: '2017 à 2018',
    debut: 2017.67,
    fin: 2018.67,
    domaine: 'com',
    missions: [
      'Pilotage de la communication interne',
      'Réseaux sociaux et campagnes e-mailing',
      'Appui aux études qualitatives et coordination des panélistes',
    ],
  },
  {
    entreprise: 'Adeo',
    logo: adeo,
    poste: 'Chargée de communication interne',
    dates: '2018 à 2020',
    debut: 2018.67,
    fin: 2020.67,
    domaine: 'com',
    missions: [
      'Communication de transformation alignée aux objectifs',
      "Appui au déploiement de l'ERP Oracle",
      "Kick-offs et séminaires jusqu'à 2\u00a0000 personnes",
    ],
  },
  {
    entreprise: 'Leroy Merlin',
    logo: leroyMerlin,
    poste: 'Chargée de communication interne',
    dates: '2020 à 2021',
    debut: 2020.67,
    fin: 2021.75,
    domaine: 'com',
    missions: [
      "Conduite du changement pour la transformation d'une direction financière",
      "Pilotage des canaux internes, séminaires jusqu'à 200 personnes",
      'Contenus print, web et vidéo',
    ],
  },
  {
    entreprise: 'Leroy Merlin',
    logo: leroyMerlin,
    poste: 'Responsable communication',
    dates: '2021 à 2025',
    debut: 2021.75,
    fin: 2025.6,
    domaine: 'com',
    missions: [
      'Conseil auprès des managers et du Comex',
      'Plan de communication et création multicanale',
      "Événements jusqu'à 800 personnes, en présentiel et en digital",
    ],
  },
  {
    entreprise: 'Artapisserie',
    logo: artapisserie,
    poste: 'Product Owner',
    dates: '2025 à 2026',
    debut: 2025.67,
    fin: 2026.02,
    domaine: 'tech',
    missions: [
      "Roadmap alignée aux OKR de l'entreprise",
      'Recueil et priorisation des besoins métiers, user stories',
      "Sprints, rituels agiles et programme de formation à l'IA",
    ],
  },
  {
    entreprise: 'Maison VAAT & Boulet',
    logo: vaat,
    poste: 'Cheffe de projet informatique',
    dates: '2026',
    debut: 2026.02,
    fin: 2026.67,
    domaine: 'tech',
    missions: [
      "Pilotage du déploiement de l'ERP Odoo pour les deux entités",
      'Projet de création du site e-commerce',
      "Formations aux outils et plan de déploiement de l'IA",
    ],
  },
  {
    entreprise: 'Cofidis Group',
    logo: cofidis,
    poste: 'Référente applicatif',
    dates: 'depuis septembre 2026',
    debut: 2026.67,
    fin: 2027,
    domaine: 'tech',
    missions: [
      "Pilotage des évolutions d'applicatifs majeurs et multi-entités",
      'Cadrage des besoins entre MOA et équipes techniques',
      'Planification des releases, suivi des recettes et mises en production',
    ],
  },
]

export const formations = [
  {
    titre: 'Master Marketing et communication',
    logo: efficom,
    ecole: 'Efficom',
    detail: 'RNCP niveau 7, Efficom Lille',
    dates: '2018 à 2020',
  },
  {
    titre: 'Bachelor Communication marketing',
    logo: efficom,
    ecole: 'Efficom',
    detail: 'RNCP niveau 6, Efficom',
    dates: '2017 à 2018',
  },
  { titre: 'BTS Négociation relation client', logo: efficom, ecole: 'Efficom', detail: 'Efficom', dates: '2015 à 2017' },
  {
    titre: 'Formation Cloud & DevOps',
    logo: laCapsule,
    ecole: 'La Capsule',
    detail: '400 heures en intensif, La Capsule',
    dates: 'Mars à juin 2025',
  },
]

export const certifications = [
  { titre: 'Professional Scrum Product Owner I (PSPO I)', organisme: 'Scrum.org, 2025' },
  { titre: 'Anglais professionnel', organisme: 'Loquendi, 2025' },
  { titre: 'La communication inclusive', organisme: 'AlterNego, 2025' },
  { titre: "L'intelligence artificielle au service des métiers de la communication", organisme: 'Cegos, 2024' },
  { titre: 'Questionner pour mieux impacter', organisme: 'Les coachs au pull jaune, 2024' },
  { titre: 'Développer son intelligence émotionnelle', organisme: 'Symbos, 2024' },
  { titre: 'Animer en situation non hiérarchique', organisme: 'Némemjumé, 2023' },
  { titre: 'Créer et animer un réseau de communicants', organisme: 'Afci, 2023' },
  { titre: 'Sauveteur secouriste du travail', organisme: 'INRS, 2023' },
  { titre: 'Mener les entretiens de développement', organisme: 'Amplitude, 2023' },
  { titre: 'Écriture journalistique', organisme: 'SKOLAE Formation, 2022' },
  { titre: 'Facilitation graphique', organisme: "L'e-maginarium, 2022" },
  { titre: "S'affirmer dans sa communication", organisme: 'PROconseils, 2022' },
]

// couleur : rose, jaune ou bleu
export const competences = [
  {
    titre: 'Soft skills',
    couleur: 'rose',
    groupes: [
      {
        titre: 'Collaboration',
        liste: [
          "Facilitation d'équipe",
          'Leadership collaboratif',
          'Gestion des parties prenantes',
          'Communication claire',
          'Écoute active',
        ],
      },
      {
        titre: 'Vision et décision',
        liste: [
          'Vision produit',
          'Pensée stratégique',
          'Esprit décisionnel',
          'Résolution de problèmes',
          "Gestion de l'ambiguïté",
        ],
      },
      {
        titre: 'Posture',
        liste: [
          'Adaptabilité',
          'Gestion du changement',
          'Autonomie',
          'Curiosité',
          'Organisation',
          'Méthode',
          'Attitude positive',
        ],
      },
    ],
  },
  {
    titre: 'Hard skills',
    couleur: 'jaune',
    groupes: [
      {
        titre: 'Pilotage SI et produit',
        liste: [
          'Gestion de projet',
          'Cadrage des besoins',
          'Analyse fonctionnelle',
          'Analyse de données',
          'User stories',
          'Priorisation',
          'Backlog',
          'Roadmap',
          'OKR',
          'KPI',
        ],
      },
      { titre: 'Delivery', liste: ['Planning de release', 'Recette', 'Mise en production', 'Scrum', 'Kanban'] },
      {
        titre: 'Transformation',
        liste: [
          'Conduite du changement',
          'Stratégie de communication',
          "Animation d'ateliers",
          'Formation des utilisateurs',
          "Acculturation à l'IA",
        ],
      },
    ],
  },
  {
    titre: 'Outils et langues',
    couleur: 'bleu',
    groupes: [
      {
        titre: 'Projet et bureautique',
        liste: ['Jira', 'Asana', 'Trello', 'Notion', 'Miro', 'Microsoft 365', 'SharePoint', 'Google Workspace'],
      },
      {
        titre: 'Data, SI et tech',
        liste: ['Python', 'Google Colab', 'Power BI', 'Looker Studio', 'Google Analytics', 'Odoo', 'GitLab', 'GitHub'],
      },
      {
        titre: 'Création et IA',
        liste: [
          'Suite Adobe',
          'Canva',
          'Figma',
          'WordPress',
          'HTML',
          'Claude',
          'ChatGPT',
          'Gemini',
          'Mistral',
          'n8n',
          'Antigravity',
        ],
      },
      { titre: 'Langues', liste: ['Français, langue maternelle', 'Anglais, opérationnel', 'Espagnol, débutant'] },
    ],
  },
]
