
import { Routes } from '@angular/router';

export const routes: Routes = [

  // Redirection initiale
  {
    path: '',
    redirectTo: 'financing/applicants',
    pathMatch: 'full',
  },

  // Layout principal
  {
    path: '',
    loadComponent: () =>
      import('./layouts/main-layout/main-layout')
        .then(m => m.MainLayout),

    children: [

      // 0. Tableau de bord
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/pages/dashboard/dashboard')
            .then(m => m.Dashboard),
        title: 'Tableau de bord | UTSS',
      },

      // 1. Liste et recherche des demandeurs
      {
        path: 'financing/applicants',
        loadComponent: () =>
          import('./features/financing/pages/applicants-list/applicants-list')
            .then(m => m.ApplicantsList),
        title: 'Demandeurs | UTSS',
      },

      // 2. Fiche détaillée d'un demandeur
      {
        path: 'financing/applicant/:cin',
        loadComponent: () =>
          import('./features/financing/pages/applicant-details/applicant-details')
            .then(m => m.ApplicantDetails),
        title: 'Fiche demandeur | UTSS',
      },

      // 3. Recherche par CIN
      {
        path: 'financing/search-cin',
        loadComponent: () =>
          import('./features/financing/pages/search-cin/search-cin')
            .then(m => m.SearchCin),
        title: 'Recherche par CIN | UTSS',
      },

      // 4. Nouveau dossier
      {
        path: 'financing/new-dossier',
        loadComponent: () =>
          import('./features/financing/pages/new-dossier/new-dossier')
            .then(m => m.NewDossier),
        title: 'Nouveau dossier | UTSS',
      },

      // 5. Bénéficiaires
      {
        path: 'beneficiaries',
        loadComponent: () =>
          import('./features/beneficiaries/beneficiaries')
            .then(m => m.Beneficiaries),
        title: 'Bénéficiaires | UTSS',
      },

      // 6. Fiche détaillée d'un bénéficiaire
      {
        path: 'beneficiaries/:cin',
        loadComponent: () =>
          import('./features/beneficiary-details/beneficiary-details')
            .then(m => m.BeneficiaryDetails),
        title: 'Fiche bénéficiaire | UTSS',
      },

      // 7. Liste des garants
      {
        path: 'guarantors',
        loadComponent: () =>
          import('./features/guarantors/pages/guarantors/guarantors')
            .then(m => m.Guarantors),
        title: 'Garants | UTSS',
      },

      // 8. Fiche détaillée d'un garant
      {
        path: 'guarantors/:cin',
        loadComponent: () =>
          import('./features/guarantors/pages/guarantor-details/guarantor-details')
            .then(m => m.GuarantorDetails),
        title: 'Fiche garant | UTSS',
      },

      // 9. Garants du dossier
      {
        path: 'financing/guarantors',
        loadComponent: () =>
          import('./features/financing/pages/financing-guarantors/financing-guarantors')
            .then(m => m.FinancingGuarantors),
        title: 'Garants du dossier | UTSS',
      },

      // 10. Répartition du financement
      {
        path: 'financing/distribution',
        loadComponent: () =>
          import('./features/financing/pages/financing-distribution/financing-distribution')
            .then(m => m.FinancingDistribution),
        title: 'Répartition du financement | UTSS',
      },

      // 11. Demandes de modification
      {
        path: 'financing/modifications',
        loadComponent: () =>
          import('./features/financing/pages/financing-modifications/financing-modifications')
            .then(m => m.FinancingModifications),
        title: 'Demandes de modification | UTSS',
      },


{
  path: 'notifications/alerts',
  loadComponent: () =>
    import('./features/notifications/pages/alerts/alerts')
      .then((m) => m.Alerts),
  title: 'Mes alertes | UTSS',
},


{
  path: 'campaigns',
  loadComponent: () =>
    import('./features/campaigns/pages/campaign-list/campaign-list')
      .then((m) => m.CampaignList),
  title: 'Campagnes | UTSS',
},


{
  path: 'projects/funding-sources',
  loadComponent: () =>
    import('./features/projects/pages/funding-sources/funding-sources')
      .then((m) => m.FundingSources),
  title: 'Sources de financement | UTSS',
},


{
  path: 'validation',
  loadComponent: () =>
    import('./features/validation/pages/study-dossiers/study-dossiers')
      .then((m) => m.StudyDossiers),
  title: 'Dossiers en étude | UTSS',
},


{
  path: 'conventions/generate',
  loadComponent: () =>
    import('./features/conventions/pages/generate-convention/generate-convention')
      .then((m) => m.GenerateConvention),
  title: 'Générer une convention | UTSS',
},


{
  path: 'field-monitoring/planning',
  loadComponent: () =>
    import('./features/field-monitoring/pages/visit-planning/visit-planning')
      .then((m) => m.VisitPlanning),
  title: 'Planning des visites | UTSS',
},


{
  path: 'reimbursements/schedules',
  loadComponent: () =>
    import('./features/reimbursements/pages/schedules/schedules')
      .then((m) => m.Schedules),
  title: 'Échéanciers | UTSS',
},


{
  path: 'recovery/cases',
  loadComponent: () =>
    import('./features/recovery/pages/recovery-cases/recovery-cases')
      .then((m) => m.RecoveryCases),
  title: 'Dossiers en recouvrement | UTSS',
},


{
  path: 'documents/upload',
  loadComponent: () =>
    import('./features/documents/pages/upload-document/upload-document')
      .then((m) => m.UploadDocument),
  title: 'Déposer un document | UTSS',
},


{
  path: 'administration/users',
  loadComponent: () =>
    import('./features/administration/pages/users/users')
      .then((m) => m.Users),
  title: 'Utilisateurs | UTSS',
},





    ],
  },

  // Route inconnue
  {
    path: '**',
    redirectTo: 'financing/applicants',
  },

];
