import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const token = authService.getToken();

  // Debug: verificar token
  if (req.url.includes('/users')) {
    const user = authService.currentUser();
    console.log('🔍 Auth Interceptor Debug:', {
      url: req.url,
      hasToken: !!token,
      tokenPreview: token ? `${token.substring(0, 20)}...` : 'NO TOKEN',
      currentUser: user,
      userRole: user?.role,
      userId: user?.id,
      userName: user?.name,
      headers: req.headers.keys()
    });
  }

  if (token) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      // Debug de errores
      if (req.url.includes('/users')) {
        console.error('❌ Auth Error:', {
          status: error.status,
          message: error.message,
          error: error.error
        });
      }
      
      // Si el token expiró o es inválido, limpiar sesión y redirigir al login
      if (error.status === 401 && token) {
        authService.logout();
        router.navigate(['/login']);
      }
      return throwError(() => error);
    })
  );
};
