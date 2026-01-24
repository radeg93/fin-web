import { inject } from '@angular/core';
import { Router, CanActivateFn, UrlTree } from '@angular/router';

import { catchError, map, Observable, of } from 'rxjs';
import { AuthHttpService } from '../services/auth-http.service';

export const authGuard: CanActivateFn = (
  state
): boolean | UrlTree | Observable<boolean | UrlTree> => {
  const router = inject(Router);
  const authHttpService = inject(AuthHttpService);
  return authHttpService.getStatus().pipe(
    map((status) => {
      if (status.authenticated) {
        return true;
      } else {
        return router.createUrlTree(['/auth/login'], {
          queryParams: { returnUrl: state.url },
        });
      }
    }),
    catchError(() => {
      return of(
        router.createUrlTree(['/auth/login'], {
          queryParams: { returnUrl: state.url },
        })
      );
    })
  );
};
