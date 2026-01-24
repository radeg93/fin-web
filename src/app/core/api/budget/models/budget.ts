export interface BudgetEntity {
  id: number;
  categoryId: number;
  year: number;
  month: number;
  amount: number;
  currency: string;
}

export type CreateBudgetDto = {
  categoryId: number;
  year: number;
  month: number;
  amount: number;
  currency: string;
};

export interface BudgetPerCategoryDto {
  id: number;
  category: { id: number; name: string };
  planned: number;
  spent: number;
  remaining: number;
  progress: number;
  currency: string;
  year: number;
  month: number;
}

export interface BudgetSummaryDto {
  totalPlanned: number;
  totalSpent: number;
  totalRemaining: number;
  budgets: BudgetPerCategoryDto[];
}

export type UpdateBudgetDto = CreateBudgetDto;

export const defaultBudget: BudgetEntity = {
  id: 0,
  categoryId: 0,
  year: 0,
  month: 0,
  amount: 0,
  currency: 'EUR',
};

export const defaultBudgetPerCategory: BudgetPerCategoryDto = {
  id: 0,
  category: { id: 0, name: '' },
  planned: 0,
  spent: 0,
  remaining: 0,
  progress: 0,
  currency: 'EUR',
  year: new Date().getFullYear(),
  month: new Date().getMonth() + 1,
};
