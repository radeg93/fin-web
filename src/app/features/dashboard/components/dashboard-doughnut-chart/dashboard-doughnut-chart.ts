import { Component, inject, input, computed } from '@angular/core';
import { FluidModule } from 'primeng/fluid';
import { ChartModule } from 'primeng/chart';
import { LayoutService } from 'src/app/core/layout-new/service/layout.service';
import { debounceTime } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MonthlyDashboardDto } from '@core/api/dashboard/models/dashboard';
import { hidden } from '@angular/forms/signals';

export interface MonthlyData {
  month: number;
  income: number;
  expenses: number;
}

@Component({
  selector: 'app-dashboard-doughnut-chart',
  imports: [ChartModule, FluidModule],
  templateUrl: './dashboard-doughnut-chart.html',
  styleUrl: './dashboard-doughnut-chart.scss',
})
export class DashboardDoughnutChart {
  private readonly layoutService = inject(LayoutService);

  readonly data = input.required<MonthlyDashboardDto>();

  // readonly #colors = [
  //   '--p-cyan-400',
  //   '--p-red-400',
  //   '--p-yellow-400',
  //   '--p-blue-400',
  //   '--p-green-400',
  //   '--p-purple-400',
  // ];

  // readonly #hoverColors = [
  //   '--p-cyan-300',
  //   '--p-red-300',
  //   '--p-yellow-300',
  //   '--p-blue-300',
  //   '--p-green-300',
  //   '--p-purple-300',
  // ];

  readonly colors = ['#22d3ee', '#f87272', '#eab308', '#3b82f6', '#22c55e', '#a855f7'];
  readonly hoverColors = ['#67e8f9', '#fca5a5', '#fde68a', '#60a5fa', '#4ade80', '#c084fc'];

  protected readonly labels = computed(() => {
    const data = this.data()
      .expensesPerCategory.sort((a, b) => b.amount - a.amount)
      .map((item) => item.category.name);

    return Array.from({ length: 6 }, (_, i) => data[i]);
  });

  protected readonly datasets = computed(() => {
    const data = this.data()
      .expensesPerCategory.map((item) => item.amount)
      .sort((a, b) => b - a);

    return Array.from({ length: 6 }, (_, i) => data[i]);
  });

  protected readonly dataWithPercentages = computed(() => {
    const total = this.datasets().reduce((sum, value) => sum + value, 0);
    return this.datasets().map((value, index) => ({
      value,
      label: this.labels()[index],
      percentage: total ? ((value / total) * 100).toFixed(2) : '0.00',
    }));
  });

  readonly #documentStyle = getComputedStyle(document.documentElement);
  readonly #textColor = this.#documentStyle.getPropertyValue('--text-color');

  protected readonly doughnutData = computed(() => {
    return {
      labels: this.labels(),
      datasets: [
        {
          data: this.datasets(),
          backgroundColor: this.labels().map((_, index) => this.colors[index]),
          hoverBackgroundColor: this.labels().map((_, index) => this.hoverColors[index]),
        },
      ],
    };
  });

  protected readonly doughnutOptions = {
    plugins: {
      legend: {
        display: false,
        labels: {
          usePointStyle: true,
          color: this.#textColor,
        },
      },
    },
  };

  constructor() {
    this.layoutService.configUpdate$.pipe(debounceTime(25), takeUntilDestroyed()).subscribe(() => {
      this.initCharts();
    });
  }

  initCharts() {
    // this.pieData = {
    //   labels: ['A', 'B', 'C'],
    //   datasets: [
    //     {
    //       data: [540, 325, 702],
    //       backgroundColor: [
    //         documentStyle.getPropertyValue('--p-indigo-500'),
    //         documentStyle.getPropertyValue('--p-purple-500'),
    //         documentStyle.getPropertyValue('--p-teal-500'),
    //       ],
    //       hoverBackgroundColor: [
    //         documentStyle.getPropertyValue('--p-indigo-400'),
    //         documentStyle.getPropertyValue('--p-purple-400'),
    //         documentStyle.getPropertyValue('--p-teal-400'),
    //       ],
    //     },
    //   ],
    // };
    // this.pieOptions = {
    //   plugins: {
    //     legend: {
    //       labels: {
    //         usePointStyle: true,
    //         color: textColor,
    //       },
    //     },
    //   },
    // };
  }
}
