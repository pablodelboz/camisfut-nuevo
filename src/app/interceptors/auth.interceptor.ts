import { HttpInterceptorFn } from '@angular/common/http';

// Interceptor: antes de cada petición al backend le añade el token del usuario
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // En el servidor (SSR) no existe localStorage, por eso lo comprobamos
  if (typeof localStorage !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token) {
      req = req.clone({ setHeaders: { Authorization: 'Bearer ' + token } });
    }
  }
  return next(req);
};
