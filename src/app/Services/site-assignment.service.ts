import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { SiteAssignments } from '../Models/site.models';
import { environment } from '../../environments/environment';
import { SiteWorkerAssignments } from '../Models/worker.models';

@Injectable({
  providedIn: 'root'
})
export class SiteAssignmentService {

  private apiUrl = environment.apiUrl+'SiteAssignments';
  constructor(private http: HttpClient) { }

  getAssignments(siteId: number): Observable<SiteAssignments> {
    return this.http.get<SiteAssignments>(`${this.apiUrl}/${siteId}`);
  }

  updateAssignments(siteId: number, assignedUserIds: string[]): Observable<any> {
    return this.http.put(`${this.apiUrl}/${siteId}`, { assignedUserIds });
  }

  getAssignmentsForWorker(siteId: number): Observable<SiteWorkerAssignments> {
    return this.http.get<SiteWorkerAssignments>(`${this.apiUrl}/worker/${siteId}`);
  }

  updateAssignmentsForWorker(siteId: number, assignedWorkerIds: number[]): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/worker/${siteId}`, assignedWorkerIds);
  }
}
