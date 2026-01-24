import { HttpClient, httpResource, HttpResourceRef } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '@env/environment';
import { Observable } from 'rxjs';
import {
  BudgetEntity,
  BudgetPerCategoryDto,
  BudgetSummaryDto,
  CreateBudgetDto,
  defaultBudget,
  defaultBudgetPerCategory,
  UpdateBudgetDto,
} from '../models/budget';
import { httpMutation, HttpMutationOptions } from '@angular-architects/ngrx-toolkit';
import { Signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class BudgetService {
  readonly #http = inject(HttpClient);
  readonly #apiBaseUrl = environment.apiBaseUrl;

  findAll(): Observable<BudgetEntity[]> {
    return this.#http.get<BudgetEntity[]>(`${this.#apiBaseUrl}/budget`);
  }

  findOne(id: string): Observable<BudgetEntity> {
    return this.#http.get<BudgetEntity>(`${this.#apiBaseUrl}/budget/${id}`);
  }

  create(budget: CreateBudgetDto): Observable<BudgetEntity> {
    return this.#http.post<BudgetEntity>(`${this.#apiBaseUrl}/budget`, budget);
  }

  update(id: string, budget: UpdateBudgetDto): Observable<BudgetEntity> {
    return this.#http.put<BudgetEntity>(`${this.#apiBaseUrl}/budget/${id}`, budget);
  }

  delete(id: string): Observable<void> {
    return this.#http.delete<void>(`${this.#apiBaseUrl}/budget/${id}`);
  }

  findAllResource(
    filters?: Signal<{ month: number; year: number } | undefined>
  ): HttpResourceRef<BudgetSummaryDto> {
    return httpResource<BudgetSummaryDto>(
      () => {
        const params = filters?.();
        let url = `${this.#apiBaseUrl}/budget`;

        if (params?.month || params?.year) {
          const queryParams = new URLSearchParams();
          if (params.month) queryParams.append('month', params.month.toString());
          if (params.year) queryParams.append('year', params.year.toString());
          url += `?${queryParams.toString()}`;
        }

        return { method: 'GET', url };
      },
      {
        defaultValue: {
          budgets: [],
          totalPlanned: 0,
          totalSpent: 0,
          totalRemaining: 0,
        },
      }
    );
  }

  findResourceById(id: Signal<number>): HttpResourceRef<BudgetPerCategoryDto> {
    return httpResource<BudgetPerCategoryDto>(
      () =>
        !id()
          ? undefined
          : {
              url: `${this.#apiBaseUrl}/budget/${id()}`,
            },
      {
        defaultValue: defaultBudgetPerCategory,
      }
    );
  }

  createMutation(options: Partial<HttpMutationOptions<CreateBudgetDto, BudgetEntity>>) {
    return httpMutation({
      ...options,
      request: (budget) => ({
        url: `${this.#apiBaseUrl}/budget`,
        method: 'POST',
        body: budget,
      }),
    });
  }

  updateMutation(
    options: Partial<HttpMutationOptions<{ id: number; budget: UpdateBudgetDto }, BudgetEntity>>
  ) {
    return httpMutation({
      ...options,
      request: (params) => ({
        url: `${this.#apiBaseUrl}/budget/${params.id}`,
        method: 'PATCH',
        body: params.budget,
      }),
    });
  }

  deleteMutation(options: Partial<HttpMutationOptions<number, BudgetEntity>>) {
    return httpMutation({
      ...options,
      request: (id) => ({
        url: `${this.#apiBaseUrl}/budget/${id}`,
        method: 'DELETE',
      }),
    });
  }

  transferMoneyMutation(options: Partial<HttpMutationOptions<unknown, void>>) {
    return httpMutation({
      ...options,
      request: (transferMoney) => ({
        url: `${this.#apiBaseUrl}/budget/transfer`,
        method: 'PATCH',
        body: transferMoney,
      }),
    });
  }
}
