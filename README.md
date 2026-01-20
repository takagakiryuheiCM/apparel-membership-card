# アパレル会員証LINEミニアプリ

アパレルショップ向けの会員証LINEミニアプリのソースコードです。

## 概要

このプロジェクトは、ファッションモール様向けにアパレルショップの会員証をデジタル化するLINEミニアプリを開発するものです。

## プロジェクト構成

```
apparel-membership-card/
├── server/           # バックエンドAPI (Express + TypeScript)
├── web/              # フロントエンド (React + Vite)
├── infra/            # IaC (AWS CDK)
├── shared/           # 共通ユーティリティ
└── e2e/              # E2Eテスト (Playwright)
```

## 技術スタック

### フロントエンド
- React
- Vite
- TypeScript
- Tailwind CSS
- SWR

### バックエンド
- Express.js
- TypeScript
- DynamoDB
- AWS Lambda (Serverless Express)

### インフラ
- AWS CDK
- API Gateway
- CloudFront + S3

## 開発環境セットアップ

### 前提条件
- Node.js v18以上
- pnpm
- AWS CLI (設定済み)

### インストール

```bash
pnpm install
```

### 開発サーバー起動

```bash
# フロントエンド
pnpm --filter web dev

# バックエンド
pnpm --filter server dev
```

## アーキテクチャ

レイヤードアーキテクチャを採用しています。

- **Handler**: APIエンドポイント
- **Controller**: リクエストバリデーション
- **Use Case**: ビジネスロジック
- **Domain**: ドメインモデル・リポジトリインターフェース
- **Infrastructure**: リポジトリ実装・外部API連携

詳細は [レイヤードアーキテクチャ設計](../wiki/3.設計/レイヤードアーキテクチャ設計.md) を参照してください。

## 関連ドキュメント

- [Wiki](../wiki/)
- [GitHub Issues](../issues/)
- [DB設計](../wiki/3.設計/DB設計.md)
