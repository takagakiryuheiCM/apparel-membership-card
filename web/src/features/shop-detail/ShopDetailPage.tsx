import { useParams, useNavigate } from "react-router-dom";
import useSWR from "swr";
import { useState } from "react";

type Shop = {
  shopCode: string;
  shopName: string;
  shopNameKana: string;
  areaName: string;
  prefecture: string;
  city: string;
  address: string;
  phoneNumber: string;
  businessHours: string;
};

const fetcher = (url: string) => fetch(url).then((res) => res.json());

/**
 * 店舗詳細ページ
 */
export const ShopDetailPage = () => {
  const { shopCode } = useParams<{ shopCode: string }>();
  const navigate = useNavigate();
  const [isIssuing, setIsIssuing] = useState(false);

  const { data, error, isLoading } = useSWR<Shop>(
    `/api/shops/${shopCode}`,
    fetcher
  );

  const handleIssueTempCard = async () => {
    if (!shopCode) return;

    setIsIssuing(true);
    try {
      const response = await fetch("/api/membership-cards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ shopCode }),
      });

      if (response.ok) {
        const result = await response.json();
        navigate(`/membership-cards/${result.memberId}`);
      }
    } catch {
      alert("仮会員証の発行に失敗しました");
    } finally {
      setIsIssuing(false);
    }
  };

  if (isLoading) {
    return <div className="p-4 text-center text-gray-500">読み込み中...</div>;
  }

  if (error || !data) {
    return <div className="p-4 text-center text-red-500">エラーが発生しました</div>;
  }

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-xl font-bold text-gray-900">{data.shopName}</h2>
      <p className="text-sm text-gray-500">{data.shopNameKana}</p>

      <div className="bg-white rounded-lg shadow p-4 space-y-3">
        <div>
          <label className="text-xs text-gray-500">エリア</label>
          <p className="text-gray-900">{data.areaName}</p>
        </div>

        <div>
          <label className="text-xs text-gray-500">住所</label>
          <p className="text-gray-900">
            {data.prefecture}{data.city}{data.address}
          </p>
        </div>

        <div>
          <label className="text-xs text-gray-500">電話番号</label>
          <p className="text-gray-900">{data.phoneNumber}</p>
        </div>

        <div>
          <label className="text-xs text-gray-500">営業時間</label>
          <p className="text-gray-900">{data.businessHours}</p>
        </div>
      </div>

      <button
        onClick={handleIssueTempCard}
        disabled={isIssuing}
        className="w-full bg-blue-600 text-white rounded-lg py-3 font-bold hover:bg-blue-700 disabled:bg-gray-400 transition"
      >
        {isIssuing ? "発行中..." : "仮会員証を発行する"}
      </button>
    </div>
  );
};
