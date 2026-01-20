/**
 * 会員証ステータス
 */
export const MembershipCardStatus = {
  TEMPORARY: "temporary",
  ACTIVE: "active",
  INACTIVE: "inactive",
} as const;

export type MembershipCardStatus =
  (typeof MembershipCardStatus)[keyof typeof MembershipCardStatus];

/**
 * 会員証エンティティ
 */
export type MembershipCard = {
  /** ユーザーID */
  userId: string;
  /** 店舗コード+作成日時（ソートキー） */
  shopCodeCreatedAt: string;
  /** 店舗コード */
  shopCode: string;
  /** 会員証ID */
  memberId: string;
  /** ステータス */
  status: MembershipCardStatus;
  /** 有効期限（仮会員のみ） */
  expiresAt?: string;
  /** アクティベート日時 */
  activatedAt?: string;
  /** 無効化日時 */
  inactivatedAt?: string;
  /** TTL（UNIXタイムスタンプ） */
  ttl?: number;
  /** 作成日時 */
  createdAt: string;
  /** 更新日時 */
  updatedAt: string;
};

/**
 * 会員証が仮会員かどうかを判定
 */
export const isTemporaryCard = (card: MembershipCard): boolean => {
  return card.status === MembershipCardStatus.TEMPORARY;
};

/**
 * 会員証が有効かどうかを判定
 */
export const isActiveCard = (card: MembershipCard): boolean => {
  return card.status === MembershipCardStatus.ACTIVE;
};
