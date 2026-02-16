import { JsonPipe } from '@angular/common';
import { Component, input, computed } from '@angular/core';
import { ChartModule } from 'primeng/chart';

const COLORS = [
  '#3b82f6', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6',
  '#06b6d4', '#ec4899', '#14b8a6', '#f97316', '#6366f1',
];

const HOVER_COLORS = [
  '#60a5fa', '#4ade80', '#fbbf24', '#f87171', '#a78bfa',
  '#22d3ee', '#f472b6', '#2dd4bf', '#fb923c', '#818cf8',
];

@Component({
  selector: 'app-report-doughnut-chart',
  standalone: true,
  imports: [ChartModule, JsonPipe],
  templateUrl: './report-doughnut-chart.html',
})
export class ReportDoughnutChart {
  readonly title = input<string>('');
  readonly labels = input<string[]>([]);
  readonly values = input<number[]>([]);

  readonly #documentStyle = getComputedStyle(document.documentElement);
  readonly #textColor = this.#documentStyle.getPropertyValue('--text-color');

  protected readonly chartData = computed(() => ({
    labels: this.labels(),
    datasets: [
      {
        data: this.values(),
        backgroundColor: this.labels().map((_, i) => COLORS[i % COLORS.length]),
        hoverBackgroundColor: this.labels().map((_, i) => HOVER_COLORS[i % HOVER_COLORS.length]),
      },
    ],
  }));

  protected readonly chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          usePointStyle: true,
          color: this.#textColor,
        },
      },
    },
  };
}
