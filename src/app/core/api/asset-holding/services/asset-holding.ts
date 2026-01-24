import { HttpClient, httpResource, HttpResourceRef } from '@angular/common/http';
import { inject, Injectable, Signal } from '@angular/core';
import { environment } from '@env/environment';
import { Observable } from 'rxjs';
import {
  AssetHoldingEntity,
  CreateAssetHoldingDto,
  defaultAssetHolding,
  UpdateAssetHoldingDto,
} from '../models/asset-holding';
import { httpMutation, HttpMutationOptions } from '@angular-architects/ngrx-toolkit';

@Injectable({
  providedIn: 'root',
})
export class AssetHoldingService {
  readonly #http = inject(HttpClient);
  readonly #apiBaseUrl = environment.apiBaseUrl;

  findAll(): Observable<AssetHoldingEntity[]> {
    return this.#http.get<AssetHoldingEntity[]>(`${this.#apiBaseUrl}/asset-holding`);
  }

  findOne(id: string): Observable<AssetHoldingEntity> {
    return this.#http.get<AssetHoldingEntity>(`${this.#apiBaseUrl}/asset-holding/${id}`);
  }

  create(assetHolding: CreateAssetHoldingDto): Observable<AssetHoldingEntity> {
    return this.#http.post<AssetHoldingEntity>(`${this.#apiBaseUrl}/asset-holding`, assetHolding);
  }

  update(id: string, assetHolding: UpdateAssetHoldingDto): Observable<AssetHoldingEntity> {
    return this.#http.patch<AssetHoldingEntity>(
      `${this.#apiBaseUrl}/asset-holding/${id}`,
      assetHolding
    );
  }

  delete(id: string): Observable<void> {
    return this.#http.delete<void>(`${this.#apiBaseUrl}/asset-holding/${id}`);
  }

  findAllResource(): HttpResourceRef<AssetHoldingEntity[]> {
    return httpResource<AssetHoldingEntity[]>(() => `${this.#apiBaseUrl}/asset-holding`, {
      defaultValue: [],
    });
  }

  findResourceById(id: Signal<number>): HttpResourceRef<AssetHoldingEntity> {
    return httpResource<AssetHoldingEntity>(
      () =>
        !id()
          ? undefined
          : {
              url: `${this.#apiBaseUrl}/asset-holding/${id()}`,
            },
      {
        defaultValue: defaultAssetHolding,
      }
    );
  }

  createMutation(options: Partial<HttpMutationOptions<CreateAssetHoldingDto, AssetHoldingEntity>>) {
    return httpMutation({
      ...options,
      request: (assetHolding) => ({
        url: `${this.#apiBaseUrl}/asset-holding`,
        method: 'POST',
        body: assetHolding,
      }),
    });
  }

  updateMutation(
    options: Partial<
      HttpMutationOptions<{ id: number; assetHolding: UpdateAssetHoldingDto }, AssetHoldingEntity>
    >
  ) {
    return httpMutation({
      ...options,
      request: (params) => ({
        url: `${this.#apiBaseUrl}/asset-holding/${params.id}`,
        method: 'PATCH',
        body: params.assetHolding,
      }),
    });
  }

  deleteMutation(options: Partial<HttpMutationOptions<number, AssetHoldingEntity>>) {
    return httpMutation({
      ...options,
      request: (id) => ({
        url: `${this.#apiBaseUrl}/asset-holding/${id}`,
        method: 'DELETE',
      }),
    });
  }
}
