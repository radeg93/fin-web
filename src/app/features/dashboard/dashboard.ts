import { Component, computed, inject, signal } from '@angular/core';
import { AccountStore } from '../accounts/account.store';
import { TransactionsStore } from '../transactions/transactions.store';
import { CoreStore } from '@core/core.store';
import { DashboardService } from '@core/api/dashboard/services/dashboard';
import { rxResource } from '@angular/core/rxjs-interop';
import { TabsModule } from 'primeng/tabs';
import { CurrencyPipe } from '@angular/common';
import { FluidModule } from 'primeng/fluid';
import { ChartModule } from 'primeng/chart';
import { DashboardDoughnutChart } from './components/dashboard-doughnut-chart/dashboard-doughnut-chart';
import { DashboardBarChart } from './components/dashboard-bar-chart/dashboard-bar-chart';
import { RevenueChart } from './components/revenue-chart/revenue-chart';

@Component({
  selector: 'app-dashboard',
  imports: [
    ChartModule,
    FluidModule,
    TabsModule,
    CurrencyPipe,
    DashboardDoughnutChart,
    RevenueChart,
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
  providers: [AccountStore, TransactionsStore, CoreStore],
})
export class Dashboard {
  readonly #dashboardService = inject(DashboardService);

  protected readonly month = signal(new Date().getMonth() + 1);
  protected readonly year = signal(new Date().getFullYear());

  protected readonly monthlyData = rxResource({
    params: () => ({ month: this.month() }),
    stream: ({ params }) => this.#dashboardService.getMonthlyData(params.month),
  });

  protected readonly yearlyData = rxResource({
    params: () => ({ year: this.year() }),
    stream: ({ params }) => this.#dashboardService.getYearlyData(params.year),
  });

  protected readonly revenueData = this.#dashboardService.getRevenueDataResource();

  readonly yearlyCards = computed(() => {
    const yearlyData = this.yearlyData.value();

    const totalRevenue = yearlyData?.totalRevenue ?? 0;
    const totalIncome = yearlyData?.totalIncome ?? 0;
    const totalExpenses = yearlyData?.totalExpenses ?? 0;
    const totalSavings = yearlyData?.totalSavings ?? 0;

    return [
      {
        title: 'Total Revenue',
        value: totalRevenue,
        iconStyle: 'pi pi-wallet text-cyan-400 text-xl!',
      },
      {
        title: 'Total Income',
        value: totalIncome,
        iconStyle: 'pi pi-arrow-circle-up text-primary-400 text-xl!',
      },
      {
        title: 'Total Expenses',
        value: totalExpenses,
        iconStyle: 'pi pi-arrow-circle-down text-red-400 text-xl!',
      },
      {
        title: 'Total Savings',
        value: totalSavings,
        iconStyle:
          totalSavings > 0
            ? 'pi pi-arrow-up-right text-primary-400 text-xl!'
            : 'pi pi-arrow-down-right text-red-400 text-xl!',
      },
    ];
  });

  readonly monthlyCards = computed(() => {
    const monthlyData = this.monthlyData.value();

    const income = monthlyData?.income ?? 0;
    const expenses = monthlyData?.expenses ?? 0;
    const savings = monthlyData?.savings ?? 0;

    return [
      {
        title: 'Income',
        value: income,
        iconStyle: 'pi pi-arrow-circle-up text-primary-400 text-xl!',
      },
      {
        title: 'Expenses',
        value: expenses,
        iconStyle: 'pi pi-arrow-circle-down text-red-400 text-xl!',
      },
      {
        title: 'Savings',
        value: savings,
        iconStyle:
          savings > 0
            ? 'pi pi-arrow-up-right text-primary-400 text-xl!'
            : 'pi pi-arrow-down-right text-red-400 text-xl!',
      },
    ];
  });
}
