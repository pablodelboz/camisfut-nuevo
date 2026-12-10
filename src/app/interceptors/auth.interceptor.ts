import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

// Interceptor: antes de cada petición al backend le añade el token del usuario.
// Si el backend contesta que el token ya no vale, cierra la sesión.
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  // En el servidor (SSR) no existe localStorage, por eso lo comprobamos
  let token: string | null = null;
  if (typeof localStorage !== 'undefined') {
    token = localStorage.getItem('token');
  }

  if (token) {
    req = req.clone({ setHeaders: { Authorization: 'Bearer ' + token } });
  }

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      console.error('Error en la petición', req.method, req.url, error.status);

      // 401 o 403 con token: el token ha caducado o no es válido, cerramos la sesión
      if (token && (error.status == 401 || error.status == 403)) {
        auth.logout();
        router.navigate(['/login']);
      }
      // Pasamos el error al componente para que muestre su mensaje
      return throwError(() => error);
    }),
  );
};
