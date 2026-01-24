import { HttpClient, httpResource, HttpResourceRef } from '@angular/common/http';
import { inject, Injectable, Signal } from '@angular/core';
import { environment } from '@env/environment';
import { Observable } from 'rxjs';
import { UserEntity, CreateUserDto, defaultUser, UpdateUserDto } from '../models/user';
import { httpMutation, HttpMutationOptions } from '@angular-architects/ngrx-toolkit';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  readonly #http = inject(HttpClient);
  readonly #apiBaseUrl = environment.apiBaseUrl;

  findAll(): Observable<UserEntity[]> {
    return this.#http.get<UserEntity[]>(`${this.#apiBaseUrl}/user`);
  }

  findOne(id: string): Observable<UserEntity> {
    return this.#http.get<UserEntity>(`${this.#apiBaseUrl}/user/${id}`);
  }

  create(user: CreateUserDto): Observable<UserEntity> {
    return this.#http.post<UserEntity>(`${this.#apiBaseUrl}/user`, user);
  }

  update(id: string, user: UpdateUserDto): Observable<UserEntity> {
    return this.#http.patch<UserEntity>(`${this.#apiBaseUrl}/user/${id}`, user);
  }

  delete(id: string): Observable<void> {
    return this.#http.delete<void>(`${this.#apiBaseUrl}/user/${id}`);
  }

  findAllResource(): HttpResourceRef<UserEntity[]> {
    return httpResource<UserEntity[]>(() => `${this.#apiBaseUrl}/user`, {
      defaultValue: [],
    });
  }

  findResourceById(id: Signal<number>): HttpResourceRef<UserEntity> {
    return httpResource<UserEntity>(
      () =>
        !id()
          ? undefined
          : {
              url: `${this.#apiBaseUrl}/user/${id()}`,
            },
      {
        defaultValue: defaultUser,
      }
    );
  }

  createMutation(options: Partial<HttpMutationOptions<CreateUserDto, UserEntity>>) {
    return httpMutation({
      ...options,
      request: (user) => ({
        url: `${this.#apiBaseUrl}/user`,
        method: 'POST',
        body: user,
      }),
    });
  }

  updateMutation(
    options: Partial<HttpMutationOptions<{ id: number; user: UpdateUserDto }, UserEntity>>
  ) {
    return httpMutation({
      ...options,
      request: (params) => ({
        url: `${this.#apiBaseUrl}/user/${params.id}`,
        method: 'PATCH',
        body: params.user,
      }),
    });
  }

  deleteMutation(options: Partial<HttpMutationOptions<number, UserEntity>>) {
    return httpMutation({
      ...options,
      request: (id) => ({
        url: `${this.#apiBaseUrl}/user/${id}`,
        method: 'DELETE',
      }),
    });
  }
}
