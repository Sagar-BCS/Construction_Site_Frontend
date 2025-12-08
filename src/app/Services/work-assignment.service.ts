import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { CreateAssignment, CreateLog, WorkAssignment } from '../Models/workAssignment.models';




@Injectable({
  providedIn: 'root'
})
export class WorkAssignmentService {

  private apiUrl = environment.apiUrl + 'workassignments';

  constructor(private http: HttpClient) { }

  getAssignments(siteId: number, date: string): Observable<WorkAssignment[]> {
    const params = new HttpParams().set('date', date);
    return this.http.get<WorkAssignment[]>(`${this.apiUrl}/site/${siteId}`, { params });
  }

  createAssignment(assignment: CreateAssignment): Observable<WorkAssignment> {
    return this.http.post<WorkAssignment>(this.apiUrl, assignment);
  }

  updateStatus(assignmentId: number, status: string): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${assignmentId}/status`, { status });
  }
  addProgressLog(assignmentId: number, log: CreateLog): Observable<any> {
    return this.http.post(`${this.apiUrl}/${assignmentId}/progress`, log);
  }

  getAssignmentsByRange(siteId: number, startDate: string, endDate: string): Observable<WorkAssignment[]> {
    const params = new HttpParams()
      .set('startDate', startDate)
      .set('endDate', endDate);
    return this.http.get<WorkAssignment[]>(`${this.apiUrl}/site/${siteId}/range`, { params })
    .pipe(tap(data => console.log('Fetched assignments for range:', data)));
  }
}
