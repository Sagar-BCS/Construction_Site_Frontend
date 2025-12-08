
export interface SiteInformation {
  name: string;
  location: string; 
  supervisor: string;
  todayWork: string;
  googleMapsUrl: string; 
}


export interface WorkScheduleformat {
  date: string;
  timeFrom: string;
  timeTo: string;
}

export interface WorkSchedule {
  yesterday: WorkScheduleformat;
  today: WorkScheduleformat;
  tomorrow: WorkScheduleformat;
}

export interface AttendanceRecord {
  date: string;
  entryTime: string;
  exitTime: string;
}
export interface NewSchedulePayload {
  scheduleDate: string;
  startTime: string;
  endTime: string;
}