import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { TokenService } from './token.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private tokenService = inject(TokenService);
  constructor() { }
  private currentUser: string = '';
  private Role: string = '';

  loginUser(loginInfo: Array<string>): Observable<any> {
    return this.http.post(
      environment.apiUrl + "Login/email",
      {
        Email: loginInfo[0],
        Password: loginInfo[1]
      },
      {
        responseType: 'text'
      }
    ).pipe(
      tap((response: any) => {
        // console.log(response);
        // this.currentUser = JSON.parse(response).firstName;

        this.tokenService.saveToken(JSON.parse(response).token);


        // this.Role = JSON.parse(response).role;
        // localStorage.setItem('currentUser', JSON.parse(response).firstName);
        // localStorage.setItem('role', JSON.parse(response).role);
        // localStorage.setItem('userId', JSON.parse(response).userId);
      }));
  }
  isLoggedIn(): boolean {
    return this.tokenService.isLoggedIn();
  }
  logOut(): void {
    this.tokenService.removeToken();
  }
}
