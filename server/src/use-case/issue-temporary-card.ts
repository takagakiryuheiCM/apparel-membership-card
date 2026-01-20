import { inject, injectable } from "inversify";
import { v4 as uuidv4 } from "uuid";
import { MembershipCard, MembershipCardStatus } from "../domain/model/membership-card/membership-card";
import { MembershipCardRepository } from "../domain/model/membership-card/membership-card-repository";
import { ShopRepository } from "../domain/model/shop/shop-repository";

/**
 * 仮会員証発行リクエスト
 */
export type IssueTemporaryCardRequest = {
  userId: string;
  shopCode: string;
};

/**
 * 仮会員証発行レスポンス
 */
export type IssueTemporaryCardResponse = {
  memberId: string;
  shopCode: string;
  shopName: string;
  status: MembershipCardStatus;
  expiresAt: string;
};

/** 仮会員証の有効期間（分） */
const TEMPORARY_CARD_TTL_MINUTES = 30;

/**
 * 仮会員証発行ユースケース
 */
@injectable()
export class IssueTemporaryCardUseCase {
  constructor(
    @inject("MembershipCardRepository")
    private readonly membershipCardRepository: MembershipCardRepository,
    @inject("ShopRepository")
    private readonly shopRepository: ShopRepository
  ) {}

  async execute(
    request: IssueTemporaryCardRequest
  ): Promise<IssueTemporaryCardResponse> {
    // 店舗の存在確認
    const shop = await this.shopRepository.findByCode(request.shopCode);
    if (!shop) {
      throw new Error("Shop not found");
    }

    // 既にアクティブな会員証があるかチェック
    const existingCard =
      await this.membershipCardRepository.findActiveByUserAndShop(
        request.userId,
        request.shopCode
      );
    if (existingCard) {
      throw new Error("Membership card already exists for this shop");
    }

    const now = new Date();
    const expiresAt = new Date(
      now.getTime() + TEMPORARY_CARD_TTL_MINUTES * 60 * 1000
    );
    const ttl = Math.floor(expiresAt.getTime() / 1000);

    const memberId = this.generateMemberId(now);
    const shopCodeCreatedAt = `${request.shopCode}#${now.toISOString()}`;

    const membershipCard: MembershipCard = {
      userId: request.userId,
      shopCodeCreatedAt,
      shopCode: request.shopCode,
      memberId,
      status: MembershipCardStatus.TEMPORARY,
      expiresAt: expiresAt.toISOString(),
      ttl,
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    };

    await this.membershipCardRepository.save(membershipCard);

    return {
      memberId,
      shopCode: request.shopCode,
      shopName: shop.shopName,
      status: MembershipCardStatus.TEMPORARY,
      expiresAt: expiresAt.toISOString(),
    };
  }

  /**
   * 会員証IDを生成
   * フォーマット: M + YYYYMMDD + HHmmss + 4桁ランダム
   */
  private generateMemberId(date: Date): string {
    const dateStr = date
      .toISOString()
      .replace(/[-:TZ.]/g, "")
      .slice(0, 14);
    const random = Math.floor(Math.random() * 10000)
      .toString()
      .padStart(4, "0");
    return `M${dateStr}${random}`;
  }
}
