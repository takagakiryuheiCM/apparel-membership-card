import * as cdk from "aws-cdk-lib";
import * as dynamodb from "aws-cdk-lib/aws-dynamodb";
import { Construct } from "constructs";
import { Config } from "../../config";

export interface DatabaseStackProps extends cdk.StackProps {
  config: Config;
}

/**
 * DynamoDB テーブル スタック
 */
export class DatabaseStack extends cdk.Stack {
  public readonly usersTable: dynamodb.Table;
  public readonly membershipCardsTable: dynamodb.Table;
  public readonly shopsTable: dynamodb.Table;

  constructor(scope: Construct, id: string, props: DatabaseStackProps) {
    super(scope, id, props);

    // Users テーブル
    this.usersTable = new dynamodb.Table(this, "UsersTable", {
      tableName: `apparel-users-${props.config.env}`,
      partitionKey: { name: "userId", type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy:
        props.config.env === "prd"
          ? cdk.RemovalPolicy.RETAIN
          : cdk.RemovalPolicy.DESTROY,
    });

    // LINE User ID用GSI
    this.usersTable.addGlobalSecondaryIndex({
      indexName: "LineUserIdIndex",
      partitionKey: { name: "lineUserId", type: dynamodb.AttributeType.STRING },
    });

    // MembershipCards テーブル
    this.membershipCardsTable = new dynamodb.Table(this, "MembershipCardsTable", {
      tableName: `apparel-membership-cards-${props.config.env}`,
      partitionKey: { name: "userId", type: dynamodb.AttributeType.STRING },
      sortKey: { name: "shopCodeCreatedAt", type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      timeToLiveAttribute: "ttl",
      removalPolicy:
        props.config.env === "prd"
          ? cdk.RemovalPolicy.RETAIN
          : cdk.RemovalPolicy.DESTROY,
    });

    // 会員証ID用GSI
    this.membershipCardsTable.addGlobalSecondaryIndex({
      indexName: "MemberIdIndex",
      partitionKey: { name: "memberId", type: dynamodb.AttributeType.STRING },
    });

    // Shops テーブル
    this.shopsTable = new dynamodb.Table(this, "ShopsTable", {
      tableName: `apparel-shops-${props.config.env}`,
      partitionKey: { name: "shopCode", type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    // 出力
    new cdk.CfnOutput(this, "UsersTableName", {
      value: this.usersTable.tableName,
    });
    new cdk.CfnOutput(this, "MembershipCardsTableName", {
      value: this.membershipCardsTable.tableName,
    });
    new cdk.CfnOutput(this, "ShopsTableName", {
      value: this.shopsTable.tableName,
    });
  }
}
