import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, catchError, throwError } from 'rxjs';
import { SnackBarService } from '../Services/snack-bar.service';
import { APP_ROUTES } from '../route.constants';


@Injectable()
export class GlobalErrorInterceptor implements HttpInterceptor {
  private readonly appRoute = APP_ROUTES;
  constructor(
    private snackBarService: SnackBarService, // <-- Inject your service
    private router: Router
  ) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage = 'An unknown error occurred!';

        if (error.status === 0 || error.error instanceof ErrorEvent) {
          errorMessage = 'A network error occurred. Please check your connection.';
        } else {
          switch (error.status) {
            case 401: 
              errorMessage = 'Your session has expired. Please log in again.';
              // this.router.navigate([this.appRoute.LOGIN]);
              break;
            case 403: 
              errorMessage = "You don't have permission to perform this action.";
              break;
            case 404: 
              errorMessage = "The requested resource was not found on the server.";
              break;
            case 400: 
            case 409: 
              errorMessage = error.error?.message || 'There was a problem with your request.';
              break;
            case 500: 
              errorMessage = 'A server error occurred. Our team has been notified. Please try again later.';
              break;
            default:
              errorMessage = `Error ${error.status}: An unexpected error occurred.`;
          }
        }
        
        
        this.snackBarService.showError(errorMessage);
        
        
        return throwError(() => error);
      })
    );
  }
}
