
export interface BeneficiaryDetailsData {
  cin: string;
  cinDeliveryDate: string;
  cinDeliveryPlace: string;

  lastNameFr: string;
  lastNameAr: string;
  firstNameFr: string;
  firstNameAr: string;

  sex: string;
  birthDate: string;
  phone: string;
  email: string;

  addressFr: string;
  addressAr: string;
  governorate: string;
  delegation: string;
  locality: string;

  handicap: string;
  educationLevel: string;
  socialCoverage: string;

  spouseLastNameFr: string;
  spouseLastNameAr: string;
  spouseFirstNameFr: string;
  spouseFirstNameAr: string;
  spouseCin: string;
  spouseBirthDate: string;
  spousePhone: string;
  spouseProfessionFr: string;
  spouseProfessionAr: string;

  observationFr: string;
  observationAr: string;
  riskConsultationDate: string;
  riskResult: string;
}

export interface BeneficiaryDossier {
  id: number;
  reference: string;
  project: string;
  campaign: string;
  amount: number;
  status: string;
}
