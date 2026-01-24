export enum BankType {
  Cash = 'cash',
  Bank = 'bank',
}

export type Currency =
  | 'EUR'
  | 'USD'
  | 'GBP'
  | 'JPY'
  | 'AUD'
  | 'CAD'
  | 'CHF'
  | 'CNY'
  | 'HKD'
  | 'INR'
  | 'KRW'
  | 'MXN'
  | 'NZD'
  | 'RUB'
  | 'SAR'
  | 'SGD'
  | 'THB'
  | 'TRY'
  | 'ZAR';

export type BankEntity = {
  id: number;
  name: string;
  branch: string;
  createdAt: string;
};

export type CreateBankDto = {
  name: string;
  branch: string;
};

export type UpdateBankDto = CreateBankDto;

export const defaultBank: BankEntity = {
  id: 0,
  name: '',
  branch: '',
  createdAt: '',
};
