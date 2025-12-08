export interface MachineryReportFilters {
  year: number;
  month: number;
  siteId?: number;
  machineryId?: number;
}

export interface MachineryUsageEntry {
  machineryNumber: string;
  ownershipType: string;

  ownerName: string;
  totalHoursUsed: number;
  totalDaysUsed: number;
  totalDieselFilled: number;
  startReadingOfMonth: number;
  endReadingOfMonth: number;
}

export interface ReportSummary {
  grandTotalHours: number;
  grandTotalDays: number;
  grandTotalDiesel: number;
}

export interface MachineryUsageReport {
  reportTitle: string;
  entries: MachineryUsageEntry[];
  summary: ReportSummary;
}