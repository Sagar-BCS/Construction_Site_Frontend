export interface UserDetail {
  id: string;
  fullName: string;
  
  email: string;
  role: string;
  status: string;
  siteIds: number[];
  siteNames: string[];
}



export interface Site {
  siteId: number;
  siteName: string;
}
export interface UserForm {
  id?: string; 
  fullName: string;
  gender: string | null;
  contactNumber: string;
  emergencyContact: string | null;
  email: string;
  role: string;
  dob: string | null; 
  address: string | null;
  joiningDate: string | null;
  aadharNumber: string | null;
  panNumber: string | null;
  bloodGroup: string | null;
  licenseNumber: string | null;
  licenseValidity: string | null;
  drivingExperience: number | null;
  remarks: string | null;
  status: string;
}