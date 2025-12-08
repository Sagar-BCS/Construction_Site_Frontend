import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Task, CreateTask } from '../Models/task.models';



@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private apiUrl = environment.apiUrl + 'tasks';
  constructor(private http: HttpClient) { }

  getTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(this.apiUrl);
  }

  createTask(task: CreateTask): Observable<void> {
    return this.http.post<void>(this.apiUrl, task);
  }

  updateTask(id: number, task: CreateTask): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, task);
  }

  deleteTask(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
  getTasksByDuration(durationType: 'Daily' | 'Weekly'): Observable<Task[]> {
    const params = new HttpParams().set('durationType', durationType);
    return this.http.get<Task[]>(this.apiUrl, { params });
  }
}
