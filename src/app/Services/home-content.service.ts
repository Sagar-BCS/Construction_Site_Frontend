import { Injectable } from '@angular/core';
import { Observable, of, tap } from 'rxjs';
import { AttendanceRecord, NewSchedulePayload, SiteInformation, WorkSchedule } from '../Models/home.models';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})


export class HomeContentService {


  constructor(private http: HttpClient) { }
  getSiteInfo(): Observable<SiteInformation> {
    return this.http.get<SiteInformation>(`${environment.apiUrl}Home/siteinfo`);
  }


  getWorkSchedule(): Observable<WorkSchedule> {
    return this.http.get<WorkSchedule>(`${environment.apiUrl}Home/schedule`);
  }


  getAttendanceHistory(): Observable<AttendanceRecord[]> {
    return this.http.get<AttendanceRecord[]>(`${environment.apiUrl}Home/attendance`)
  }
  addWorkSchedule(payload: NewSchedulePayload): Observable<{ message: string }> {
    console.log(payload);
    
    return this.http.post<{ message: string }>(`${environment.apiUrl}Home/add-schedule`, payload);
  }
}
