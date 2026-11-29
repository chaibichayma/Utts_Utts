
export type FinancingStatus =
  | 'Accordé'
  | 'En attente'
  | 'Clôturé'
  | 'Suivi'
  | 'Recouvrement';

export interface FinancingRecord {
  id: number;
  project: string;
  reference: string;
  source: string;
  amount: number;
  status: FinancingStatus;
  date: string;
}

export interface Applicant {
  fullName: string;
  cin: string;
  governorate: string;
  delegation: string;
  phone: string;
  dossier: string;
  financings: FinancingRecord[];

  // Identité
  firstName?: string;
  lastName?: string;
  firstNameAr?: string;
  lastNameAr?: string;
  sex?: string;
  birthDate?: string;
  email?: string;

  // Adresse
  address?: string;
  addressAr?: string;
  locality?: string;

  // Projet
  campaign?: string;
  projectTitle?: string;
  projectTitleAr?: string;
  activitySector?: string;
  activitySectorAr?: string;
  specialty?: string;
  specialtyAr?: string;
  experience?: string;
  experienceAr?: string;
  equipment?: string;
  equipmentAr?: string;
  expectedJobs?: number;
  workshopSurface?: string;

  // Financement
  allocatedAmount?: number;
  financingLine?: string;
  interestRate?: string;
  refundableAmount?: number;
  grantAmount?: number;

  // Remboursement
  repaymentYears?: number;
  repaymentMonths?: number;
  firstPaymentDate?: string;
  installmentsCount?: number;
  installmentAmount?: number;

  // Garant
  guarantorName?: string;
  guarantorNameAr?: string;
  guarantorCin?: string;
  guarantorPhone?: string;
  guarantorAddress?: string;
  guarantorAddressAr?: string;
  guarantorProfession?: string;
  guarantorEmployer?: string;
  guarantorEmployerAr?: string;
  guarantorRib?: string;
}

export interface Guarantor {
  fullName: string;
  cin: string;
  city: string;
  financings: FinancingRecord[];
}


export interface TableColumn {
  key: string;
  label: string;
  width?: string;
  type?: 'amount' | 'status' | 'action' | 'applicant' | 'repayment' | 'document' | 'documentActions';
  secondaryKey?: string;
  tertiaryKey?: string;
  statusKey?: string;
  sortable?: boolean;
}
