import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MasterStockItem, SiteStock, StockRequest, CreateStockRequest, SiteSupervisor } from '../Models/stocks.models';

@Injectable({
  providedIn: 'root'
})
export class StockService {

  constructor(private http: HttpClient) { }

  getSiteFromSupervisor(): Observable<SiteSupervisor> {
    return this.http.get<SiteSupervisor>(`${environment.apiUrl}Stock/supervisor`);
  }
  getMasterStockList(): Observable<MasterStockItem[]> {
    return this.http.get<MasterStockItem[]>(`${environment.apiUrl}Stock/masterlist`);
  }

  getStockForSite(siteId: number): Observable<SiteStock[]> {
    return this.http.get<SiteStock[]>(`${environment.apiUrl}Stock/site/${siteId}`);
  }

  getStockRequests(siteId: number): Observable<StockRequest[]> {
    return this.http.get<StockRequest[]>(`${environment.apiUrl}Stock/requests/site/${siteId}`);
  }

  createStockRequest( request: CreateStockRequest): Observable<any> {
    return this.http.post(`${environment.apiUrl}Stock/request/user`, request);
  }
}
