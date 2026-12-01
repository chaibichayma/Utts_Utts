import { NavigationItem } from '../models/navigation-item.model';

export const NAVIGATION_ITEMS: NavigationItem[] = [
  
{
  label: 'Tableau de bord',
  icon: 'chart-pie',
  children: [
    {
      label: 'Vue globale',
      route: '/dashboard'
    },
    {
      label: 'Vue régionale',
      route: '/dashboard/governorates'
    },
    {
      label: 'Indicateurs globaux',
      route: '/dashboard/indicators'
    },
    {
      label: 'Indicateurs par gouvernorat',
      route: '/dashboard/governorates-details'
    },
    {
      label: 'Alertes et relances',
      route: '/dashboard/alerts'
    }
  ]
},

  
{
  label: 'Campagnes',
  icon: 'flag',
  route: '/campaigns',
  children: [
    {
      label: 'Liste des campagnes',
      route: '/campaigns',
    },
    {
      label: 'Nouvelle campagne',
      route: '/campaigns/new',
    },
    {
      label: 'Champs dynamiques',
      route: '/campaigns/dynamic-fields',
    },
    {
      label: 'Budget par ligne de financement',
      route: '/campaigns/funding-budget',
    },
    {
      label: 'Ventilation par gouvernorat',
      route: '/campaigns/governorate-distribution',
    },
  ],
},

  
{
  label: 'Sources et projets',
  icon: 'layers',
  route: '/projects',
  children: [
    {
      label: 'Sources de financement',
      route: '/projects/funding-sources',
    },
    {
      label: 'Projets',
      route: '/projects',
    },
    {
      label: 'Lignes de financement',
      route: '/projects/funding-lines',
    },
    {
      label: 'Bailleurs de fonds',
      route: '/projects/funders',
    },
  ],
},

  {
  label: 'Bénéficiaires et garants',
  icon: 'users',
  children: [
    {
      label: 'Bénéficiaires',
      route: '/beneficiaries',
    },
    {
      label: 'Garants',
      route: '/guarantors',
    },
  ],
},

  {
  label: 'Dossiers de financement',
  icon: 'folder',
  children: [
    {
      label: 'Nouveau dossier',
      icon: 'plus',
      route: '/financing/new-dossier'
    },
    {
      label: 'Liste et recherche des dossiers',
      icon: 'search',
      route: '/financing/applicants'
    },
    {
      label: 'Recherche par CIN',
      route: '/financing/applicants/cin-search'
    },
    {
      label: 'Garants du dossier',
      icon: 'users',
      route: '/financing/guarantors'
    },
    {
      label: 'Répartition du financement',
      icon: 'chart-pie',
      route: '/financing/distribution'
    },
    {
      label: 'Demandes de modification',
      icon: 'pencil',
      route: '/financing/modifications'
    }
  ]
},

  
{
  label: 'Étude et validation',
  icon: 'clipboard-check',
  route: '/validation',
  children: [
    {
      label: 'Dossiers en étude',
      route: '/validation',
    },
    {
      label: "Validation de l'étude",
      route: '/validation/study',
    },
    {
      label: "Retour d'étude",
      route: '/validation/return',
    },
    {
      label: 'Validation finale',
      route: '/validation/final',
    },
    {
      label: 'Demandes de modification à traiter',
      route: '/validation/modification-requests',
    },
    {
      label: 'Historique des statuts',
      route: '/validation/status-history',
    },
  ],
},

  
{
  label: 'Conventions',
  icon: 'file-text',
  route: '/conventions',
  children: [
    {
      label: 'Générer une convention',
      route: '/conventions/generate',
    },
    {
      label: 'Suivi des signatures',
      route: '/conventions/signatures',
    },
  ],
},

  
{
  label: 'Suivi terrain',
  icon: 'map-pin',
  route: '/field-monitoring',
  children: [
    {
      label: 'Planning des visites',
      route: '/field-monitoring/planning',
    },
    {
      label: 'Saisie d’une visite',
      route: '/field-monitoring/visit-entry',
    },
    {
      label: 'Historique des visites',
      route: '/field-monitoring/history',
    },
    {
      label: 'Participants à la visite',
      route: '/field-monitoring/participants',
    },
  ],
},

  
{
  label: 'Remboursements',
  icon: 'credit-card',
  route: '/reimbursements',
  children: [
    {
      label: 'Échéanciers',
      route: '/reimbursements/schedules',
    },
    {
      label: 'Traites',
      route: '/reimbursements/drafts',
    },
    {
      label: 'Enregistrer un paiement',
      route: '/reimbursements/payments/new',
    },
    {
      label: 'Impayés',
      route: '/reimbursements/unpaid',
    },
    {
      label: 'Dons étrangers',
      route: '/reimbursements/foreign-donations',
    },
  ],
},

  
{
  label: 'Recouvrement et contentieux',
  icon: 'scale',
  route: '/recovery',
  children: [
    {
      label: 'Actions de recouvrement',
      route: '/recovery/actions',
    },
    {
      label: 'Dossiers en recouvrement',
      route: '/recovery/cases',
    },
    {
      label: 'Contentieux',
      route: '/recovery/litigation',
    },
    {
      label: 'Échéancier du contentieux',
      route: '/recovery/litigation/schedule',
    },
  ],
},

 
{
  label: 'Documents',
  icon: 'files',
  route: '/documents',
  children: [
    {
      label: 'Déposer un document',
      route: '/documents/upload',
    },
    {
      label: 'Consulter les documents',
      route: '/documents/list',
    },
  ],
},

  {
  label: 'Notifications',
  icon: 'bell',
  route: '/notifications',
  children: [
     {
      label: 'Centre de notifications',
      route: '/notifications',
    },
    {
      label: 'Mes alertes',
      route: '/notifications/alerts',
    },
    {
      label: 'Journal des envois',
      route: '/notifications/history',
    },
    {
      label: 'Modèles de messages',
      route: '/notifications/templates',
    },
  ],
},
  
{
  label: 'Administration',
  icon: 'shield',
  route: '/administration',
  children: [
    {
      label: 'Utilisateurs',
      route: '/administration/users',
    },
    {
      label: 'Profils',
      route: '/administration/profiles',
    },
    {
      label: 'Actions et droits',
      route: '/administration/permissions',
    },
    
 {
      label: 'Gouvernorats',
      route: '/administration/geography/governorates',
    },
    {
      label: 'Délégations',
      route: '/administration/geography/delegations',
    },
    {
      label: 'Localités',
      route: '/administration/geography/localities',
    },

    {
      label: 'Nomenclatures du projet',
      route: '/administration/project-catalogs',
    },
    {
      label: 'Nomenclatures de financement',
      route: '/administration/financing-catalogs',
    },
    {
      label: 'Paramètres système',
      route: '/administration/settings',
    },
    {
      label: 'Journal d’audit',
      route: '/administration/audit-log',
    },
  ],
},

];