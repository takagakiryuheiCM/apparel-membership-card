import { Shop } from "./shop";

/**
 * 店舗リポジトリインターフェース
 */
export interface ShopRepository {
  /**
   * 店舗コードで店舗を取得
   */
  findByCode(shopCode: string): Promise<Shop | null>;

  /**
   * 有効な店舗を全て取得
   */
  findAllActive(): Promise<Shop[]>;

  /**
   * エリア名で店舗を検索
   */
  findByAreaName(areaName: string): Promise<Shop[]>;

  /**
   * 店舗を保存
   */
  save(shop: Shop): Promise<void>;

  /**
   * 複数の店舗を一括保存
   */
  batchSave(shops: Shop[]): Promise<void>;
}
