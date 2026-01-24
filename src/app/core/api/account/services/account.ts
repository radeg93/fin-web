import { HttpClient, httpResource, HttpResourceRef } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '@env/environment';
import { Observable } from 'rxjs';
import {
  AccountEntity,
  CreateAccountDto,
  defaultAccount,
  UpdateAccountDto,
} from '../models/account';
import { httpMutation, HttpMutationOptions } from '@angular-architects/ngrx-toolkit';
import { Signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  readonly #http = inject(HttpClient);
  readonly #apiBaseUrl = environment.apiBaseUrl;

  findAll(): Observable<AccountEntity[]> {
    return this.#http.get<AccountEntity[]>(`${this.#apiBaseUrl}/account`);
  }

  findOne(id: string): Observable<AccountEntity> {
    return this.#http.get<AccountEntity>(`${this.#apiBaseUrl}/account/${id}`);
  }

  create(account: CreateAccountDto): Observable<AccountEntity> {
    return this.#http.post<AccountEntity>(`${this.#apiBaseUrl}/account`, account);
  }

  update(id: string, account: UpdateAccountDto): Observable<AccountEntity> {
    return this.#http.put<AccountEntity>(`${this.#apiBaseUrl}/account/${id}`, account);
  }

  delete(id: string): Observable<void> {
    return this.#http.delete<void>(`${this.#apiBaseUrl}/account/${id}`);
  }

  findAllResource(): HttpResourceRef<AccountEntity[]> {
    return httpResource<AccountEntity[]>(() => `${this.#apiBaseUrl}/account`, {
      defaultValue: [],
    });
  }

  findResourceById(id: Signal<number>): HttpResourceRef<AccountEntity> {
    return httpResource<AccountEntity>(
      () =>
        !id()
          ? undefined
          : {
              url: `${this.#apiBaseUrl}/account/${id()}`,
            },
      {
        defaultValue: defaultAccount,
      }
    );
  }

  createMutation(options: Partial<HttpMutationOptions<CreateAccountDto, AccountEntity>>) {
    return httpMutation({
      ...options,
      request: (account) => ({
        url: `${this.#apiBaseUrl}/account`,
        method: 'POST',
        body: account,
      }),
    });
  }

  updateMutation(
    options: Partial<HttpMutationOptions<{ id: number; account: UpdateAccountDto }, AccountEntity>>
  ) {
    return httpMutation({
      ...options,
      request: (params) => ({
        url: `${this.#apiBaseUrl}/account/${params.id}`,
        method: 'PATCH',
        body: params.account,
      }),
    });
  }

  deleteMutation(options: Partial<HttpMutationOptions<number, AccountEntity>>) {
    return httpMutation({
      ...options,
      request: (id) => ({
        url: `${this.#apiBaseUrl}/account/${id}`,
        method: 'DELETE',
      }),
    });
  }

  transferMoneyMutation(options: Partial<HttpMutationOptions<unknown, void>>) {
    return httpMutation({
      ...options,
      request: (transferMoney) => ({
        url: `${this.#apiBaseUrl}/account/transfer`,
        method: 'PATCH',
        body: transferMoney,
      }),
    });
  }
}
