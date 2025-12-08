import { HttpInterceptorFn } from '@angular/common/http';
import { TokenService } from '../Services/token.service';
import { inject } from '@angular/core';
import { Router } from '@angular/router';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {

  const tokenService = inject(TokenService);
  const router = inject(Router);
  const token = tokenService.getToken();
  if (token) {
    if (tokenService.isTokenExpired()) {
        tokenService.removeToken();
        router.navigate(['/login']);
      }
    const authReq = req.clone({
      
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    return next(authReq);
  }

  
  return next(req);
};
