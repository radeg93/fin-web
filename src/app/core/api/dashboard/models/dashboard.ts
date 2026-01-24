export interface MonthlyDashboardDto {
  income: number;
  expenses: number;
  savings: number;
  expensesPerCategory: {
    category: { id: number; name: string };
    amount: number;
  }[];
}

export type Month =
  | 'January'
  | 'February'
  | 'March'
  | 'April'
  | 'May'
  | 'June'
  | 'July'
  | 'August'
  | 'September'
  | 'October'
  | 'November'
  | 'December';

export interface YearlyDashboardDto {
  totalRevenue: number;
  totalIncome: number;
  totalExpenses: number;
  totalSavings: number;
  monthlyBalances: MonthlyBalance[];
}

export interface MonthlyBalance {
  month: Month;
  income: number;
  expenses: number;
}

export interface RevenueDashboardDto {
  perMonth: {
    month: Month;
    revenue: number;
  }[];
}
