"use client";

type Row = {
  id: string;
  shippingNo: string;
  sku: string;
  title: string;
  serial: string;
  shippedAt: string; // yyyy-mm-dd
  arrivedAt: string; // yyyy-mm-dd
  photoAt: string; // yyyy-mm-dd
};

const items: Row[] = [
  { id: "PHT-001", shippingNo: "AB123456789JP", sku: "SKU-1001", title: "Bluetooth ヘッドセット", serial: "SN-A1B2C3", shippedAt: "2025-09-06", arrivedAt: "2025-09-09", photoAt: "2025-09-10" },
  { id: "PHT-002", shippingNo: "AB223456789JP", sku: "SKU-1002", title: "USB-C ハブ 7in1", serial: "SN-D4E5F6", shippedAt: "2025-09-05", arrivedAt: "2025-09-08", photoAt: "2025-09-09" },
  { id: "PHT-003", shippingNo: "AB323456789JP", sku: "SKU-1003", title: "メカニカルキーボード", serial: "SN-G7H8I9", shippedAt: "2025-09-04", arrivedAt: "2025-09-07", photoAt: "2025-09-08" },
  { id: "PHT-004", shippingNo: "AB423456789JP", sku: "SKU-1004", title: "4K HDMI ケーブル", serial: "SN-J1K2L3", shippedAt: "2025-09-04", arrivedAt: "2025-09-06", photoAt: "2025-09-07" },
  { id: "PHT-005", shippingNo: "AB523456789JP", sku: "SKU-1005", title: "モバイルバッテリー 10000mAh", serial: "SN-M4N5O6", shippedAt: "2025-09-03", arrivedAt: "2025-09-06", photoAt: "2025-09-06" },
  { id: "PHT-006", shippingNo: "AB623456789JP", sku: "SKU-1006", title: "スマートウォッチ", serial: "SN-P7Q8R9", shippedAt: "2025-09-02", arrivedAt: "2025-09-05", photoAt: "2025-09-05" },
  { id: "PHT-007", shippingNo: "AB723456789JP", sku: "SKU-1007", title: "ワイヤレスマウス", serial: "SN-S1T2U3", shippedAt: "2025-09-02", arrivedAt: "2025-09-05", photoAt: "2025-09-05" },
  { id: "PHT-008", shippingNo: "AB823456789JP", sku: "SKU-1008", title: "ゲーミングマウスパッド", serial: "SN-V4W5X6", shippedAt: "2025-09-01", arrivedAt: "2025-09-03", photoAt: "2025-09-04" },
  { id: "PHT-009", shippingNo: "AB923456789JP", sku: "SKU-1009", title: "USB-C ケーブル 1m", serial: "SN-Y7Z8A9", shippedAt: "2025-09-01", arrivedAt: "2025-09-03", photoAt: "2025-09-03" },
  { id: "PHT-010", shippingNo: "AB023456789JP", sku: "SKU-1010", title: "Webカメラ HD", serial: "SN-B1C2D3", shippedAt: "2025-08-31", arrivedAt: "2025-09-02", photoAt: "2025-09-02" },
];

export default function PhotosPage() {
  return (
    <section>
      <h1 className="text-xl font-semibold mb-1">撮影済写真</h1>
      <p className="text-xs text-black/60 mb-4">撮影データは1週間後に自動削除されます。必要なデータはお早めにダウンロードしてください。</p>

      <div className="bg-white rounded-lg border border-black/5 shadow-sm overflow-hidden">
        <div className="px-4 py-3 border-b border-black/5">
          <p className="text-sm text-black/60">撮影済のデータ一覧（ダミー）</p>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-[980px] w-full text-sm">
            <thead className="bg-[#f4f6f8] text-black/70">
              <tr>
                <th className="text-left font-semibold px-3 py-2 border-b border-black/5">発送番号</th>
                <th className="text-left font-semibold px-3 py-2 border-b border-black/5">SKU番号</th>
                <th className="text-left font-semibold px-3 py-2 border-b border-black/5">商品タイトル</th>
                <th className="text-left font-semibold px-3 py-2 border-b border-black/5">シリアル番号</th>
                <th className="text-left font-semibold px-3 py-2 border-b border-black/5">発送日</th>
                <th className="text-left font-semibold px-3 py-2 border-b border-black/5">到着日</th>
                <th className="text-left font-semibold px-3 py-2 border-b border-black/5">撮影日</th>
                <th className="text-right font-semibold px-3 py-2 border-b border-black/5">ダウンロード</th>
              </tr>
            </thead>
            <tbody>
              {items.map((row) => (
                <tr key={row.id} className="odd:bg-white even:bg-[#fafbfc]">
                  <td className="px-3 py-2 align-top border-t border-black/5">{row.shippingNo}</td>
                  <td className="px-3 py-2 align-top border-t border-black/5">{row.sku}</td>
                  <td className="px-3 py-2 align-top border-t border-black/5">{row.title}</td>
                  <td className="px-3 py-2 align-top border-t border-black/5">{row.serial}</td>
                  <td className="px-3 py-2 align-top border-t border-black/5">{row.shippedAt}</td>
                  <td className="px-3 py-2 align-top border-t border-black/5">{row.arrivedAt}</td>
                  <td className="px-3 py-2 align-top border-t border-black/5">{row.photoAt}</td>
                  <td className="px-3 py-2 align-top border-t border-black/5 text-right">
                    <button
                      type="button"
                      className="inline-flex items-center px-3 py-1.5 rounded bg-[#223248] text-white text-xs hover:opacity-90"
                      onClick={() => alert("モック: ダウンロードを開始します")}
                    >
                      ダウンロード
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-3 py-2 border-t border-black/5 bg-white text-xs text-black/50">
          全 {items.length} 件
        </div>
      </div>
    </section>
  );
}
