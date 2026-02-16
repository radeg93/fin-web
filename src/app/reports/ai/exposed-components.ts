import { exposeComponent } from '@hashbrownai/angular';
import { s } from '@hashbrownai/core';
import { ReportBarChart } from '../components/charts/report-bar-chart/report-bar-chart';
import { ReportLineChart } from '../components/charts/report-line-chart/report-line-chart';
import { ReportDoughnutChart } from '../components/charts/report-doughnut-chart/report-doughnut-chart';

const DatasetSchema = s.object('A dataset with label and data points', {
  label: s.string('The name of this dataset (e.g. "Income", "Expenses")'),
  data: s.array('The numeric data points', s.number('A numeric value')),
});

export const barChart = exposeComponent(ReportBarChart, {
  name: 'barChart',
  description:
    'Displays a bar chart. Use for comparing values across categories or side-by-side comparisons (e.g. income vs expenses per month).',
  input: {
    title: s.string('A descriptive title for the chart'),
    labels: s.array('The x-axis labels', s.string('A label')),
    datasets: s.array('The datasets to display as bars', DatasetSchema),
  },
});

export const lineChart = exposeComponent(ReportLineChart, {
  name: 'lineChart',
  description:
    'Displays a line chart. Use for trends over time (e.g. savings trend, income trend over months).',
  input: {
    title: s.string('A descriptive title for the chart'),
    labels: s.array('The x-axis labels (typically time periods)', s.string('A label')),
    datasets: s.array('The datasets to display as lines', DatasetSchema),
  },
});

export const doughnutChart = exposeComponent(ReportDoughnutChart, {
  name: 'doughnutChart',
  description:
    'Displays a doughnut/pie chart. Use for category breakdowns showing proportions of a whole (e.g. spending per category).',
  input: {
    title: s.string('A descriptive title for the chart'),
    labels: s.array('The labels for each slice', s.string('A label')),
    values: s.array('The numeric values for each slice', s.number('A numeric value')),
  },
});
