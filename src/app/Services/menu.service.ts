import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { Observable, pipe, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { MenuItem } from '../Models/menu.models';

@Injectable({
  providedIn: 'root'
})
export class MenuService {

  constructor(private http: HttpClient) { }
  menuUrl = environment.apiUrl + 'Menu';

  getMenuItems(): Observable<MenuItem[]> {

    return this.http.get<MenuItem[]>(this.menuUrl);
  }
}
