import Link from "next/link";

type Row = {
  id: string;
  shippingNo: string;
  sku: string;
  title: string;
  serial: string;
  shippedAt: string; // yyyy-mm-dd
  arrival: "到着" | "未到着";
};

const items: Row[] = [
  { id: "S-001", shippingNo: "AB123456789JP", sku: "SKU-1001", title: "Bluetooth ヘッドセット", serial: "SN-A1B2C3", shippedAt: "2025-09-09", arrival: "未到着" },
  { id: "S-002", shippingNo: "AB223456789JP", sku: "SKU-1002", title: "USB-C ハブ 7in1", serial: "SN-D4E5F6", shippedAt: "2025-09-08", arrival: "到着" },
  { id: "S-003", shippingNo: "AB323456789JP", sku: "SKU-1003", title: "メカニカルキーボード", serial: "SN-G7H8I9", shippedAt: "2025-09-07", arrival: "未到着" },
  { id: "S-004", shippingNo: "AB423456789JP", sku: "SKU-1004", title: "4K HDMI ケーブル", serial: "SN-J1K2L3", shippedAt: "2025-09-06", arrival: "到着" },
  { id: "S-005", shippingNo: "AB523456789JP", sku: "SKU-1005", title: "モバイルバッテリー 10000mAh", serial: "SN-M4N5O6", shippedAt: "2025-09-06", arrival: "未到着" },
  { id: "S-006", shippingNo: "AB623456789JP", sku: "SKU-1006", title: "スマートウォッチ", serial: "SN-P7Q8R9", shippedAt: "2025-09-05", arrival: "到着" },
  { id: "S-007", shippingNo: "AB723456789JP", sku: "SKU-1007", title: "ワイヤレスマウス", serial: "SN-S1T2U3", shippedAt: "2025-09-05", arrival: "未到着" },
  { id: "S-008", shippingNo: "AB823456789JP", sku: "SKU-1008", title: "ゲーミングマウスパッド", serial: "SN-V4W5X6", shippedAt: "2025-09-04", arrival: "到着" },
  { id: "S-009", shippingNo: "AB923456789JP", sku: "SKU-1009", title: "USB-C ケーブル 1m", serial: "SN-Y7Z8A9", shippedAt: "2025-09-04", arrival: "未到着" },
  { id: "S-010", shippingNo: "AB023456789JP", sku: "SKU-1010", title: "Webカメラ HD", serial: "SN-B1C2D3", shippedAt: "2025-09-03", arrival: "到着" },
];

export default function ShippingPage() {
  return (
    <section>
      <h1 className="text-xl font-semibold mb-4">発送中</h1>

      <div className="bg-white rounded-lg border border-black/5 shadow-sm overflow-hidden">
        <div className="px-4 py-3 border-b border-black/5">
          <p className="text-sm text-black/60">発送中の商品一覧</p>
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
                <th className="text-left font-semibold px-3 py-2 border-b border-black/5">到着状況</th>
                <th className="text-right font-semibold px-3 py-2 border-b border-black/5">出荷状況</th>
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
                  <td className="px-3 py-2 align-top border-t border-black/5">
                    {row.arrival === "到着" ? (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs bg-[#e9f8f1] text-[#0a6c44] border border-[#b6ead3]">
                        到着
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs bg-[#fff4f4] text-[#9b1c1c] border border-[#ffd6d6]">
                        未到着
                      </span>
                    )}
                  </td>
                  <td className="px-3 py-2 align-top border-t border-black/5 text-right">
                    <Link
                      href="/tool/pending-delivery"
                      className="inline-flex items-center px-3 py-1.5 rounded bg-[#223248] text-white text-xs hover:opacity-90"
                    >
                      出荷前に戻す
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-3 py-2 border-t border-black/5 bg-white text-xs text-black/50">
          全 {items.length} 件（到着 {items.filter((i) => i.arrival === "到着").length} 件 / 未到着 {items.filter((i) => i.arrival === "未到着").length} 件）
        </div>
      </div>
    </section>
  );
}
