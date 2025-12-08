import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { MachineryReportFilters, MachineryUsageReport } from '../Models/reports.models';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ReportService {

  private apiUrl = environment.apiUrl+'reports';

  constructor(private http: HttpClient) { }

  getMachineryUsageReport(filters: MachineryReportFilters): Observable<MachineryUsageReport | null> {
    let params = new HttpParams()
      .set('year', filters.year.toString())
      .set('month', filters.month.toString());
    
    if (filters.siteId) {
      params = params.set('siteId', filters.siteId.toString());
    }
    if (filters.machineryId) {
      params = params.set('machineryId', filters.machineryId.toString());
    }

    return this.http.get<MachineryUsageReport | null>(`${this.apiUrl}/machinery-usage`, { params });
  }
}
