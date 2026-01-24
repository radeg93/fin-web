export interface AssetHoldingEntity {
  id: number;
  userId: number;
  assetId: number;
  quantity: number;
  avgBuyPrice: number;
  createdAt: string;
}

export type CreateAssetHoldingDto = {
  userId: number;
  assetId: number;
  quantity: number;
  avgBuyPrice: number;
};

export type UpdateAssetHoldingDto = CreateAssetHoldingDto;

export const defaultAssetHolding: AssetHoldingEntity = {
  id: 0,
  userId: 0,
  assetId: 0,
  quantity: 0,
  avgBuyPrice: 0,
  createdAt: '',
};
