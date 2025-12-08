
export interface MachineryType {
  machineryTypeID: number;
  typeName: string;
}


export interface MachineryDetail {
  machineryID: number;
  machineryNumber: string;
  machineryTypeID: number;
  machineryTypeName: string;
  ownershipType: 'Our' | 'Rental';
  usageType: 'HoursBased' | 'DayBased';
  status: 'Active' | 'Inactive' | 'Under Maintenance';
  driverName?: string;
  inProgressSessionId?: number;

  // Own
  engineNumber?: string;
  chassisNumber?: string;
  rcBookNumber?: string;
  registrationDate?: string;
  insuranceProvider?: string;
  insuranceExpiryDate?: string;
  pucExpiryDate?: string;
  taxPaidTill?: string;

  // Rental
  ownerName?: string;
  ownerPhoneNumber?: string;
}


export interface CreateOrUpdateMachinery {
  machineryNumber: string;
  machineryTypeID: number;
  ownershipType: 0 | 1; // 0 - Our, 1 - Rental
  usageType: 0 | 1;     // 0 - HoursBased, 1 - DayBased
  status: string;
  driverName?: string;

  // Own
  engineNumber?: string;
  chassisNumber?: string;
  rcBookNumber?: string;
  registrationDate?: string | null;
  insuranceProvider?: string;
  insuranceExpiryDate?: string | null;
  pucExpiryDate?: string | null;
  taxPaidTill?: string | null;

  // Rental
  ownerName?: string;
  ownerPhoneNumber?: string;
}



export interface InProgressSession {
  sessionID: number;
  startTime: string;
  startReading: number;
  operatorName: string;
  siteName: string;
}