import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { CreateUpdateSite, Site, SiteDetail, UserAssignableSite } from '../Models/site.models';

@Injectable({
  providedIn: 'root'
})
export class SiteService {

   private apiUrl = `${environment.apiUrl}Site`;

  constructor(private http: HttpClient) { }

  
  // getAllSites(): Observable<Site[]> {
  //   return this.http.get<Site[]>(this.apiUrl);
  // }

  getSites(): Observable<SiteDetail[]> {
    return this.http.get<SiteDetail[]>(this.apiUrl);
    // .pipe(tap(user =>{console.log(user)
    // }));
  }
  getAssignableSites(): Observable<UserAssignableSite[]> {
    return this.http.get<UserAssignableSite[]>(`${this.apiUrl}/my-assigned-sites`);
  }

  getSiteById(id: number): Observable<Site> {
    return this.http.get<Site>(`${this.apiUrl}/Site-By-Id/${id}`);
  }

  createSite(site: CreateUpdateSite): Observable<Site> {
    return this.http.post<Site>(this.apiUrl+'/add-new-site', site);
  }

  updateSite(id: number, site: CreateUpdateSite): Observable<any> {
    return this.http.put(`${this.apiUrl}/edit-site/${id}`, site);
  }

  toggleSiteStatus(id: number): Observable<any> {
    return this.http.patch(`${this.apiUrl}/delete-site/${id}`,null);
  }
}
