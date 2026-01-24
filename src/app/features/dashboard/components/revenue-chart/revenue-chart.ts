import { Component, inject, input, computed } from '@angular/core';
import { FluidModule } from 'primeng/fluid';
import { ChartModule } from 'primeng/chart';
import { LayoutService } from 'src/app/core/layout-new/service/layout.service';
import { debounceTime } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RevenueDashboardDto } from '@core/api/dashboard/models/dashboard';

@Component({
  selector: 'app-revenue-chart',
  imports: [ChartModule, FluidModule],
  templateUrl: './revenue-chart.html',
  styleUrl: './revenue-chart.scss',
})
export class RevenueChart {
  private readonly layoutService = inject(LayoutService);

  readonly data = input.required<RevenueDashboardDto>();

  protected readonly labels = computed(() => this.data().perMonth.map((item) => item.month));
  protected readonly values = computed(() => this.data().perMonth.map((item) => item.revenue));

  readonly #documentStyle = getComputedStyle(document.documentElement);
  readonly #textColor = this.#documentStyle.getPropertyValue('--text-color');
  readonly #textColorSecondary = this.#documentStyle.getPropertyValue('--text-color-secondary');
  readonly #surfaceBorder = this.#documentStyle.getPropertyValue('--surface-border');

  protected readonly chartData = computed(() => {
    return {
      labels: this.labels(),
      datasets: [
        {
          label: 'Dataset',
          data: this.values(),
          borderColor: this.#documentStyle.getPropertyValue('--p-primary-400'),
          backgroundColor: this.#documentStyle.getPropertyValue('--p-primary-400'),
          // pointStyle: 'circle',
          // pointRadius: 2,
          // pointHoverRadius: 5,
          // fill: true,
          tension: 0.4,
        },
      ],
    };
  });

  protected readonly chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    aspectRatio: 0.8,
    plugins: {
      legend: {
        display: false,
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
