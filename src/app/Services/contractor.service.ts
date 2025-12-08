import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Contractor, CreateContractor } from '../Models/contractor.models';

@Injectable({
  providedIn: 'root'
})
export class ContractorService {

  private apiUrl = environment.apiUrl + 'contractors';

  constructor(private http: HttpClient) { }

  getContractors(): Observable<Contractor[]> {
    return this.http.get<Contractor[]>(this.apiUrl);
  }

  createContractor(contractor: CreateContractor): Observable<void> {
    return this.http.post<void>(this.apiUrl, contractor);
  }

  updateContractor(id: number, contractor: CreateContractor): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, contractor);
  }

  deleteContractor(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
