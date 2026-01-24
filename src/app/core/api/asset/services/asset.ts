import { HttpClient, httpResource, HttpResourceRef } from '@angular/common/http';
import { inject, Injectable, Signal } from '@angular/core';
import { environment } from '@env/environment';
import { Observable } from 'rxjs';
import { AssetEntity, CreateAssetDto, defaultAsset, UpdateAssetDto } from '../models/asset';
import { httpMutation, HttpMutationOptions } from '@angular-architects/ngrx-toolkit';

@Injectable({
  providedIn: 'root',
})
export class AssetService {
  readonly #http = inject(HttpClient);
  readonly #apiBaseUrl = environment.apiBaseUrl;

  findAll(): Observable<AssetEntity[]> {
    return this.#http.get<AssetEntity[]>(`${this.#apiBaseUrl}/asset`);
  }

  findOne(id: string): Observable<AssetEntity> {
    return this.#http.get<AssetEntity>(`${this.#apiBaseUrl}/asset/${id}`);
  }

  create(asset: CreateAssetDto): Observable<AssetEntity> {
    return this.#http.post<AssetEntity>(`${this.#apiBaseUrl}/asset`, asset);
  }

  update(id: string, asset: UpdateAssetDto): Observable<AssetEntity> {
    return this.#http.patch<AssetEntity>(`${this.#apiBaseUrl}/asset/${id}`, asset);
  }

  delete(id: string): Observable<void> {
    return this.#http.delete<void>(`${this.#apiBaseUrl}/asset/${id}`);
  }

  findAllResource(): HttpResourceRef<AssetEntity[]> {
    return httpResource<AssetEntity[]>(() => `${this.#apiBaseUrl}/asset`, {
      defaultValue: [],
    });
  }

  findResourceById(id: Signal<number>): HttpResourceRef<AssetEntity> {
    return httpResource<AssetEntity>(
      () =>
        !id()
          ? undefined
          : {
              url: `${this.#apiBaseUrl}/asset/${id()}`,
            },
      {
        defaultValue: defaultAsset,
      }
    );
  }

  createMutation(options: Partial<HttpMutationOptions<CreateAssetDto, AssetEntity>>) {
    return httpMutation({
      ...options,
      request: (asset) => ({
        url: `${this.#apiBaseUrl}/asset`,
        method: 'POST',
        body: asset,
      }),
    });
  }

  updateMutation(
    options: Partial<HttpMutationOptions<{ id: number; asset: UpdateAssetDto }, AssetEntity>>
  ) {
    return httpMutation({
      ...options,
      request: (params) => ({
        url: `${this.#apiBaseUrl}/asset/${params.id}`,
        method: 'PATCH',
        body: params.asset,
      }),
    });
  }

  deleteMutation(options: Partial<HttpMutationOptions<number, AssetEntity>>) {
    return httpMutation({
      ...options,
      request: (id) => ({
        url: `${this.#apiBaseUrl}/asset/${id}`,
        method: 'DELETE',
      }),
    });
  }
}
