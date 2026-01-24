export enum InvestmentAction {
  Buy = 'buy',
  Sell = 'sell',
}

export interface AssetTransactionEntity {
  id: number;
  assetId: number;
  accountId: number;
  type: InvestmentAction;
  quantity: number;
  pricePerUnit: number;
  fees: number | null;
  date: string;
  createdAt: string;
}

export type CreateAssetTransactionDto = {
  assetId: number;
  accountId: number;
  type: InvestmentAction;
  quantity: number;
  pricePerUnit: number;
  fees?: number | null;
  date: string;
};

export type UpdateAssetTransactionDto = CreateAssetTransactionDto;

export const defaultAssetTransaction: AssetTransactionEntity = {
  id: 0,
  assetId: 0,
  accountId: 0,
  type: InvestmentAction.Buy,
  quantity: 0,
  pricePerUnit: 0,
  fees: null,
  date: '',
  createdAt: '',
};
