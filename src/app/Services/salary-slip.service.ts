import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { SalarySlip } from '../Models/salarySlip.models';

@Injectable({
  providedIn: 'root'
})
export class SalarySlipService {

  constructor(private http: HttpClient) { }

  getSlipsForUser(): Observable<SalarySlip[]> {
    return this.http.get<SalarySlip[]>(`${environment.apiUrl}SalarySlip/getSlips`);
  }




  downloadPayslip(filePath: string): Observable<Blob> {
    const params = new HttpParams().set('filePath', filePath);

    return this.http.get(`${environment.apiUrl}Files/payslip`, {
      params: params,
      observe: "response",
      responseType: 'blob'
    }).pipe(
      map(response => response.body as Blob)
    );
  }
}
