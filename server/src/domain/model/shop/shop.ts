/**
 * 店舗エンティティ
 */
export type Shop = {
  /** 店舗コード */
  shopCode: string;
  /** 店舗名 */
  shopName: string;
  /** 店舗名（カナ） */
  shopNameKana: string;
  /** 郵便番号 */
  postalCode: string;
  /** 都道府県 */
  prefecture: string;
  /** 市区町村 */
  city: string;
  /** 住所 */
  address: string;
  /** 電話番号 */
  phoneNumber: string;
  /** 営業時間 */
  businessHours: string;
  /** WebサイトURL */
  websiteUrl?: string;
  /** 有効フラグ */
  isActive: boolean;
  /** エリア名 */
  areaName: string;
  /** 作成日時 */
  createdAt: string;
  /** 更新日時 */
  updatedAt: string;
};

/**
 * 店舗のフル住所を取得
 */
export const getShopFullAddress = (shop: Shop): string => {
  return `${shop.prefecture}${shop.city}${shop.address}`;
};
