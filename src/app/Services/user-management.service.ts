import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { UserDetail,  UserForm } from '../Models/userManagement.models';

@Injectable({
  providedIn: 'root'
})
export class MemberManagementService {
  userApiUrl = environment.apiUrl+'UserManagement';
  constructor(private http: HttpClient) { }

  getAllUsers(): Observable<UserDetail[]> {
    return this.http.get<UserDetail[]>(`${this.userApiUrl}/GetAllUsers`);
    // .pipe(tap(user =>{console.log(user);
    // }));
  }

  getUserById(id: string): Observable<UserForm> {
    return this.http.get<UserForm>(`${this.userApiUrl}/GetUser/${id}`);
  }
  
  createUser(user: FormData): Observable<any> {
    return this.http.post(`${this.userApiUrl}/CreateUser`, user);
  }

  
  updateUser(id: string, user: FormData): Observable<any> {
    
    return this.http.post(`${this.userApiUrl}/UpdateUser/${id}`, user);
  }

}
