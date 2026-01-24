import { Currency } from '../../bank/models/bank';

export enum AccountType {
  Cash = 'cash',
  Bank = 'bank',
}

export interface AccountEntity {
  id: number;
  name: string;
  type: AccountType;
  balance: number;
  currency: Currency;
  bankId: number | null;
  color: string;
}

export type CreateAccountDto = {
  name: string;
  type: AccountType;
  balance: number;
  currency: Currency;
  bankId: number | null;
  color: string;
};

export type UpdateAccountDto = CreateAccountDto;

export const defaultAccount: AccountEntity = {
  id: 0,
  name: '',
  type: AccountType.Bank,
  balance: 0,
  currency: 'EUR',
  bankId: null,
  color: '',
};
