/**
 * ユーザー（会員）エンティティ
 */
export type User = {
  /** ユーザーID（UUID v4） */
  userId: string;
  /** LINEユーザーID */
  lineUserId: string;
  /** 姓 */
  lastName: string;
  /** 名 */
  firstName: string;
  /** ふりがな（姓） */
  lastNameKana: string;
  /** ふりがな（名） */
  firstNameKana: string;
  /** 生年月日（YYYYMMDD） */
  birthDate: string;
  /** 性別（0: 男性, 1: 女性） */
  gender: number;
  /** 郵便番号（上3桁） */
  postalCode1: string;
  /** 郵便番号（下4桁） */
  postalCode2: string;
  /** 都道府県コード */
  prefectureCode: number;
  /** 市区町村 */
  city: string;
  /** それ以降の住所 */
  address: string;
  /** 建物名・部屋番号 */
  building?: string;
  /** 電話番号 */
  phoneNumber: string;
  /** 退会日時 */
  withdrawnAt?: string;
  /** 作成日時 */
  createdAt: string;
  /** 更新日時 */
  updatedAt: string;
};

/**
 * ユーザーが退会済みかどうかを判定
 */
export const isUserWithdrawn = (user: User): boolean => {
  return user.withdrawnAt !== undefined && user.withdrawnAt !== null;
};

/**
 * ユーザーのフルネームを取得
 */
export const getUserFullName = (user: User): string => {
  return `${user.lastName} ${user.firstName}`;
};
