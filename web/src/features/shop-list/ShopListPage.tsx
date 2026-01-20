import { useState } from "react";
import { Link } from "react-router-dom";
import useSWR from "swr";

type Shop = {
  shopCode: string;
  shopName: string;
  areaName: string;
  address: string;
};

const fetcher = (url: string) => fetch(url).then((res) => res.json());

/**
 * 店舗一覧ページ
 */
export const ShopListPage = () => {
  const [keyword, setKeyword] = useState("");
  const { data, error, isLoading } = useSWR<{ shops: Shop[] }>(
    "/api/shops",
    fetcher
  );

  if (isLoading) {
    return <div className="p-4 text-center text-gray-500">読み込み中...</div>;
  }

  if (error) {
    return <div className="p-4 text-center text-red-500">エラーが発生しました</div>;
  }

  const shops = data?.shops ?? [];
  const filteredShops = shops.filter(
    (shop) =>
      shop.shopName.includes(keyword) || shop.areaName.includes(keyword)
  );

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-xl font-bold text-gray-900">店舗一覧</h2>

      <input
        type="text"
        placeholder="店舗名・エリアで検索"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
      />

      <ul className="space-y-3">
        {filteredShops.map((shop) => (
          <li key={shop.shopCode}>
            <Link
              to={`/shops/${shop.shopCode}`}
              className="block bg-white rounded-lg p-4 shadow border border-gray-200"
            >
              <h3 className="font-bold text-gray-900">{shop.shopName}</h3>
              <p className="text-sm text-gray-500">{shop.areaName}</p>
              <p className="text-sm text-gray-400 mt-1">{shop.address}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};
