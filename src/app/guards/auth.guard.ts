import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

// Solo deja entrar si hay un usuario con la sesión iniciada
export const authGuard: CanActivateFn = () => {
  // En el servidor (SSR) no sabemos si hay sesión, dejamos pasar y lo comprueba el navegador
  if (typeof localStorage === 'undefined') {
    return true;
  }

  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.sesion() != null) {
    return true;
  }
  // Si no hay sesión, le mandamos al login
  return router.createUrlTree(['/login']);
};

// Solo deja entrar si el usuario es administrador
export const adminGuard: CanActivateFn = () => {
  if (typeof localStorage === 'undefined') {
    return true;
  }

  const auth = inject(AuthService);
  const router = inject(Router);

  // puedeAdministrar() devuelve true en Administrador y false en Cliente (polimorfismo)
  if (auth.sesion()?.puedeAdministrar()) {
    return true;
  }
  // Si no es admin, le mandamos al catálogo
  return router.createUrlTree(['/']);
};
