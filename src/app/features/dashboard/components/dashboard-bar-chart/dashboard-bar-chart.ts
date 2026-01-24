import { Component, inject, input, effect, computed, afterRenderEffect } from '@angular/core';
import { FluidModule } from 'primeng/fluid';
import { ChartModule } from 'primeng/chart';
import { LayoutService } from 'src/app/core/layout-new/service/layout.service';
import { debounceTime } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MonthlyBalance } from '@core/api/dashboard/models/dashboard';

export interface MonthlyData {
  month: number;
  income: number;
  expenses: number;
}

@Component({
  selector: 'app-dashboard-bar-chart',
  imports: [ChartModule, FluidModule],
  templateUrl: './dashboard-bar-chart.html',
  styleUrl: './dashboard-bar-chart.scss',
})
export class DashboardBarChart {
  private readonly layoutService = inject(LayoutService);

  data = input.required<MonthlyBalance[]>();

  protected readonly labels = computed(() => this.data().map((item) => item.month));
  protected readonly incomes = computed(() => this.data().map((item) => item.income));
  protected readonly expenses = computed(() => this.data().map((item) => item.expenses));

  // barData: any;
  pieData: any;
  // barOptions: any;
  pieOptions: any;

  readonly #documentStyle = getComputedStyle(document.documentElement);
  readonly #textColor = this.#documentStyle.getPropertyValue('--text-color');
  readonly #textColorSecondary = this.#documentStyle.getPropertyValue('--text-color-secondary');
  readonly #surfaceBorder = this.#documentStyle.getPropertyValue('--surface-border');

  protected readonly barData = computed(() => {
    return {
      labels: this.labels(),
      datasets: [
        {
          label: 'Income',
          backgroundColor: this.#documentStyle.getPropertyValue('--p-primary-400'),
          borderColor: this.#documentStyle.getPropertyValue('--p-primary-400'),
          data: this.incomes(),
        },
        {
          label: 'Expenses',
          backgroundColor: this.#documentStyle.getPropertyValue('--p-primary-200'),
          borderColor: this.#documentStyle.getPropertyValue('--p-primary-200'),
          data: this.expenses(),
        },
      ],
    };
  });

  protected readonly barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    aspectRatio: 0.8,
    plugins: {
      legend: {
        labels: {
          color: this.#textColor,
        },
      },
    },
    scales: {
      x: {
        ticks: {
          color: this.#textColorSecondary,
          font: {
            weight: 500,
          },
        },
        grid: {
          display: false,
          drawBorder: false,
        },
      },
      y: {
        ticks: {
          color: this.#textColorSecondary,
        },
        grid: {
          color: this.#surfaceBorder,
          drawBorder: false,
        },
      },
    },
  };

  constructor() {
    this.layoutService.configUpdate$.pipe(debounceTime(25), takeUntilDestroyed()).subscribe(() => {
      // this.initCharts();
    });
  }
}
