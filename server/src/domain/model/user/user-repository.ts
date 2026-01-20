import { User } from "./user";

/**
 * ユーザーリポジトリインターフェース
 */
export interface UserRepository {
  /**
   * ユーザーIDでユーザーを取得
   */
  findById(userId: string): Promise<User | null>;

  /**
   * LINEユーザーIDでユーザーを取得
   */
  findByLineUserId(lineUserId: string): Promise<User | null>;

  /**
   * ユーザーを保存
   */
  save(user: User): Promise<void>;

  /**
   * ユーザー情報を更新
   */
  update(user: User): Promise<void>;
}
