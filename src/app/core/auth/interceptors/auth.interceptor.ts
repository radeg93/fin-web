import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);

  // Add withCredentials to all requests to enable cookie handling
  // This is required for both sending cookies (authenticated routes)
  // and receiving/storing cookies (login/register responses)
  const authReq = req.clone({ withCredentials: true });

  // Handle the request and catch errors
  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      // Handle 401 Unauthorized errors
      if (error.status === 401) {
        console.warn('Auth Interceptor: 401 Unauthorized - Session expired or invalid');

        // Redirect to login page with return URL
        const returnUrl = router.url;
        router.navigate(['/auth/login'], {
          queryParams: { returnUrl, reason: 'session-expired' },
        });
      }

      // Handle 403 Forbidden errors
      if (error.status === 403) {
        console.warn('Auth Interceptor: 403 Forbidden - Insufficient permissions');
        router.navigate(['/unauthorized']);
      }

      // Re-throw the error for further handling
      return throwError(() => error);
    })
  );
};
