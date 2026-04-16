import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // APIs publicas usadas en desarrollo no requieren autenticacion.
  if (
    req.url.startsWith('https://fakestoreapi.com') ||
    req.url.startsWith('https://dummyjson.com')
  ) {
    return next(req);
  }

  const authReq = req.clone({
    setHeaders: { Authorization: 'myToken' }
  });
  return next(authReq);
};
