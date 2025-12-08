import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { Observable, tap } from 'rxjs';
import { AdminSiteSummary, AttendanceReport, AttendanceResponse, ManagerSite, SitePresenceDetails, TodayPresence, UserAttendanceDetail } from '../Models/attendance.models';
import { environment } from '../../environments/environment';


@Injectable({
    providedIn: 'root'
})
export class AttendanceService {
    private apiUrl = environment.apiUrl + 'attendance';
    constructor(private http: HttpClient) { }


    recordAttendance(type: 'entry' | 'exit'): Observable<AttendanceResponse> {
        const body = { attendanceType: type };
        return this.http.post<AttendanceResponse>(`${this.apiUrl}/for-entry-exit-time`, body);
            
    }

    getAttendanceReport(startDate: Date, endDate?: Date): Observable<AttendanceReport> {
        let params = new HttpParams().set('startDate', startDate.toISOString().split('T')[0]);
        if (endDate) {
            params = params.set('endDate', endDate.toISOString().split('T')[0]);
        }
        return this.http.get<AttendanceReport>(`${this.apiUrl}/my-report`, { params });
    }

    getTodaysPresenceForSupervisor(): Observable<TodayPresence> {
        return this.http.get<TodayPresence>(`${this.apiUrl}/today-presence/for-supervisor`);
    }

    getManagerSites(): Observable<ManagerSite[]> {
        return this.http.get<ManagerSite[]>(`${this.apiUrl}/sites/managed-by-manager`);
    }

    getSitePresenceDetails(siteId: number): Observable<SitePresenceDetails> {
        return this.http.get<SitePresenceDetails>(`${this.apiUrl}/site-details/for-manager/${siteId}`);
    }

    getAdminSummary(date: Date): Observable<AdminSiteSummary[]> {
        const dateString = date.toISOString().split('T')[0];
        // console.log(dateString);

        const params = new HttpParams().set('date', dateString);
        return this.http.get<AdminSiteSummary[]>(`${this.apiUrl}/summary/all-sites/for-admin-SuperAdmin`, { params });
            // .pipe(
            //     tap((response: any) => { console.log(response); }));
    }

    getSiteDailyDetails(siteId: number, role?: string): Observable<UserAttendanceDetail[]> {
        let params = new HttpParams();
        if (role) {
            params = params.set('role', role);
        }

        return this.http.get<UserAttendanceDetail[]>(`${this.apiUrl}/sites/${siteId}/users-daily-attendance-in-details`, { params });
    }
}
