import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { InProgressSession } from '../Models/machinery.models';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class MachineryService {
  private apiUrl = environment.apiUrl + 'MachineryLogs';
  constructor(private http: HttpClient) { }

  getInProgressSession(machineryId: number): Observable<InProgressSession | null> {
    return this.http.get<InProgressSession | null>(`${this.apiUrl}/logs/inprogress/${machineryId}`);
  }

  startSession(machineryId: number, data: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}/logs/start/${machineryId}`, data);
  }

  endSession(sessionId: number, data: FormData): Observable<any> {
    return this.http.put(`${this.apiUrl}/logs/end/${sessionId}`, data);
  }

  
}
