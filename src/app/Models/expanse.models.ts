
export interface ExpenseView {
  expenseID: number;
  siteName: string;
  expenseName: string;
  details: string;
  paymentMethod: string;
  filePath: string | null;
  paymentProofPath: string | null;
  createdAt: Date;
  createdByUserID:string;
  createdByUserName: string;
  createdByUserRole: string; 
}


export interface AssignableSite {
    siteID: number;
    siteName: string;
}