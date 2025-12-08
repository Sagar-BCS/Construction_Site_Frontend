export interface SalarySlip {
    slipID: number;
    siteID: number;
    siteName: string;
    userID: string;
    userName: string;
    userRole: string;
    month: string;
    year: number;
    daysWork: number;
    salary: number;
    detailsUrl: string | null;
  }