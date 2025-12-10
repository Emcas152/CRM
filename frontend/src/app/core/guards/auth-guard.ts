import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    // Si el usuario es un paciente y está intentando acceder a /dashboard (raíz)
    const user = authService.currentUser();
    if (user?.role === 'patient' && state.url === '/dashboard') {
      router.navigate(['/dashboard/my-profile']);
      return false;
    }
    return true;
  }

  router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
  return false;
};
