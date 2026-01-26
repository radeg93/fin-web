import { inject } from '@angular/core';
import { Router, CanActivateFn, UrlTree, ActivatedRouteSnapshot } from '@angular/router';
import { toObservable } from '@angular/core/rxjs-interop';
import { filter, take, map, Observable, timeout, catchError, of } from 'rxjs';
import { AuthStore } from '../services/auth.store';

export const guestGuard: CanActivateFn = (
  route: ActivatedRouteSnapshot
): boolean | UrlTree | Observable<boolean | UrlTree> => {
  const router = inject(Router);
  const authStore = inject(AuthStore);

  // If we're coming from a session-expired redirect, allow immediately
  const sessionExpired = route.queryParams['reason'] === 'session-expired';
  if (sessionExpired) {
    return true;
  }

  // If already authenticated, redirect to dashboard immediately
  if (authStore.isAuthenticated()) {
    return router.createUrlTree(['/dashboard']);
  }

  // If not loading and not authenticated, trigger status check
  if (!authStore.isLoading() && !authStore.isAuthenticated()) {
    authStore.checkAuthStatus(undefined);
  }

  // Wait for auth status to load, then check authentication
  return toObservable(authStore.isLoading).pipe(
    // Wait until loading is complete
    filter((isLoading) => !isLoading),
    take(1),
    // Add timeout to prevent hanging
    timeout(5000),
    map(() => {
      const isAuthenticated = authStore.isAuthenticated();
      if (isAuthenticated) {
        return router.createUrlTree(['/dashboard']);
      }
      return true;
    }),
    catchError(() => {
      // On timeout or error, allow access to login page
      return of(true);
    })
  );
};
