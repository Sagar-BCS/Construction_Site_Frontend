import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { CreateOrUpdateMachinery, MachineryDetail, MachineryType } from '../Models/machinery.models';

@Injectable({
  providedIn: 'root'
})
export class VehicleService {
  private apiUrl = environment.apiUrl+'Machinery';
  

  constructor(private http: HttpClient) { }

  getVehicleTypes(): Observable<MachineryType[]> {
    return this.http.get<MachineryType[]>(`${this.apiUrl}/get-machinery-types`);
  }

  addVehicleType(typeName: string): Observable<MachineryType> {
    return this.http.post<MachineryType>(`${this.apiUrl}/add-machinery-types`, `"${typeName}"`, {
      headers: { 'Content-Type': 'application/json' }
    });
  }

  addVehicle(vehicle: CreateOrUpdateMachinery): Observable<any> {
    return this.http.post(`${this.apiUrl}/add-new-machinery`, vehicle);
  }
  getAllVehicles(): Observable<MachineryDetail[]> {
    return this.http.get<MachineryDetail[]>(this.apiUrl);
  }



  //machinary 
  getMachineryTypes(): Observable<MachineryType[]> {
    return this.http.get<MachineryType[]>(`${this.apiUrl}/get-machinery-types`);
  }

  addMachineryType(payload: { typeName: string }): Observable<MachineryType> {
    console.log(payload);
    
    return this.http.post<MachineryType>(`${this.apiUrl}/add-machinery-types`, payload);
  }
  

  getAllMachinery(numberFilter?: string, typeIdFilter?: number): Observable<MachineryDetail[]> {
    let params = new HttpParams();
    if (numberFilter) {
      params = params.set('number', numberFilter);
    }
    if (typeIdFilter) {
      params = params.set('typeId', typeIdFilter.toString());
    }
    // console.log(numberFilter,typeIdFilter);
    
    return this.http.get<MachineryDetail[]>(this.apiUrl, { params });
    // .pipe(tap(data => console.log(data)));
  }

  getMachineryById(id: number): Observable<CreateOrUpdateMachinery> {
    return this.http.get<CreateOrUpdateMachinery>(`${this.apiUrl}/${id}`);
  }


  addMachinery(machinery: CreateOrUpdateMachinery): Observable<any> {
    return this.http.post(`${this.apiUrl}/add-new-machinery`, machinery);
  }
  updateMachinery(id: number, machinery: CreateOrUpdateMachinery): Observable<any> {
    return this.http.put(`${this.apiUrl}/update/${id}`, machinery);
  }
  deleteMachinery(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
