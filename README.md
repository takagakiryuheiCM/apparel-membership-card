# Apparel Membership Card

アパレル会員カードシステム

## 概要

このプロジェクトは、アパレルブランド向けの会員カード管理システムです。

## 技術スタック

- **Backend**: Express + TypeScript
- **Database**: DynamoDB
- **Infrastructure**: AWS CDK
- **Architecture**: レイヤードアーキテクチャ

## プロジェクト構成

```
apparel-membership-card/
├── src/
│   ├── domain/          # ドメインモデル
│   ├── repository/      # リポジトリ層
│   ├── usecase/         # ユースケース層
│   ├── handler/         # ハンドラー層
│   └── infrastructure/  # インフラストラクチャ層
├── cdk/                 # CDKスタック定義
├── tests/               # テスト
└── package.json
```

## セットアップ

### 必要な環境

- Node.js (v18以上)
- AWS CLI
- AWS CDK

### インストール

```bash
npm install
```

### 開発環境の起動

```bash
npm run dev
```

## 開発ガイド

このプロジェクトはレイヤードアーキテクチャに基づいて実装されています。

- **ドメインモデル**: ビジネスロジックとエンティティ
- **リポジトリ**: データアクセス層
- **ユースケース**: アプリケーションロジック
- **ハンドラー**: APIエンドポイントの実装

詳細な実装ガイドについては、`.claude/skills/server-api-implementation/SKILL.md`を参照してください。

## ライセンス

[ライセンス情報を記載]
