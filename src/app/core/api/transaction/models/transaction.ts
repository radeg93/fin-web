export interface TransactionEntity {
  id: number;
  userId: number;
  accountId: number;
  categoryId: number;
  amount: number;
  currency: string;
  date: string;
  description: string | null;
  createdAt: string;
}

export type CreateTransactionDto = {
  accountId: number;
  categoryId: number;
  amount: number;
  currency: string;
  date: string;
  description: string | null;
};

export interface TransactionGroup {
  categoryId: number;
  categoryName: string;
  amount: number;
  items?: TransactionEntity[];
}

export type UpdateTransactionDto = CreateTransactionDto;

export const defaultTransaction: TransactionEntity = {
  id: 0,
  userId: 0,
  accountId: 0,
  categoryId: 0,
  amount: 0,
  currency: 'EUR',
  date: new Date().toISOString(),
  description: '',
  createdAt: '',
};
