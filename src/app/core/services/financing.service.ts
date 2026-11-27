
import { Injectable } from '@angular/core';
import { Applicant, Guarantor } from '../models/financing.model';

const APPLICANTS: Applicant[] = [

  // DEMANDEUR 1 : SALMA GHARBI
  {
    fullName: 'Salma Gharbi',
    firstName: 'Salma',
    lastName: 'Gharbi',
    firstNameAr: 'سلمى الغربي',
    lastNameAr: '',
    cin: '11740682',
    sex: 'Féminin',
    birthDate: '1991-03-14',
    phone: '+216 27 560 842',
    email: 'salma.gharbi@example.com',

    governorate: 'Sfax',
    delegation: 'Sakiet Ezzit',
    locality: 'Chihia',
    address: '18 rue des Jasmins, 3021 Sakiet Ezzit',
    addressAr: '18 نهج الياسمين، 3021 ساقية الزيت',

    dossier: 'DEM-2026-342',

    campaign: 'Artisanat 2026',
    projectTitle: 'Atelier de tissage',
    projectTitleAr: 'ورشة نسيج',
    activitySector: 'Artisanat',
    activitySectorAr: 'الصناعات التقليدية',
    specialty: 'Tissage traditionnel',
    specialtyAr: 'النسيج التقليدي ومواد الزينة',
    experience: '8 ans d’expérience',
    experienceAr: 'النسيج اليدوي، خبرة 8 سنوات',
    equipment: 'Deux métiers à tisser et matériel de finition',
    equipmentAr: 'نولان للنسيج ومعدات التشطيب',
    expectedJobs: 2,
    workshopSurface: '45 m²',

    allocatedAmount: 12000,
    financingLine: 'Hybride',
    interestRate: '0 %',
    refundableAmount: 8400,
    grantAmount: 3600,

    repaymentYears: 2,
    repaymentMonths: 0,
    firstPaymentDate: '2026-05-01',
    installmentsCount: 24,
    installmentAmount: 350,

    guarantorName: 'Youssef Gharbi',
    guarantorNameAr: 'يوسف الغربي',
    guarantorCin: '08361495',
    guarantorPhone: '+216 98 430 715',
    guarantorAddress: '42 avenue de la Liberté, 3021 Sakiet Ezzit',
    guarantorAddressAr: '42 شارع الحرية، 3021 ساقية الزيت',
    guarantorProfession: 'Technicien de maintenance',
    guarantorEmployer: 'Société des équipements du Sahel',
    guarantorRib: '10 001 1234567890123 45',

    financings: [
      {
        id: 1,
        project: 'Atelier de tissage',
        reference: 'FIN-2026-342',
        source: 'BTS / UTSS + Fonds UTSS',
        amount: 12000,
        status: 'Suivi',
        date: '20/04/2026',
      },
    ],
  },

  // DEMANDEUR 2 : AHMED BEN ALI
  {
    fullName: 'Ahmed Ben Ali',
    firstName: 'Ahmed',
    lastName: 'Ben Ali',
    cin: '07421863',
    governorate: 'Tunis',
    delegation: 'Tunis Médina',
    phone: '+216 22 184 630',
    dossier: 'DEM-2026-184',

    financings: [
      {
        id: 2,
        project: 'Atelier de menuiserie',
        reference: 'FIN-2026-184',
        source: 'BTS / UTSS',
        amount: 12000,
        status: 'Accordé',
        date: '10/10/2026',
      },
      {
        id: 3,
        project: "Extension de l'atelier",
        reference: 'FIN-2026-231',
        source: 'Fonds UTSS',
        amount: 5000,
        status: 'En attente',
        date: '08/10/2026',
      },
      {
        id: 4,
        project: 'Équipement artisanal',
        reference: 'FIN-2025-096',
        source: 'BTS / UTSS',
        amount: 8000,
        status: 'Clôturé',
        date: '15/06/2025',
      },
    ],
  },
];

const GUARANTORS: Guarantor[] = [
  {
    fullName: 'Mohamed Ben Salah',
    cin: '05689214',
    city: 'Tunis',
    financings: [
      {
        id: 1,
        project: 'Atelier de menuiserie',
        reference: 'FIN-2026-184',
        source: 'BTS / UTSS',
        amount: 12000,
        status: 'Accordé',
        date: '10/10/2026',
      },
      {
        id: 2,
        project: 'Couture et retouches',
        reference: 'FIN-2026-209',
        source: 'Fonds UTSS',
        amount: 6000,
        status: 'Accordé',
        date: '12/09/2026',
      },
    ],
  },
];

@Injectable({
  providedIn: 'root',
})
export class FinancingService {

  getApplicants(): Applicant[] {
    return APPLICANTS;
  }

  searchApplicant(cin: string): Applicant | null {
    return APPLICANTS.find(
      item => item.cin.trim() === cin.trim()
    ) ?? null;
  }

  searchGuarantor(cin: string): Guarantor | null {
    return GUARANTORS.find(
      item => item.cin.trim() === cin.trim()
    ) ?? null;
  }
}
