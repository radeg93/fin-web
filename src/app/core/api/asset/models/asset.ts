export enum AssetType {
  ETF = 'ETF',
  Crypto = 'Crypto',
  Stock = 'Stock',
}

export interface AssetEntity {
  id: number;
  userId: number;
  name: string;
  type: AssetType;
  createdAt: string;
}

export type CreateAssetDto = {
  userId: number;
  name: string;
  type: AssetType;
};

export type UpdateAssetDto = CreateAssetDto;

export const defaultAsset: AssetEntity = {
  id: 0,
  userId: 0,
  name: '',
  type: AssetType.Stock,
  createdAt: '',
};
