# アパレル会員証LINEミニアプリ - ソースリポジトリ

## リポジトリ概要

このリポジトリは、アパレル会員証LINEミニアプリのソースコードを管理しています。

## プロジェクト構成

```
apparel-membership-card/
├── server/           # バックエンドAPI
├── web/              # フロントエンド
├── infra/            # IaC (AWS CDK)
├── shared/           # 共通ユーティリティ
└── e2e/              # E2Eテスト
```

## 関連リポジトリ

- **コンテキストリポジトリ**: 議事録・Issue・設計書を管理
  - `../wiki/` - 設計ドキュメント
  - `../issues/` - GitHub Issues

## 開発ガイド

### 実行コマンド

```bash
# 開発サーバー起動
pnpm dev

# ビルド
pnpm build

# テスト
pnpm test

# 型チェック
pnpm typecheck
```

### アーキテクチャ

レイヤードアーキテクチャを採用。詳細は wiki を参照。

- **Handler**: APIエンドポイント
- **Controller**: リクエストバリデーション
- **Use Case**: ビジネスロジック
- **Domain**: ドメインモデル
- **Infrastructure**: リポジトリ実装

## 仕様・要件を確認する場合

1. **機能要件**: `../wiki/2.要件定義/機能要件.md`
2. **DB設計**: `../wiki/3.設計/DB設計.md`
3. **API設計**: `../wiki/3.設計/API設計.md`
4. **Issue詳細**: `../issues/`
