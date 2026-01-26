import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthStore } from '../services/auth.store';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const authStore = inject(AuthStore);

  // Add withCredentials to all requests to enable cookie handling
  // This is required for both sending cookies (authenticated routes)
  // and receiving/storing cookies (login/register responses)
  const authReq = req.clone({ withCredentials: true });

  // Identify auth endpoints that should be ignored by the interceptor
  const isAuthEndpoint = req.url.includes('/auth/login') ||
                         req.url.includes('/auth/register') ||
                         req.url.includes('/auth/status') ||
                         req.url.includes('/auth/logout');

  // Handle the request and catch errors
  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      // Handle 401 Unauthorized errors only for non-auth endpoints
      if (error.status === 401 && !isAuthEndpoint) {
        console.warn('Auth Interceptor: 401 Unauthorized - Session expired or invalid');

        // Clear auth state immediately
        authStore.clearAuthState();

        // Only redirect if not already on an auth page
        if (!router.url.startsWith('/auth')) {
          const returnUrl = router.url;
          router.navigate(['/auth/login'], {
            queryParams: { returnUrl, reason: 'session-expired' },
          });
        }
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
