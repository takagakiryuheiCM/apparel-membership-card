import { Link } from "react-router-dom";

/**
 * トップページ
 */
export const TopPage = () => {
  return (
    <div className="p-4 space-y-6">
      <section className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-2">
          ようこそ！
        </h2>
        <p className="text-gray-600 text-sm">
          ファッションモールの会員証アプリです。
          複数店舗の会員証を一つのアプリで管理できます。
        </p>
      </section>

      <section className="space-y-3">
        <Link
          to="/membership-cards"
          className="block bg-blue-600 text-white rounded-lg p-4 shadow hover:bg-blue-700 transition"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold">会員証一覧</h3>
              <p className="text-sm text-blue-100">
                お持ちの会員証を確認
              </p>
            </div>
            <span className="text-2xl">→</span>
          </div>
        </Link>

        <Link
          to="/shops"
          className="block bg-white rounded-lg p-4 shadow border border-gray-200 hover:border-blue-300 transition"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-gray-900">店舗一覧</h3>
              <p className="text-sm text-gray-500">
                新しい会員証を発行
              </p>
            </div>
            <span className="text-2xl text-gray-400">→</span>
          </div>
        </Link>
      </section>
    </div>
  );
};
