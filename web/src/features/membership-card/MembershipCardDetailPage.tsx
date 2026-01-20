import { useParams } from "react-router-dom";
import useSWR from "swr";

type MembershipCardDetail = {
  memberId: string;
  shopCode: string;
  shopName: string;
  status: "temporary" | "active" | "inactive";
  expiresAt?: string;
  activatedAt?: string;
  point?: number;
  qrCode?: string;
};

const fetcher = (url: string) => fetch(url).then((res) => res.json());

/**
 * 会員証詳細ページ
 */
export const MembershipCardDetailPage = () => {
  const { cardId } = useParams<{ cardId: string }>();

  const { data, error, isLoading } = useSWR<MembershipCardDetail>(
    `/api/membership-cards/${cardId}`,
    fetcher
  );

  if (isLoading) {
    return <div className="p-4 text-center text-gray-500">読み込み中...</div>;
  }

  if (error || !data) {
    return <div className="p-4 text-center text-red-500">エラーが発生しました</div>;
  }

  const isTemporary = data.status === "temporary";

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-xl font-bold text-gray-900">{data.shopName}</h2>

      <div className="bg-gradient-to-r from-blue-500 to-blue-700 rounded-lg shadow-lg p-6 text-white">
        <div className="text-center">
          <p className="text-sm opacity-80">会員番号</p>
          <p className="text-2xl font-bold tracking-wider">{data.memberId}</p>
        </div>

        {data.qrCode && (
          <div className="mt-4 flex justify-center">
            <div className="bg-white p-3 rounded-lg">
              <img
                src={data.qrCode}
                alt="QRコード"
                className="w-32 h-32"
              />
            </div>
          </div>
        )}

        <div className="mt-4 text-center">
          {isTemporary ? (
            <span className="inline-block bg-yellow-400 text-yellow-900 px-3 py-1 rounded text-sm font-bold">
              仮会員証
            </span>
          ) : (
            <span className="inline-block bg-green-400 text-green-900 px-3 py-1 rounded text-sm font-bold">
              本会員証
            </span>
          )}
        </div>
      </div>

      {isTemporary && data.expiresAt && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-yellow-800 text-sm">
            この仮会員証の有効期限は
            <span className="font-bold">
              {new Date(data.expiresAt).toLocaleString("ja-JP")}
            </span>
            までです。店舗でアクティベートして本会員証に切り替えてください。
          </p>
        </div>
      )}

      {!isTemporary && data.point !== undefined && (
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-sm text-gray-500">ポイント残高</p>
          <p className="text-3xl font-bold text-gray-900">
            {data.point.toLocaleString()}
            <span className="text-lg text-gray-500 ml-1">pt</span>
          </p>
        </div>
      )}
    </div>
  );
};
