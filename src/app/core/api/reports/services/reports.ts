import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '@env/environment';
import { Observable } from 'rxjs';

export interface AggregateParams {
  groupBy: 'category' | 'month' | 'type';
  transactionType?: 'income' | 'expense';
  startDate?: string;
  endDate?: string;
}

export interface CategoryAggregation {
  label: string;
  value: number;
}

export interface MonthAggregation {
  label: string;
  income: number;
  expense: number;
  net: number;
}

export interface TypeAggregation {
  label: string;
  value: number;
}

export type AggregationResult = CategoryAggregation[] | MonthAggregation[] | TypeAggregation[];

@Injectable({
  providedIn: 'root',
})
export class ReportsService {
  readonly #http = inject(HttpClient);
  readonly #apiBaseUrl = environment.apiBaseUrl;

  aggregate(params: AggregateParams): Observable<AggregationResult> {
    const queryParams = new URLSearchParams();
    queryParams.append('groupBy', params.groupBy);
    if (params.transactionType) queryParams.append('transactionType', params.transactionType);
    if (params.startDate) queryParams.append('startDate', params.startDate);
    if (params.endDate) queryParams.append('endDate', params.endDate);

    return this.#http.get<AggregationResult>(
      `${this.#apiBaseUrl}/reports/aggregate?${queryParams.toString()}`
    );
  }
}
