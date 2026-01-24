import { HttpClient, httpResource, HttpResourceRef } from '@angular/common/http';
import { inject, Injectable, Signal } from '@angular/core';
import { environment } from '@env/environment';
import { Observable } from 'rxjs';
import {
  CategoryEntity,
  CreateCategoryDto,
  defaultCategory,
  UpdateCategoryDto,
} from '../models/category';
import { httpMutation, HttpMutationOptions } from '@angular-architects/ngrx-toolkit';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  readonly #http = inject(HttpClient);
  readonly #apiBaseUrl = environment.apiBaseUrl;

  findAll(): Observable<CategoryEntity[]> {
    return this.#http.get<CategoryEntity[]>(`${this.#apiBaseUrl}/category`);
  }

  findOne(id: string): Observable<CategoryEntity> {
    return this.#http.get<CategoryEntity>(`${this.#apiBaseUrl}/category/${id}`);
  }

  create(category: CreateCategoryDto): Observable<CategoryEntity> {
    return this.#http.post<CategoryEntity>(`${this.#apiBaseUrl}/category`, category);
  }

  update(id: string, category: UpdateCategoryDto): Observable<CategoryEntity> {
    return this.#http.patch<CategoryEntity>(`${this.#apiBaseUrl}/category/${id}`, category);
  }

  delete(id: string): Observable<void> {
    return this.#http.delete<void>(`${this.#apiBaseUrl}/category/${id}`);
  }

  findAllResource(): HttpResourceRef<CategoryEntity[]> {
    return httpResource<CategoryEntity[]>(() => `${this.#apiBaseUrl}/category`, {
      defaultValue: [],
    });
  }

  findResourceById(id: Signal<number>): HttpResourceRef<CategoryEntity> {
    return httpResource<CategoryEntity>(
      () =>
        !id()
          ? undefined
          : {
              url: `${this.#apiBaseUrl}/category/${id()}`,
            },
      {
        defaultValue: defaultCategory,
      }
    );
  }

  createMutation(options: Partial<HttpMutationOptions<CreateCategoryDto, CategoryEntity>>) {
    return httpMutation({
      ...options,
      request: (category) => ({
        url: `${this.#apiBaseUrl}/category`,
        method: 'POST',
        body: category,
      }),
    });
  }

  updateMutation(
    options: Partial<
      HttpMutationOptions<{ id: number; category: UpdateCategoryDto }, CategoryEntity>
    >
  ) {
    return httpMutation({
      ...options,
      request: (params) => ({
        url: `${this.#apiBaseUrl}/category/${params.id}`,
        method: 'PATCH',
        body: params.category,
      }),
    });
  }

  deleteMutation(options: Partial<HttpMutationOptions<number, CategoryEntity>>) {
    return httpMutation({
      ...options,
      request: (id) => ({
        url: `${this.#apiBaseUrl}/category/${id}`,
        method: 'DELETE',
      }),
    });
  }
}
