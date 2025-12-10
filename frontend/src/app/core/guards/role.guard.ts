import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

export const roleGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const user = authService.currentUser();

  if (!user) {
    router.navigate(['/login']);
    return false;
  }

  // SUPERADMIN tiene acceso a todo
  if (user.role === 'superadmin') {
    return true;
  }

  // Obtener los roles permitidos de la ruta
  const allowedRoles = route.data['roles'] as Array<string>;

  if (!allowedRoles || allowedRoles.length === 0) {
    return true; // Si no hay restricción de roles, permitir acceso
  }

  // Verificar si el rol del usuario está en la lista de roles permitidos
  if (allowedRoles.includes(user.role)) {
    return true;
  }

  // Si es paciente intentando acceder a rutas de staff, redirigir a su perfil
  if (user.role === 'patient') {
    router.navigate(['/dashboard/my-profile']);
    return false;
  }

  // Para otros roles, redirigir al dashboard principal
  router.navigate(['/dashboard']);
  return false;
};
