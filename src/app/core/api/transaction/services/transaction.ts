import { HttpClient, httpResource, HttpResourceRef } from '@angular/common/http';
import { inject, Injectable, Signal } from '@angular/core';
import { environment } from '@env/environment';
import { Observable } from 'rxjs';
import {
  TransactionEntity,
  CreateTransactionDto,
  defaultTransaction,
  UpdateTransactionDto,
} from '../models/transaction';
import { httpMutation, HttpMutationOptions } from '@angular-architects/ngrx-toolkit';

@Injectable({
  providedIn: 'root',
})
export class TransactionService {
  readonly #http = inject(HttpClient);
  readonly #apiBaseUrl = environment.apiBaseUrl;

  findAll(): Observable<TransactionEntity[]> {
    return this.#http.get<TransactionEntity[]>(`${this.#apiBaseUrl}/transaction`);
  }

  findOne(id: string): Observable<TransactionEntity> {
    return this.#http.get<TransactionEntity>(`${this.#apiBaseUrl}/transaction/${id}`);
  }

  create(transaction: CreateTransactionDto): Observable<TransactionEntity> {
    return this.#http.post<TransactionEntity>(`${this.#apiBaseUrl}/transaction`, transaction);
  }

  update(id: string, transaction: UpdateTransactionDto): Observable<TransactionEntity> {
    return this.#http.patch<TransactionEntity>(
      `${this.#apiBaseUrl}/transaction/${id}`,
      transaction
    );
  }

  delete(id: string): Observable<void> {
    return this.#http.delete<void>(`${this.#apiBaseUrl}/transaction/${id}`);
  }

  findAllResource(
    dateRange?: Signal<{ startDate?: string; endDate?: string } | undefined>
  ): HttpResourceRef<TransactionEntity[]> {
    return httpResource<TransactionEntity[]>(
      () => {
        const params = dateRange?.();
        let url = `${this.#apiBaseUrl}/transaction`;

        if (params?.startDate || params?.endDate) {
          const queryParams = new URLSearchParams();
          if (params.startDate) queryParams.append('startDate', params.startDate);
          if (params.endDate) queryParams.append('endDate', params.endDate);
          url += `?${queryParams.toString()}`;
        }

        return { method: 'GET', url };
      },
      {
        defaultValue: [],
      }
    );
  }

  findResourceById(id: Signal<number>): HttpResourceRef<TransactionEntity> {
    return httpResource<TransactionEntity>(
      () =>
        !id()
          ? undefined
          : {
              url: `${this.#apiBaseUrl}/transaction/${id()}`,
            },
      {
        defaultValue: defaultTransaction,
      }
    );
  }

  createMutation(options: Partial<HttpMutationOptions<CreateTransactionDto, TransactionEntity>>) {
    return httpMutation({
      ...options,
      request: (transaction) => ({
        url: `${this.#apiBaseUrl}/transaction`,
        method: 'POST',
        body: transaction,
      }),
    });
  }

  updateMutation(
    options: Partial<
      HttpMutationOptions<{ id: number; transaction: UpdateTransactionDto }, TransactionEntity>
    >
  ) {
    return httpMutation({
      ...options,
      request: (params) => ({
        url: `${this.#apiBaseUrl}/transaction/${params.id}`,
        method: 'PATCH',
        body: params.transaction,
      }),
    });
  }

  deleteMutation(options: Partial<HttpMutationOptions<number, TransactionEntity>>) {
    return httpMutation({
      ...options,
      request: (id) => ({
        url: `${this.#apiBaseUrl}/transaction/${id}`,
        method: 'DELETE',
      }),
    });
  }
}
