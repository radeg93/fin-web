export enum CategoryType {
  Income = 'income',
  Expense = 'expense',
}

export interface CategoryEntity {
  id: number;
  userId: number;
  name: string;
  type: CategoryType;
  createdAt: string;
}

export type CreateCategoryDto = {
  userId: number;
  name: string;
  type: CategoryType;
};

export type UpdateCategoryDto = CreateCategoryDto;

export const defaultCategory: CategoryEntity = {
  id: 0,
  userId: 0,
  name: '',
  type: CategoryType.Expense,
  createdAt: '',
};
