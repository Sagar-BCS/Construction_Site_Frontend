
export interface SiteDetail {
  siteID: number;
  siteName: string;
  location: string;
  supervisorName: string;
  isActive: boolean;
}

export interface CreateUpdateSite {
  siteName: string;
  location: string;
  googleMapsUrl?: string;
  supervisorID?: number;
  description?: string;
}

export interface Site extends CreateUpdateSite {
  siteID: number;
  latitude?: number;
  longitude?: number;
}

export interface UserAssignment {
  id: string;
  fullName: string;
  role: string;
  currentSiteName?: string;
}

export interface SiteAssignments {
  assignedUsers: UserAssignment[];
  availableUsers: UserAssignment[];
}

export interface UserAssignableSite {
  siteID: number;
  siteName: string;
}