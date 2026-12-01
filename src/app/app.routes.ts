
import { Routes } from '@angular/router';

export const routes: Routes = [

  // =========================================
  // AUTHENTIFICATION
  // =========================================
  {
    path: 'auth',
    loadComponent: () =>
      import('./layouts/auth-layout/auth-layout')
        .then(m => m.AuthLayout),

    children: [
      {
        path: 'login',
        loadComponent: () =>
          import('./features/auth/pages/login/login')
            .then(m => m.Login),
        title: 'Connexion | UTSS',
      },
      {
        path: 'forgot-password',
        loadComponent: () =>
          import('./features/auth/pages/forgot-password/forgot-password')
            .then(m => m.ForgotPassword),
        title: 'Mot de passe oublié | UTSS',
      },
      {
        path: 'reset-password',
        loadComponent: () =>
          import('./features/auth/pages/reset-password/reset-password')
            .then(m => m.ResetPassword),
        title: 'Réinitialisation | UTSS',
      },
      {
        path: 'first-login',
        loadComponent: () =>
          import('./features/auth/pages/first-login/first-login')
            .then(m => m.FirstLogin),
        title: 'Première connexion | UTSS',
      },
      {
        path: 'email-sent',
        loadComponent: () =>
          import('./features/auth/pages/auth-status/auth-status')
            .then(m => m.AuthStatus),
        data: { status: 'email-sent' },
        title: 'Email envoyé | UTSS',
      },
      {
        path: 'password-changed',
        loadComponent: () =>
          import('./features/auth/pages/auth-status/auth-status')
            .then(m => m.AuthStatus),
        data: { status: 'password-changed' },
        title: 'Mot de passe modifié | UTSS',
      },
      {
        path: 'login-success',
        loadComponent: () =>
          import('./features/auth/pages/auth-status/auth-status')
            .then(m => m.AuthStatus),
        data: { status: 'login-success' },
        title: 'Connexion réussie | UTSS',
      },
      {
        path: 'account-locked',
        loadComponent: () =>
          import('./features/auth/pages/auth-status/auth-status')
            .then(m => m.AuthStatus),
        data: { status: 'account-locked' },
        title: 'Compte verrouillé | UTSS',
      },
      {
        path: 'session-expired',
        loadComponent: () =>
          import('./features/auth/pages/auth-status/auth-status')
            .then(m => m.AuthStatus),
        data: { status: 'session-expired' },
        title: 'Session expirée | UTSS',
      },
      {
        path: 'access-denied',
        loadComponent: () =>
          import('./features/auth/pages/auth-status/auth-status')
            .then(m => m.AuthStatus),
        data: { status: 'access-denied' },
        title: 'Accès refusé | UTSS',
      },
    ],
  },

  // =========================================
  // REDIRECTION INITIALE
  // =========================================
  {
  path: '',
  redirectTo: 'auth/login',
  pathMatch: 'full',
},

  // =========================================
  // LAYOUT PRINCIPAL
  // =========================================
  {
    path: '',
    loadComponent: () =>
      import('./layouts/main-layout/main-layout')
        .then(m => m.MainLayout),

    children: [

      // =====================================
      // TABLEAU DE BORD
      // =====================================

     // Vue régionale : inchangée
  {
    path: 'dashboard/governorates',
    loadComponent: () =>
      import('./features/dashboard/pages/dashboard/dashboard')
        .then(m => m.Dashboard),
    data: { dashboardMode: 'governorate' },
    title: 'Vue régionale | UTSS',
  },

  // Indicateurs globaux : inchangée
  {
    path: 'dashboard/indicators',
    loadComponent: () =>
      import('./features/dashboard/pages/dashboard/global-indicators/global-indicators')
        .then(m => m.GlobalIndicators),
    title: 'Indicateurs globaux | UTSS',
  },

  // Indicateurs par gouvernorat : nouvelle route
  {
    path: 'dashboard/governorates-details',
    loadComponent: () =>
      import('./features/dashboard/pages/regional/regional')
        .then(m => m.Regional),
    title: 'Indicateurs par gouvernorat | UTSS',
  },

  // Vue globale : inchangée
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/dashboard/pages/dashboard/dashboard')
        .then(m => m.Dashboard),
    data: { dashboardMode: 'global' },
    title: 'Tableau de bord | UTSS',
  },

      // =====================================
      // FINANCEMENT
      // =====================================

      {
        path: 'financing/applicants',
        loadComponent: () =>
          import('./features/financing/pages/applicants-list/applicants-list')
            .then(m => m.ApplicantsList),
        title: 'Demandeurs | UTSS',
      },
      {
        path: 'financing/applicant/:cin',
        loadComponent: () =>
          import('./features/financing/pages/applicant-details/applicant-details')
            .then(m => m.ApplicantDetails),
        title: 'Fiche demandeur | UTSS',
      },
      {
        path: 'financing/search-cin',
        loadComponent: () =>
          import('./features/financing/pages/search-cin/search-cin')
            .then(m => m.SearchCin),
        title: 'Recherche par CIN | UTSS',
      },
      {
        path: 'financing/new-dossier',
        loadComponent: () =>
          import('./features/financing/pages/new-dossier/new-dossier')
            .then(m => m.NewDossier),
        title: 'Nouveau dossier | UTSS',
      },
      {
        path: 'financing/guarantors',
        loadComponent: () =>
          import('./features/financing/pages/financing-guarantors/financing-guarantors')
            .then(m => m.FinancingGuarantors),
        title: 'Garants du dossier | UTSS',
      },
      {
        path: 'financing/distribution',
        loadComponent: () =>
          import('./features/financing/pages/financing-distribution/financing-distribution')
            .then(m => m.FinancingDistribution),
        title: 'Répartition du financement | UTSS',
      },
      {
        path: 'financing/modifications',
        loadComponent: () =>
          import('./features/financing/pages/financing-modifications/financing-modifications')
            .then(m => m.FinancingModifications),
        title: 'Demandes de modification | UTSS',
      },

      // =====================================
      // BÉNÉFICIAIRES
      // =====================================

      {
        path: 'beneficiaries',
        loadComponent: () =>
          import('./features/beneficiaries/beneficiaries')
            .then(m => m.Beneficiaries),
        title: 'Bénéficiaires | UTSS',
      },
      {
        path: 'beneficiaries/:cin',
        loadComponent: () =>
          import('./features/beneficiary-details/beneficiary-details')
            .then(m => m.BeneficiaryDetails),
        title: 'Fiche bénéficiaire | UTSS',
      },

      // =====================================
      // GARANTS
      // =====================================

      {
        path: 'guarantors',
        loadComponent: () =>
          import('./features/guarantors/pages/guarantors/guarantors')
            .then(m => m.Guarantors),
        title: 'Garants | UTSS',
      },
      {
        path: 'guarantors/:cin',
        loadComponent: () =>
          import('./features/guarantors/pages/guarantor-details/guarantor-details')
            .then(m => m.GuarantorDetails),
        title: 'Fiche garant | UTSS',
      },

      // =====================================
      // NOTIFICATIONS
      // =====================================

     {
  path: 'notifications',
  loadComponent: () =>
    import('./features/notifications/pages/alerts/alerts')
      .then(m => m.Alerts),
  title: 'Centre de notifications | UTSS',
},

{
  path: 'notifications/alerts',
  loadComponent: () =>
    import('./features/notifications/pages/my-alerts/my-alerts')
      .then(m => m.MyAlerts),
  title: 'Mes alertes | UTSS',
},

{
  path: 'notifications/history',
  loadComponent: () =>
    import('./features/notifications/pages/history/history')
      .then(m => m.History),
  title: 'Journal des envois | UTSS',
},

{
  path: 'notifications/templates',
  loadComponent: () =>
    import('./features/notifications/pages/templates/templates')
      .then(m => m.Templates),
  title: 'Modèles de messages | UTSS',
},

{
  path: 'dashboard/alerts',
  loadComponent: () =>
    import('./features/dashboard/pages/alerts/alerts')
      .then(m => m.Alerts),
  title: 'Alertes et relances | UTSS',
},

{
  path: 'financing/modifications/:reference',
  loadComponent: () =>
    import('./features/financing/pages/modification-detail/modification-detail')
      .then(m => m.ModificationDetail),
  title: 'Modification du dossier | UTSS',
},

      // =====================================
      // CAMPAGNES
      // =====================================

      {
        path: 'campaigns',
        loadComponent: () =>
          import('./features/campaigns/pages/campaign-list/campaign-list')
            .then(m => m.CampaignList),
        title: 'Campagnes | UTSS',
      },

      // =====================================
      // PROJETS
      // =====================================

      {
        path: 'projects/funding-sources',
        loadComponent: () =>
          import('./features/projects/pages/funding-sources/funding-sources')
            .then(m => m.FundingSources),
        title: 'Sources de financement | UTSS',
      },

      // =====================================
      // VALIDATION
      // =====================================

      // =====================================
// VALIDATION
// =====================================

{
  path: 'validation',
  loadComponent: () =>
    import('./features/validation/pages/study-dossiers/study-dossiers')
      .then(m => m.StudyDossiers),
  title: 'Dossiers en étude | UTSS',
},

{
  path: 'validation/study',
  loadComponent: () =>
    import('./features/validation/study-validation/study-validation')
      .then(m => m.StudyValidation),
  title: 'Validation de l’étude | UTSS',
},

{
  path: 'validation/return',
  loadComponent: () =>
    import('./features/validation/pages/return-study/return-study')
      .then(m => m.ReturnStudy),
  title: 'Retour d’étude | UTSS',
},

{
  path: 'validation/final',
  loadComponent: () =>
    import('./features/validation/pages/final-validation/final-validation')
      .then(m => m.FinalValidation),
  title: 'Validation finale | UTSS',
},

{
  path: 'validation/modification-requests',
  loadComponent: () =>
    import('./features/validation/pages/modification-requests/modification-requests')
      .then(m => m.ModificationRequests),
  title: 'Modifications à traiter | UTSS',
},

{
  path: 'validation/status-history',
  loadComponent: () =>
    import('./features/validation/pages/status-history/status-history')
      .then(m => m.StatusHistory),
  title: 'Historique des statuts | UTSS',
},

      // =====================================
      // CONVENTIONS
      // =====================================

      {
        path: 'conventions/generate',
        loadComponent: () =>
          import('./features/conventions/pages/generate-convention/generate-convention')
            .then(m => m.GenerateConvention),
        title: 'Générer une convention | UTSS',
      },

      {
  path: 'conventions/signatures',
  loadComponent: () =>
    import('./features/conventions/pages/signatures/signatures')
      .then(m => m.Signatures),
  title: 'Suivi des signatures | UTSS',
},

      // =====================================
      // SUIVI TERRAIN
      // =====================================

      {
        path: 'field-monitoring/planning',
        loadComponent: () =>
          import('./features/field-monitoring/pages/visit-planning/visit-planning')
            .then(m => m.VisitPlanning),
        title: 'Planning des visites | UTSS',
      },
      {
  path: 'field-monitoring/visit-entry',
  loadComponent: () =>
    import('./features/field-monitoring/pages/visit-entry/visit-entry')
      .then(m => m.VisitEntry),
  title: 'Saisie d’une visite | UTSS',
},

{
  path: 'field-monitoring/history',
  loadComponent: () =>
    import('./features/field-monitoring/pages/visit-history/visit-history')
      .then(m => m.VisitHistory),
  title: 'Historique des visites | UTSS',
},

{
  path: 'field-monitoring/participants',
  loadComponent: () =>
    import('./features/field-monitoring/pages/visit-participants/visit-participants')
      .then(m => m.VisitParticipants),
  title: 'Participants à la visite | UTSS',
},

      // =====================================
      // REMBOURSEMENTS
      // =====================================

      {
        path: 'reimbursements/schedules',
        loadComponent: () =>
          import('./features/reimbursements/pages/schedules/schedules')
            .then(m => m.Schedules),
        title: 'Échéanciers | UTSS',
      },

      {
  path: 'reimbursements/drafts',
  loadComponent: () =>
    import('./features/reimbursements/pages/drafts/drafts')
      .then(m => m.Drafts),
  title: 'Traites | UTSS',
},

{
  path: 'reimbursements/payments/new',
  loadComponent: () =>
    import('./features/reimbursements/pages/payment-new/payment-new')
      .then(m => m.PaymentNew),
  title: 'Enregistrer un paiement | UTSS',
},

{
  path: 'reimbursements/unpaid',
  loadComponent: () =>
    import('./features/reimbursements/pages/unpaid/unpaid')
      .then(m => m.Unpaid),
  title: 'Impayés | UTSS',
},

{
  path: 'reimbursements/foreign-donations',
  loadComponent: () =>
    import('./features/reimbursements/pages/foreign-donations/foreign-donations')
      .then(m => m.ForeignDonations),
  title: 'Dons étrangers | UTSS',
},


{
  path: 'recovery/actions',
  loadComponent: () =>
    import('./features/recovery/pages/actions/actions')
      .then(m => m.RecoveryActions)
},


      // =====================================
      // RECOUVREMENT
      // =====================================

      {
  path: 'recovery/cases',
  loadComponent: () =>
    import('./features/recovery/pages/recovery-cases/recovery-cases')
      .then(m => m.RecoveryCases),
  title: 'Dossiers en recouvrement | UTSS',
},
{
  path: 'recovery/actions',
  loadComponent: () =>
    import('./features/recovery/pages/actions/actions')
      .then(m => m.RecoveryActions),
  title: 'Actions de recouvrement | UTSS',
},


{
  path: 'recovery/litigation',
  loadComponent: () =>
    import('./features/recovery/pages/litigation/litigation')
      .then(m => m.Litigation),
  title: 'Contentieux | UTSS',
},


{
  path: 'recovery/litigation/schedule',
  loadComponent: () =>
    import('./features/recovery/pages/litigation-schedule/litigation-schedule')
      .then(m => m.LitigationSchedule),
  title: 'Échéancier du contentieux | UTSS',
},


{
  path: 'campaigns/new',
  loadComponent: () =>
    import('./features/campaigns/pages/new-campaign/new-campaign')
      .then(m => m.NewCampaign),
  title: 'Nouvelle campagne | UTSS',
},


{
  path: 'campaigns/dynamic-fields',
  loadComponent: () =>
    import('./features/campaigns/pages/dynamic-fields/dynamic-fields')
      .then(m => m.DynamicFields),
  title: 'Champs dynamiques | UTSS',
},


{
  path: 'campaigns/funding-budget',
  loadComponent: () =>
    import('./features/campaigns/pages/funding-budget/funding-budget')
      .then(m => m.FundingBudget),
  title: 'Budget par ligne de financement | UTSS',
},


{
  path: 'campaigns/governorate-distribution',
  loadComponent: () =>
    import('./features/campaigns/pages/governorate-distribution/governorate-distribution')
      .then(m => m.GovernorateDistribution),
  title: 'Ventilation par gouvernorat | UTSS',
},


{
  path: 'projects',
  loadComponent: () =>
    import('./features/projects/pages/projects/projects')
      .then(m => m.Projects),
  title: 'Projets | UTSS',
},


{
  path: 'projects/funding-lines',
  loadComponent: () =>
    import('./features/projects/pages/funding-lines/funding-lines')
      .then(m => m.FundingLines),
  title: 'Lignes de financement | UTSS',
},


{
  path: 'projects/funders',
  loadComponent: () =>
    import('./features/projects/pages/funders/funders')
      .then(m => m.Funders),
  title: 'Bailleurs de fonds | UTSS',
},


{
  path: 'administration/profiles',
  loadComponent: () =>
    import('./features/administration/pages/profiles/profiles')
      .then(m => m.Profiles),
  title: 'Profils | UTSS',
},


{
  path: 'administration/permissions',
  loadComponent: () =>
    import('./features/administration/pages/permissions/permissions')
      .then(m => m.Permissions),
  title: 'Actions et droits | UTSS',
},


{
  path: 'administration/geography/governorates',
  loadComponent: () =>
    import('./features/administration/pages/geography/governorates/governorates')
      .then(m => m.Governorates)
},
{
  path: 'administration/geography/delegations',
  loadComponent: () =>
    import('./features/administration/pages/geography/delegations/delegations')
      .then(m => m.Delegations)
},
{
  path: 'administration/geography/localities',
  loadComponent: () =>
    import('./features/administration/pages/geography/localities/localities')
      .then(m => m.Localities)
},

{
  path: 'administration/project-catalogs',
  loadComponent: () =>
    import('./features/administration/pages/project-catalogs/project-catalogs')
      .then(m => m.ProjectCatalogs)
},

{
  path: 'administration/financing-catalogs',
  loadComponent: () =>
    import('./features/administration/pages/financing-catalogs/financing-catalogs')
      .then(m => m.FinancingCatalogs)
},

{
  path: 'administration/settings',
  loadComponent: () =>
    import('./features/administration/pages/settings/settings')
      .then(m => m.Settings)
},

{
  path: 'administration/audit-log',
  loadComponent: () =>
    import('./features/administration/pages/audit-log/audit-log')
      .then(m => m.AuditLog)
},

{
  path: 'documents/list',
  loadComponent: () =>
    import('./features/documents/pages/list/documents-list')
      .then(m => m.DocumentsList)
},

{
  path: 'financing/applicants/cin-search',
  loadComponent: () =>
    import('./features/financing/pages/search-cin/search-cin')
      .then(m => m.SearchCin)
},






      // =====================================
      // DOCUMENTS
      // =====================================

      {
        path: 'documents/upload',
        loadComponent: () =>
          import('./features/documents/pages/upload-document/upload-document')
            .then(m => m.UploadDocument),
        title: 'Déposer un document | UTSS',
      },

      // =====================================
      // ADMINISTRATION
      // =====================================

      {
        path: 'administration/users',
        loadComponent: () =>
          import('./features/administration/pages/users/users')
            .then(m => m.Users),
        title: 'Utilisateurs | UTSS',
      },

      // =====================================
      // PROFIL
      // =====================================

      {
        path: 'profil',
        loadComponent: () =>
          import('./features/profile/profile-page')
            .then(m => m.ProfilePage),
        title: 'Mon profil | UTSS',
      },
    ],
  },

  // =========================================
  // ROUTE INCONNUE
  // =========================================
  {
    path: '**',
    redirectTo: 'financing/applicants',
  },

];
