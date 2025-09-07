import Link from "next/link";

type Row = {
  id: string;
  shippingNo: string;
  sku: string;
  title: string;
  serial: string;
  eta: string; // yyyy-mm-dd
};

const items: Row[] = [
  { id: "P-001", shippingNo: "AB123456789JP", sku: "SKU-1001", title: "Bluetooth ヘッドセット", serial: "SN-A1B2C3", eta: "2025-09-12" },
  { id: "P-002", shippingNo: "AB223456789JP", sku: "SKU-1002", title: "USB-C ハブ 7in1", serial: "SN-D4E5F6", eta: "2025-09-13" },
  { id: "P-003", shippingNo: "AB323456789JP", sku: "SKU-1003", title: "メカニカルキーボード", serial: "SN-G7H8I9", eta: "2025-09-14" },
  { id: "P-004", shippingNo: "AB423456789JP", sku: "SKU-1004", title: "4K HDMI ケーブル", serial: "SN-J1K2L3", eta: "2025-09-15" },
  { id: "P-005", shippingNo: "AB523456789JP", sku: "SKU-1005", title: "モバイルバッテリー 10000mAh", serial: "SN-M4N5O6", eta: "2025-09-16" },
  { id: "P-006", shippingNo: "AB623456789JP", sku: "SKU-1006", title: "スマートウォッチ", serial: "SN-P7Q8R9", eta: "2025-09-16" },
  { id: "P-007", shippingNo: "AB723456789JP", sku: "SKU-1007", title: "ワイヤレスマウス", serial: "SN-S1T2U3", eta: "2025-09-17" },
  { id: "P-008", shippingNo: "AB823456789JP", sku: "SKU-1008", title: "ゲーミングマウスパッド", serial: "SN-V4W5X6", eta: "2025-09-18" },
  { id: "P-009", shippingNo: "AB923456789JP", sku: "SKU-1009", title: "USB-C ケーブル 1m", serial: "SN-Y7Z8A9", eta: "2025-09-19" },
  { id: "P-010", shippingNo: "AB023456789JP", sku: "SKU-1010", title: "Webカメラ HD", serial: "SN-B1C2D3", eta: "2025-09-20" },
];

export default function PendingDeliveryPage() {
  return (
    <section>
      <h1 className="text-xl font-semibold mb-4">納品前</h1>

      <div className="bg-white rounded-lg border border-black/5 shadow-sm overflow-hidden">
        <div className="px-4 py-3 border-b border-black/5">
          <p className="text-sm text-black/60">新規出品した商品で、今後納品する商品一覧</p>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-[860px] w-full text-sm">
            <thead className="bg-[#f4f6f8] text-black/70">
              <tr>
                <th className="text-left font-semibold px-3 py-2 border-b border-black/5">発送番号</th>
                <th className="text-left font-semibold px-3 py-2 border-b border-black/5">SKU番号</th>
                <th className="text-left font-semibold px-3 py-2 border-b border-black/5">商品タイトル</th>
                <th className="text-left font-semibold px-3 py-2 border-b border-black/5">シリアル番号</th>
                <th className="text-left font-semibold px-3 py-2 border-b border-black/5">発送予定日</th>
                <th className="text-right font-semibold px-3 py-2 border-b border-black/5">出荷</th>
              </tr>
            </thead>
            <tbody>
              {items.map((row) => (
                <tr key={row.id} className="odd:bg-white even:bg-[#fafbfc]">
                  <td className="px-3 py-2 align-top border-t border-black/5">{row.shippingNo}</td>
                  <td className="px-3 py-2 align-top border-t border-black/5">{row.sku}</td>
                  <td className="px-3 py-2 align-top border-t border-black/5">{row.title}</td>
                  <td className="px-3 py-2 align-top border-t border-black/5">{row.serial}</td>
                  <td className="px-3 py-2 align-top border-t border-black/5">{row.eta}</td>
                  <td className="px-3 py-2 align-top border-t border-black/5 text-right">
                    <Link
                      href="/tool/shipping"
                      className="inline-flex items-center px-3 py-1.5 rounded bg-[#223248] text-white text-xs hover:opacity-90"
                    >
                      出荷
                    </Link>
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
