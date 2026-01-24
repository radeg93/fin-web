import { HttpClient, httpResource, HttpResourceRef } from '@angular/common/http';
import { inject, Injectable, Signal } from '@angular/core';
import { environment } from '@env/environment';
import { Observable } from 'rxjs';
import {
  AssetTransactionEntity,
  CreateAssetTransactionDto,
  defaultAssetTransaction,
  UpdateAssetTransactionDto,
} from '../models/asset-transaction';
import { httpMutation, HttpMutationOptions } from '@angular-architects/ngrx-toolkit';

@Injectable({
  providedIn: 'root',
})
export class AssetTransactionService {
  readonly #http = inject(HttpClient);
  readonly #apiBaseUrl = environment.apiBaseUrl;

  findAll(): Observable<AssetTransactionEntity[]> {
    return this.#http.get<AssetTransactionEntity[]>(`${this.#apiBaseUrl}/asset-transaction`);
  }

  findOne(id: string): Observable<AssetTransactionEntity> {
    return this.#http.get<AssetTransactionEntity>(`${this.#apiBaseUrl}/asset-transaction/${id}`);
  }

  create(assetTransaction: CreateAssetTransactionDto): Observable<AssetTransactionEntity> {
    return this.#http.post<AssetTransactionEntity>(
      `${this.#apiBaseUrl}/asset-transaction`,
      assetTransaction
    );
  }

  update(
    id: string,
    assetTransaction: UpdateAssetTransactionDto
  ): Observable<AssetTransactionEntity> {
    return this.#http.patch<AssetTransactionEntity>(
      `${this.#apiBaseUrl}/asset-transaction/${id}`,
      assetTransaction
    );
  }

  delete(id: string): Observable<void> {
    return this.#http.delete<void>(`${this.#apiBaseUrl}/asset-transaction/${id}`);
  }

  findAllResource(): HttpResourceRef<AssetTransactionEntity[]> {
    return httpResource<AssetTransactionEntity[]>(() => `${this.#apiBaseUrl}/asset-transaction`, {
      defaultValue: [],
    });
  }

  findResourceById(id: Signal<number>): HttpResourceRef<AssetTransactionEntity> {
    return httpResource<AssetTransactionEntity>(
      () =>
        !id()
          ? undefined
          : {
              url: `${this.#apiBaseUrl}/asset-transaction/${id()}`,
            },
      {
        defaultValue: defaultAssetTransaction,
      }
    );
  }

  createMutation(
    options: Partial<HttpMutationOptions<CreateAssetTransactionDto, AssetTransactionEntity>>
  ) {
    return httpMutation({
      ...options,
      request: (assetTransaction) => ({
        url: `${this.#apiBaseUrl}/asset-transaction`,
        method: 'POST',
        body: assetTransaction,
      }),
    });
  }

  updateMutation(
    options: Partial<
      HttpMutationOptions<
        { id: number; assetTransaction: UpdateAssetTransactionDto },
        AssetTransactionEntity
      >
    >
  ) {
    return httpMutation({
      ...options,
      request: (params) => ({
        url: `${this.#apiBaseUrl}/asset-transaction/${params.id}`,
        method: 'PATCH',
        body: params.assetTransaction,
      }),
    });
  }

  deleteMutation(options: Partial<HttpMutationOptions<number, AssetTransactionEntity>>) {
    return httpMutation({
      ...options,
      request: (id) => ({
        url: `${this.#apiBaseUrl}/asset-transaction/${id}`,
        method: 'DELETE',
      }),
    });
  }
}
