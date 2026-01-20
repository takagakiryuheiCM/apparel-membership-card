import { inject, injectable } from "inversify";
import { v4 as uuidv4 } from "uuid";
import { User } from "../domain/model/user/user";
import { UserRepository } from "../domain/model/user/user-repository";

/**
 * 会員登録リクエスト
 */
export type RegisterUserRequest = {
  lineUserId: string;
  lastName: string;
  firstName: string;
  lastNameKana: string;
  firstNameKana: string;
  birthDate: string;
  gender: number;
  postalCode1: string;
  postalCode2: string;
  prefectureCode: number;
  city: string;
  address: string;
  building?: string;
  phoneNumber: string;
};

/**
 * 会員登録レスポンス
 */
export type RegisterUserResponse = {
  userId: string;
  createdAt: string;
};

/**
 * 会員登録ユースケース
 */
@injectable()
export class RegisterUserUseCase {
  constructor(
    @inject("UserRepository")
    private readonly userRepository: UserRepository
  ) {}

  async execute(request: RegisterUserRequest): Promise<RegisterUserResponse> {
    // 既存ユーザーのチェック
    const existingUser = await this.userRepository.findByLineUserId(
      request.lineUserId
    );
    if (existingUser) {
      throw new Error("User already exists");
    }

    const now = new Date().toISOString();
    const userId = uuidv4();

    const user: User = {
      userId,
      lineUserId: request.lineUserId,
      lastName: request.lastName,
      firstName: request.firstName,
      lastNameKana: request.lastNameKana,
      firstNameKana: request.firstNameKana,
      birthDate: request.birthDate,
      gender: request.gender,
      postalCode1: request.postalCode1,
      postalCode2: request.postalCode2,
      prefectureCode: request.prefectureCode,
      city: request.city,
      address: request.address,
      building: request.building,
      phoneNumber: request.phoneNumber,
      createdAt: now,
      updatedAt: now,
    };

    await this.userRepository.save(user);

    return {
      userId,
      createdAt: now,
    };
  }
}
