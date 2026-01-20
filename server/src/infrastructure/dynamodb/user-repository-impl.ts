import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import {
  DynamoDBDocumentClient,
  GetCommand,
  PutCommand,
  QueryCommand,
  UpdateCommand,
} from "@aws-sdk/lib-dynamodb";
import { injectable } from "inversify";
import { User } from "../../domain/model/user/user";
import { UserRepository } from "../../domain/model/user/user-repository";

/**
 * DynamoDBを使用したUserリポジトリ実装
 */
@injectable()
export class UserRepositoryImpl implements UserRepository {
  private readonly client: DynamoDBDocumentClient;
  private readonly tableName = process.env.USERS_TABLE_NAME ?? "Users";

  constructor() {
    const dynamoDBClient = new DynamoDBClient({});
    this.client = DynamoDBDocumentClient.from(dynamoDBClient);
  }

  async findById(userId: string): Promise<User | null> {
    const response = await this.client.send(
      new GetCommand({
        TableName: this.tableName,
        Key: { userId },
      })
    );

    if (!response.Item) {
      return null;
    }

    return response.Item as User;
  }

  async findByLineUserId(lineUserId: string): Promise<User | null> {
    const response = await this.client.send(
      new QueryCommand({
        TableName: this.tableName,
        IndexName: "LineUserIdIndex",
        KeyConditionExpression: "lineUserId = :lineUserId",
        ExpressionAttributeValues: {
          ":lineUserId": lineUserId,
        },
      })
    );

    if (!response.Items || response.Items.length === 0) {
      return null;
    }

    return response.Items[0] as User;
  }

  async save(user: User): Promise<void> {
    await this.client.send(
      new PutCommand({
        TableName: this.tableName,
        Item: user,
      })
    );
  }

  async update(user: User): Promise<void> {
    await this.client.send(
      new UpdateCommand({
        TableName: this.tableName,
        Key: { userId: user.userId },
        UpdateExpression: `
          SET lastName = :lastName,
              firstName = :firstName,
              lastNameKana = :lastNameKana,
              firstNameKana = :firstNameKana,
              birthDate = :birthDate,
              gender = :gender,
              postalCode1 = :postalCode1,
              postalCode2 = :postalCode2,
              prefectureCode = :prefectureCode,
              city = :city,
              address = :address,
              building = :building,
              phoneNumber = :phoneNumber,
              updatedAt = :updatedAt
        `,
        ExpressionAttributeValues: {
          ":lastName": user.lastName,
          ":firstName": user.firstName,
          ":lastNameKana": user.lastNameKana,
          ":firstNameKana": user.firstNameKana,
          ":birthDate": user.birthDate,
          ":gender": user.gender,
          ":postalCode1": user.postalCode1,
          ":postalCode2": user.postalCode2,
          ":prefectureCode": user.prefectureCode,
          ":city": user.city,
          ":address": user.address,
          ":building": user.building,
          ":phoneNumber": user.phoneNumber,
          ":updatedAt": user.updatedAt,
        },
      })
    );
  }
}
