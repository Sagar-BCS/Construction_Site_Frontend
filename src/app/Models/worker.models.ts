export interface WorkerModel {
  workerId: number;
  fullName: string;
  age: number;
  phoneNumber: string;
  category: string;
  contractorName?: string;
  subcategoryName: string;
  isActive: boolean;
}

export interface CreateOrUpdateWorker {
  name: string;
  dateOfBirth: string; 
  phoneNumber: string;
  workerCategory: number; 
  idProofType?: string;
  idProofNumber?: string;
  bankAccountNumber?: string;
  bankIfscCode?: string;
  bankName?: string;
  contractorId?: number;
  subcategoryId?: number;
}

export interface WorkerDocument {
  documentId: number;
  documentType: string;
  fileName: string;
}

export interface Subcategory {
  subcategoryId: number;
  subcategoryName: string;
}

export interface WorkerAssignment {
  workerId: number;
  fullName: string;
  category: string;
  subcategoryName?: string;
}

export interface SiteWorkerAssignments {
  assignedWorkers: WorkerAssignment[];
  availableWorkers: WorkerAssignment[];
}