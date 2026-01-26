import { HttpClient, httpResource, HttpResourceRef } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '@env/environment';
import { AuthState, AuthUser, LoginCredentials, RegisterData } from '../models/auth.models';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthHttpService {
  readonly #http = inject(HttpClient);
  readonly #apiBaseUrl = environment.apiBaseUrl;

  login(credentials: LoginCredentials): Observable<AuthUser> {
    return this.#http.post<AuthUser>(`${this.#apiBaseUrl}/auth/login`, credentials);
  }

  register(data: RegisterData): Observable<AuthUser> {
    return this.#http.post<AuthUser>(`${this.#apiBaseUrl}/auth/register`, data);
  }

  getProfile(): Observable<AuthUser> {
    return this.#http.get<AuthUser>(`${this.#apiBaseUrl}/auth/profile`);
  }

  getStatus(): Observable<AuthState> {
    return this.#http.get<AuthState>(`${this.#apiBaseUrl}/auth/status`);
  }

  logout(): Observable<void> {
    return this.#http.post<void>(`${this.#apiBaseUrl}/auth/logout`, {});
  }

  getStatusResource = (): HttpResourceRef<AuthState | undefined> => {
    return httpResource<AuthState>(() => `${this.#apiBaseUrl}/auth/status`, {
      defaultValue: undefined,
    });
  };
}
