import { Container } from "inversify";
import "reflect-metadata";

import { UserRepository } from "../domain/model/user/user-repository";
import { UserRepositoryImpl } from "../infrastructure/dynamodb/user-repository-impl";
import { RegisterUserUseCase } from "../use-case/register-user";
import { IssueTemporaryCardUseCase } from "../use-case/issue-temporary-card";

/**
 * DIコンテナの設定
 */
const container = new Container();

// リポジトリ
container.bind<UserRepository>("UserRepository").to(UserRepositoryImpl);

// ユースケース
container
  .bind<RegisterUserUseCase>("RegisterUserUseCase")
  .to(RegisterUserUseCase);
container
  .bind<IssueTemporaryCardUseCase>("IssueTemporaryCardUseCase")
  .to(IssueTemporaryCardUseCase);

export { container };
