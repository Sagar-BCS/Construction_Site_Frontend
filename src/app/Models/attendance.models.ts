
export interface ChartDataItem {
  label: string;
  value: number;
}


export interface DailyDetail {
  date: string;
  entryTime: string;
  exitTime: string;
  scheduledHours: number;
  workedHours: number;
  overtimeHours: number;
}


export interface AggregateSummary {
  totalScheduledHours: number;
  totalWorkedHours: number;
  totalOvertimeHours: number;
  aggregatePercentage: number;
}


export interface AttendanceReport {
  searchCriteria: string;
  chartData: ChartDataItem[];
  dailyDetails: DailyDetail[];
  aggregateSummary: AggregateSummary;
}


export interface TodayPresence {
  siteId: number;
  presentCount: number;
  totalCount: number;
}

export interface ManagerSite {
  siteID: number;
  siteName: string;
}

export interface SitePresenceDetails {
  supervisors: TodayPresence;
  employees: TodayPresence;
}

export interface AdminSiteSummary {
  siteID: number;
  siteName: string;
  presentCount: number;
  totalCount: number;
}

export interface UserAttendanceDetail {
  userId: string;
  userName: string;
  status: 'Present' | 'Absent' | 'On Leave'; 
  entryTime: string;
  exitTime: string;
  workedHours: number;
  scheduledHours: number;
  attendancePercentage: number;
}
export interface AttendanceResponse {
  status: string;
  message: string;
  entryTime: string;
  exitTime: string;
}