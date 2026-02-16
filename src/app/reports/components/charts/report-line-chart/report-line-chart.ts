import { Component, input, computed } from '@angular/core';
import { ChartModule } from 'primeng/chart';

const COLORS = [
  '#3b82f6', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6',
  '#06b6d4', '#ec4899', '#14b8a6', '#f97316', '#6366f1',
];

@Component({
  selector: 'app-report-line-chart',
  standalone: true,
  imports: [ChartModule],
  templateUrl: './report-line-chart.html',
})
export class ReportLineChart {
  readonly title = input<string>('');
  readonly labels = input<string[]>([]);
  readonly datasets = input<{ label: string; data: number[] }[]>([]);

  readonly #documentStyle = getComputedStyle(document.documentElement);
  readonly #textColor = this.#documentStyle.getPropertyValue('--text-color');
  readonly #textColorSecondary = this.#documentStyle.getPropertyValue('--text-color-secondary');
  readonly #surfaceBorder = this.#documentStyle.getPropertyValue('--surface-border');

  protected readonly chartData = computed(() => ({
    labels: this.labels(),
    datasets: this.datasets().map((ds, i) => ({
      label: ds.label,
      data: ds.data,
      borderColor: COLORS[i % COLORS.length],
      backgroundColor: COLORS[i % COLORS.length] + '33',
      fill: true,
      tension: 0.4,
    })),
  }));

  protected readonly chartOptions = {
    responsive: true,
    plugins: {
      legend: { labels: { color: this.#textColor } },
    },
    scales: {
      x: {
        ticks: { color: this.#textColorSecondary, font: { weight: 500 } },
        grid: { display: false },
      },
      y: {
        ticks: { color: this.#textColorSecondary },
        grid: { color: this.#surfaceBorder },
      },
    },
  };
}
