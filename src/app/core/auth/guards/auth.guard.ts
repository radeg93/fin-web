import { inject } from '@angular/core';
import { Router, CanActivateFn, UrlTree, ActivatedRouteSnapshot } from '@angular/router';
import { toObservable } from '@angular/core/rxjs-interop';
import { filter, take, map, Observable, timeout, catchError, of } from 'rxjs';
import { AuthStore } from '../services/auth.store';

export const authGuard: CanActivateFn = (
  route: ActivatedRouteSnapshot,
  state
): boolean | UrlTree | Observable<boolean | UrlTree> => {
  const router = inject(Router);
  const authStore = inject(AuthStore);

  // If already authenticated, allow immediately
  if (authStore.isAuthenticated()) {
    return true;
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
        return true;
      }
      return router.createUrlTree(['/auth/login'], {
        queryParams: { returnUrl: state.url },
      });
    }),
    catchError(() => {
      // On timeout or error, redirect to login
      return of(router.createUrlTree(['/auth/login'], {
        queryParams: { returnUrl: state.url },
      }));
    })
  );
};
