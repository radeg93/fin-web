import { HttpClient, httpResource, HttpResourceRef } from '@angular/common/http';
import { inject, Injectable, Signal } from '@angular/core';
import { environment } from '@env/environment';
import { Observable } from 'rxjs';
import { BankEntity, CreateBankDto, defaultBank, UpdateBankDto } from '../models/bank';
import { httpMutation, HttpMutationOptions } from '@angular-architects/ngrx-toolkit';

@Injectable({
  providedIn: 'root',
})
export class BankService {
  readonly #http = inject(HttpClient);
  readonly #apiBaseUrl = environment.apiBaseUrl;

  findAll(): Observable<BankEntity[]> {
    return this.#http.get<BankEntity[]>(`${this.#apiBaseUrl}/bank`);
  }

  findOne(id: string): Observable<BankEntity> {
    return this.#http.get<BankEntity>(`${this.#apiBaseUrl}/bank/${id}`);
  }

  create(bank: CreateBankDto): Observable<BankEntity> {
    return this.#http.post<BankEntity>(`${this.#apiBaseUrl}/bank`, bank);
  }

  update(id: string, bank: UpdateBankDto): Observable<BankEntity> {
    return this.#http.patch<BankEntity>(`${this.#apiBaseUrl}/bank/${id}`, bank);
  }

  delete(id: string): Observable<void> {
    return this.#http.delete<void>(`${this.#apiBaseUrl}/bank/${id}`);
  }

  findAllResource(): HttpResourceRef<BankEntity[]> {
    return httpResource<BankEntity[]>(() => `${this.#apiBaseUrl}/bank`, {
      defaultValue: [],
    });
  }

  findResourceById(id: Signal<number>): HttpResourceRef<BankEntity> {
    return httpResource<BankEntity>(
      () =>
        !id()
          ? undefined
          : {
              url: `${this.#apiBaseUrl}/bank/${id()}`,
            },
      {
        defaultValue: defaultBank,
      }
    );
  }

  createMutation(options: Partial<HttpMutationOptions<CreateBankDto, BankEntity>>) {
    return httpMutation({
      ...options,
      request: (bank) => ({
        url: `${this.#apiBaseUrl}/bank`,
        method: 'POST',
        body: bank,
      }),
    });
  }

  updateMutation(
    options: Partial<HttpMutationOptions<{ id: number; bank: UpdateBankDto }, BankEntity>>
  ) {
    return httpMutation({
      ...options,
      request: (params) => ({
        url: `${this.#apiBaseUrl}/bank/${params.id}`,
        method: 'PATCH',
        body: params.bank,
      }),
    });
  }

  deleteMutation(options: Partial<HttpMutationOptions<number, BankEntity>>) {
    return httpMutation({
      ...options,
      request: (id) => ({
        url: `${this.#apiBaseUrl}/bank/${id}`,
        method: 'DELETE',
      }),
    });
  }
}
