
export enum Profession {
  CA = 'Chartered Accountant (CA)',
  CS = 'Company Secretary (CS)',
  CFA = 'Chartered Financial Analyst (CFA)',
  CMA = 'Cost and Management Accountant (CMA)',
  ADVOCATE = 'Legal Advocate',
  MBA = 'Business Consultant (MBA)',
  FINANCIAL_PLANNER = 'Financial Planner',
  TAX_CONSULTANT = 'Tax Consultant'
}

export interface Professional {
  id: string;
  name: string;
  profession: Profession;
  specialization: string;
  experience: number;
  city: string;
  rating: number;
  reviewsCount: number;
  consultationFee: number;
  imageUrl: string;
  bio: string;
  availability: string;
  contact: string;
}

export interface SearchFilters {
  query: string;
  city: string;
  profession: Profession | 'All';
}
