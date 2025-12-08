import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { AssignableSite, ExpenseView } from '../Models/expanse.models';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ExpensesService {

  private apiUrl = `${environment.apiUrl}Expense`; 

  constructor(private http: HttpClient) { }

  getExpenses(): Observable<ExpenseView[]> {
    return this.http.get<ExpenseView[]>(`${this.apiUrl}/view`);
    // .pipe(
    //       tap((response: any) => {console.log(response);}));
  }

  
  getAssignableSites(): Observable<AssignableSite[]> {
      return this.http.get<AssignableSite[]>(`${this.apiUrl}/assignable-sites`);
  }

  
  createExpense( formData: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}/create`, formData);
  }
}
