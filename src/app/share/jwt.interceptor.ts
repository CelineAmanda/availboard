import {HttpInterceptorFn} from '@angular/common/http';


export const authInterceptor: HttpInterceptorFn = (req, next) => {
  console.log('interceptor')
  const token = localStorage.getItem('token');

  console.log(token)
  const cloned = req.clone({
    setHeaders: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'Pragma': 'no-cache',
      'Expires': '0'
    }
  });

  return next(cloned);
};

export class AuthInterceptor {
}
