import { inject } from '@angular/core';
import { patchState, signalStore, withMethods, withProps, withState } from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { tapResponse } from '@ngrx/operators';
import { AuthHttpService } from './auth-http.service';
import { AuthUser, LoginCredentials, RegisterData } from '../models/auth.models';
import { pipe, switchMap, tap } from 'rxjs';
import { Router } from '@angular/router';
import { CoreStore } from '@core/core.store';
import { withDevtools } from '@angular-architects/ngrx-toolkit';

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
};

export const AuthStore = signalStore(
  { providedIn: 'root' },
  withDevtools('AuthStore'),
  withState(initialState),

  withProps(() => ({
    _authHttpService: inject(AuthHttpService),
    _router: inject(Router),
    _coreStore: inject(CoreStore),
  })),

  withMethods((store) => ({
    checkAuthStatus: rxMethod<void>(
      pipe(
        tap(() => patchState(store, { isLoading: true })),
        switchMap(() =>
          store._authHttpService.getStatus().pipe(
            tapResponse({
              next: (status) => {
                patchState(store, {
                  isAuthenticated: status.authenticated,
                  user: status.user,
                  isLoading: false,
                });
                // Only load core data if authenticated
                if (status.authenticated) {
                  store._coreStore.loadResources(undefined);
                }
              },
              error: () => {
                patchState(store, {
                  user: null,
                  isAuthenticated: false,
                  isLoading: false,
                });
              },
            }),
          ),
        ),
      ),
    ),

    login: rxMethod<LoginCredentials>(
      pipe(
        tap(() => patchState(store, { isLoading: true })),
        switchMap((credentials) => {
          return store._authHttpService.login(credentials).pipe(
            tapResponse({
              next: (user) => {
                patchState(store, { user, isLoading: false, isAuthenticated: true });
                store._coreStore.loadResources(undefined);
                store._router.navigate(['/dashboard']);
              },
              error: () => patchState(store, { isLoading: false }),
            }),
          );
        }),
      ),
    ),

    register: rxMethod<RegisterData>(
      pipe(
        tap(() => patchState(store, { isLoading: true })),
        switchMap((data) => store._authHttpService.register(data)),
      ),
    ),

    logout: rxMethod<void>(
      pipe(
        switchMap(() =>
          store._authHttpService.logout().pipe(
            tapResponse({
              next: () => {
                patchState(store, { user: null, isAuthenticated: false, isLoading: false });
                store._router.navigate(['/auth/login']);
              },
              error: () => patchState(store, { isLoading: false }),
            }),
          ),
        ),
      ),
    ),

    clearAuthState: () => {
      patchState(store, { user: null, isAuthenticated: false, isLoading: false });
    },
  })),
);
