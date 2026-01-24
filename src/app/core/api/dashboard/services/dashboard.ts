import { HttpClient, httpResource, HttpResourceRef } from '@angular/common/http';
import { inject, Injectable, Signal } from '@angular/core';
import { environment } from '@env/environment';
import { Observable } from 'rxjs';
import { MonthlyDashboardDto, RevenueDashboardDto, YearlyDashboardDto } from '../models/dashboard';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  readonly #http = inject(HttpClient);
  readonly #apiBaseUrl = environment.apiBaseUrl;

  getMonthlyData(month: number): Observable<MonthlyDashboardDto> {
    return this.#http.get<MonthlyDashboardDto>(`${this.#apiBaseUrl}/dashboard/monthly`, {
      params: { month },
    });
  }

  getYearlyData(year: number): Observable<YearlyDashboardDto> {
    return this.#http.get<YearlyDashboardDto>(`${this.#apiBaseUrl}/dashboard/yearly`, {
      params: { year: year.toString() },
    });
  }

  getRevenuneData(year: number): Observable<RevenueDashboardDto> {
    return this.#http.get<RevenueDashboardDto>(`${this.#apiBaseUrl}/dashboard/revenue`);
  }

  getMonthlyDataResource(month: Signal<string>): HttpResourceRef<MonthlyDashboardDto> {
    return httpResource<MonthlyDashboardDto>(
      () => ({
        url: `${this.#apiBaseUrl}/dashboard/monthly`,
        params: { month: month() },
      }),
      {
        defaultValue: {
          income: 0,
          expenses: 0,
          savings: 0,
          expensesPerCategory: [],
        },
      },
    );
  }

  getYearlyDataResource(year: Signal<number>): HttpResourceRef<YearlyDashboardDto> {
    return httpResource<YearlyDashboardDto>(
      () => ({
        url: `${this.#apiBaseUrl}/dashboard/yearly`,
        params: { year: year().toString() },
      }),
      {
        defaultValue: {
          totalRevenue: 0,
          totalIncome: 0,
          totalExpenses: 0,
          totalSavings: 0,
          monthlyBalances: [],
        },
      },
    );
  }

  getRevenueDataResource(): HttpResourceRef<RevenueDashboardDto> {
    return httpResource<RevenueDashboardDto>(
      () => ({
        url: `${this.#apiBaseUrl}/dashboard/revenue`,
      }),
      {
        defaultValue: {
          perMonth: [],
        },
      },
    );
  }
}
