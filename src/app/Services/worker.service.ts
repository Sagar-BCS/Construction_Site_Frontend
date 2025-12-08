import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, of, tap } from 'rxjs';
import { CreateOrUpdateWorker, Subcategory, WorkerDocument, WorkerModel } from '../Models/worker.models';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class WorkerService {

  private apiUrl = environment.apiUrl + 'workers';

  private subCategoryApiUrl = this.apiUrl + '/subcategories';
  private cache = new Map<number, Subcategory>();

  constructor(private http: HttpClient) { }

  getWorkers(): Observable<WorkerModel[]> {
    return this.http.get<WorkerModel[]>(this.apiUrl);
      // .pipe(tap(res => console.log(res)));
  }

  createWorker(worker: CreateOrUpdateWorker): Observable<void> {
    return this.http.post<void>(this.apiUrl, worker);
  }


  getWorkerById(id: number): Observable<CreateOrUpdateWorker> {
    return this.http.get<CreateOrUpdateWorker>(`${this.apiUrl}/${id}`);
  }

  updateWorker(id: number, worker: CreateOrUpdateWorker): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, worker);
  }

  deleteWorker(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getDocuments(workerId: number): Observable<WorkerDocument[]> {
    return this.http.get<WorkerDocument[]>(`${this.apiUrl}/${workerId}/documents`);
  }

  uploadDocument(workerId: number, formData: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}/${workerId}/documents`, formData);
  }
  downloadDocument(documentId: number): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/documents/${documentId}`, { responseType: 'blob' });
  }

  deleteDocument(documentId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/documents/${documentId}`);
  }

  getWorkersBySite(siteId: number): Observable<Worker[]> {
    return this.http.get<Worker[]>(`${this.apiUrl}/${siteId}/workers`);
  }
  searchSubcategories(term: string): Observable<Subcategory[]> {
    if (!term.trim()) {
      return of([]);
    }
    const params = new HttpParams().set('term', term);
    return this.http.get<Subcategory[]>(`${this.subCategoryApiUrl}/search`, { params }).pipe(
      // tap(res => console.log('Search results:', res))
    );
  }

  getSubcategoryById(id: number): Observable<Subcategory | null> {
    if (this.cache.has(id)) {
      return of(this.cache.get(id) || null);
    }
    return this.http.get<Subcategory>(`${this.subCategoryApiUrl}/${id}`).pipe(
      map(subcategory => {
        this.cache.set(id, subcategory);
        return subcategory;
      }),
      // tap(res => console.log('Get by ID result:', res))
    );
  }

  findOrCreateSubcategory(name: string): Observable<Subcategory> {
    const payload = { subcategoryName: name };
    console.log('FindOrCreate payload:', payload);
    return this.http.post<Subcategory>(`${this.subCategoryApiUrl}/find-or-create`, payload).pipe(
      // tap(res => console.log('FindOrCreate result:', res))
    );
  }
}
