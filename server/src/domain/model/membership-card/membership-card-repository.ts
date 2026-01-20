import { MembershipCard } from "./membership-card";

/**
 * 会員証リポジトリインターフェース
 */
export interface MembershipCardRepository {
  /**
   * ユーザーIDと会員証IDで会員証を取得
   */
  findByUserIdAndMemberId(
    userId: string,
    memberId: string
  ): Promise<MembershipCard | null>;

  /**
   * ユーザーの全会員証を取得
   */
  findAllByUserId(userId: string): Promise<MembershipCard[]>;

  /**
   * ユーザーと店舗で有効な会員証を取得
   */
  findActiveByUserAndShop(
    userId: string,
    shopCode: string
  ): Promise<MembershipCard | null>;

  /**
   * 会員証を保存
   */
  save(membershipCard: MembershipCard): Promise<void>;

  /**
   * 会員証を更新
   */
  update(membershipCard: MembershipCard): Promise<void>;
}
