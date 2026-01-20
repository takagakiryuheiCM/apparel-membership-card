import { Link } from "react-router-dom";
import useSWR from "swr";

type MembershipCard = {
  memberId: string;
  shopCode: string;
  shopName: string;
  status: "temporary" | "active" | "inactive";
  expiresAt?: string;
};

const fetcher = (url: string) => fetch(url).then((res) => res.json());

const getStatusLabel = (status: MembershipCard["status"]) => {
  switch (status) {
    case "temporary":
      return { label: "仮会員", color: "bg-yellow-100 text-yellow-800" };
    case "active":
      return { label: "本会員", color: "bg-green-100 text-green-800" };
    case "inactive":
      return { label: "無効", color: "bg-gray-100 text-gray-600" };
  }
};

/**
 * 会員証一覧ページ
 */
export const MembershipCardListPage = () => {
  const { data, error, isLoading } = useSWR<{ cards: MembershipCard[] }>(
    "/api/membership-cards",
    fetcher
  );

  if (isLoading) {
    return <div className="p-4 text-center text-gray-500">読み込み中...</div>;
  }

  if (error) {
    return <div className="p-4 text-center text-red-500">エラーが発生しました</div>;
  }

  const cards = data?.cards ?? [];

  if (cards.length === 0) {
    return (
      <div className="p-4 space-y-4">
        <h2 className="text-xl font-bold text-gray-900">会員証一覧</h2>
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <p className="text-gray-500 mb-4">会員証がありません</p>
          <Link
            to="/shops"
            className="text-blue-600 font-bold hover:underline"
          >
            店舗一覧から会員証を発行する →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-xl font-bold text-gray-900">会員証一覧</h2>

      <ul className="space-y-3">
        {cards.map((card) => {
          const statusInfo = getStatusLabel(card.status);
          return (
            <li key={card.memberId}>
              <Link
                to={`/membership-cards/${card.memberId}`}
                className="block bg-white rounded-lg p-4 shadow border border-gray-200"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-gray-900">{card.shopName}</h3>
                    <p className="text-sm text-gray-500">
                      会員番号: {card.memberId}
                    </p>
                  </div>
                  <span
                    className={`px-2 py-1 rounded text-xs font-bold ${statusInfo.color}`}
                  >
                    {statusInfo.label}
                  </span>
                </div>
                {card.status === "temporary" && card.expiresAt && (
                  <p className="text-xs text-red-500 mt-2">
                    有効期限: {new Date(card.expiresAt).toLocaleString("ja-JP")}
                  </p>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
