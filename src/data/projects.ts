export interface Project {
  title: string;
  description: string;
  features: string[];
  technologies: string[];
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
}

export const projects: Project[] = [
  {
    title: "PrediStock",

    description:
      "Une application web de gestion de stock structurée autour d'un pipeline de traitement des données permettant d'anticiper les ruptures et les surstocks grâce à des modèles de Machine Learning.",

    features: [
      "Import et traitement des données de stock et de ventes",
      "Nettoyage et préparation des données",
      "Prévision des besoins en réapprovisionnement",
      "Détection des risques de rupture et de surstock",
      "Tableau de bord avec indicateurs et alertes",
    ],

    technologies: [
      "Python",
      "Django REST Framework",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Pandas",
      "Scikit-learn",
      "XGBoost",
      "LightGBM",
    ],

    githubUrl: "https://github.com/Clauselle/PrediStock",
  },

  {
    title: "Plateforme de financement participatif",

    description:
      "Une plateforme web permettant aux utilisateurs de créer, gérer et financer des projets, avec un système de suivi des contributions et des transactions.",

    features: [
      "Création et gestion des projets",
      "Système de financement et de contributions",
      "Gestion des utilisateurs",
      "Suivi des contributions et transactions",
      "Tableau de bord de suivi",
    ],

    technologies: [
      "Java",
      "Hibernate",
      "PostgreSQL",
      "Tailwind CSS",
    ],

    githubUrl: "https://github.com/Clauselle/CrowdFunding",
  },

  {
    title: "Monitoring des virements bancaires",

    description:
      "Une application web dédiée au monitoring des virements bancaires permettant de suivre les opérations, leur statut et leur évolution à travers une interface centralisée.",

    features: [
      "Suivi des virements bancaires",
      "Visualisation du statut des opérations",
      "Recherche et filtrage des virements",
      "Tableau de bord de monitoring",
      "Suivi des opérations en temps réel",
    ],

    technologies: [
      "React",
      "TypeScript",
      "API REST",
      "PostgreSQL",
      "Tailwind CSS",
    ],

    githubUrl: "https://github.com/Clauselle/monitoring_virements",
  },
];