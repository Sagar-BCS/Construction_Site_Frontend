export interface Contractor {
  contractorId: number;
  contractorName: string;
  company?: string;
  phoneNumber?: string;
}

export interface CreateContractor {
  contractorName: string;
  company?: string;
  phoneNumber?: string;
}