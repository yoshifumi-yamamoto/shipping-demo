"use client";

import { useState } from "react";

type Row = {
  id: string;
  shippingNo: string;
  sku: string;
  title: string;
  serial: string;
  shippedAt: string; // yyyy-mm-dd
  arrivedAt: string; // yyyy-mm-dd
  photoAt: string; // yyyy-mm-dd
  buyer: string; // 住所等
  method: string; // 希望発送方法
  memo: string;
  labelA: string;
  labelB: string;
  carrier: string;
  trackingNo: string;
  autoMessage: boolean;
};

const initialItems: Row[] = [
  {
    id: "U-001",
    shippingNo: "AB123456789JP",
    sku: "SKU-1001",
    title: "Bluetooth ヘッドセット",
    serial: "SN-A1B2C3",
    shippedAt: "2025-09-06",
    arrivedAt: "2025-09-09",
    photoAt: "2025-09-10",
    buyer: "山田 太郎 / 〒160-0022 東京都新宿区新宿1-2-3 コーポ101",
    method: "ゆうパック",
    memo: "同梱あり",
    labelA: "¥1,020",
    labelB: "¥980",
    carrier: "日本郵便",
    trackingNo: "",
    autoMessage: true,
  },
  {
    id: "U-002",
    shippingNo: "AB223456789JP",
    sku: "SKU-1002",
    title: "USB-C ハブ 7in1",
    serial: "SN-D4E5F6",
    shippedAt: "2025-09-05",
    arrivedAt: "2025-09-08",
    photoAt: "2025-09-09",
    buyer: "John Smith / 221B Baker Street, London NW1 6XE, UK",
    method: "FedEx",
    memo: "海外発送",
    labelA: "$18.20",
    labelB: "$17.50",
    carrier: "FedEx",
    trackingNo: "",
    autoMessage: false,
  },
  {
    id: "U-003",
    shippingNo: "AB323456789JP",
    sku: "SKU-1003",
    title: "メカニカルキーボード",
    serial: "SN-G7H8I9",
    shippedAt: "2025-09-04",
    arrivedAt: "2025-09-07",
    photoAt: "2025-09-08",
    buyer: "佐藤 花子 / 〒530-0001 大阪府大阪市北区梅田2-5-10 XYZビル8F",
    method: "ヤマト宅急便",
    memo: "時間指定あり",
    labelA: "¥900",
    labelB: "¥920",
    carrier: "ヤマト運輸",
    trackingNo: "",
    autoMessage: true,
  },
  {
    id: "U-004",
    shippingNo: "AB423456789JP",
    sku: "SKU-1004",
    title: "4K HDMI ケーブル",
    serial: "SN-J1K2L3",
    shippedAt: "2025-09-04",
    arrivedAt: "2025-09-06",
    photoAt: "2025-09-07",
    buyer: "Jane Doe / 1600 Amphitheatre Pkwy, Mountain View, CA 94043 USA",
    method: "UPS",
    memo: "",
    labelA: "$12.40",
    labelB: "$12.10",
    carrier: "UPS",
    trackingNo: "",
    autoMessage: false,
  },
  {
    id: "U-005",
    shippingNo: "AB523456789JP",
    sku: "SKU-1005",
    title: "モバイルバッテリー 10000mAh",
    serial: "SN-M4N5O6",
    shippedAt: "2025-09-03",
    arrivedAt: "2025-09-06",
    photoAt: "2025-09-06",
    buyer: "陳 小龍 / 100 Nanjing Rd, Shanghai, China",
    method: "DHL",
    memo: "",
    labelA: "$16.70",
    labelB: "$15.95",
    carrier: "DHL",
    trackingNo: "",
    autoMessage: true,
  },
];

export default function UnshippedPage() {
  const [rows, setRows] = useState<Row[]>(initialItems);

  const toggleAuto = (id: string) =>
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, autoMessage: !r.autoMessage } : r)));

  return (
    <section>
      <h1 className="text-xl font-semibold mb-2">未発送</h1>
      <p className="text-xs text-black/60 mb-4">横スクロール可能。バイヤー情報は住所等の想定。自動メッセージはスイッチ、集荷情報はボタン（モック）。</p>

      <div className="bg-white rounded-lg border border-black/5 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-[1400px] w-full text-sm">
            <thead className="bg-[#f4f6f8] text-black/70">
              <tr>
                <th className="text-left font-semibold px-3 py-2 border-b border-black/5">発送番号</th>
                <th className="text-left font-semibold px-3 py-2 border-b border-black/5">SKU番号</th>
                <th className="text-left font-semibold px-3 py-2 border-b border-black/5">商品タイトル</th>
                <th className="text-left font-semibold px-3 py-2 border-b border-black/5">シリアル番号</th>
                <th className="text-left font-semibold px-3 py-2 border-b border-black/5">発送日</th>
                <th className="text-left font-semibold px-3 py-2 border-b border-black/5">到着日</th>
                <th className="text-left font-semibold px-3 py-2 border-b border-black/5">撮影日</th>
                <th className="text-left font-semibold px-3 py-2 border-b border-black/5">バイヤー情報</th>
                <th className="text-left font-semibold px-3 py-2 border-b border-black/5">希望発送方法</th>
                <th className="text-left font-semibold px-3 py-2 border-b border-black/5">メモ</th>
                <th className="text-left font-semibold px-3 py-2 border-b border-black/5">ラベルサイトA最安値</th>
                <th className="text-left font-semibold px-3 py-2 border-b border-black/5">ラベルサイトB最安値</th>
                <th className="text-left font-semibold px-3 py-2 border-b border-black/5">発送業者</th>
                <th className="text-left font-semibold px-3 py-2 border-b border-black/5">追跡番号</th>
                <th className="text-left font-semibold px-3 py-2 border-b border-black/5">自動メッセージ</th>
                <th className="text-right font-semibold px-3 py-2 border-b border-black/5">集荷情報</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className="odd:bg-white even:bg-[#fafbfc]">
                  <td className="px-3 py-2 align-top border-t border-black/5 whitespace-nowrap">{row.shippingNo}</td>
                  <td className="px-3 py-2 align-top border-t border-black/5 whitespace-nowrap">{row.sku}</td>
                  <td className="px-3 py-2 align-top border-t border-black/5">{row.title}</td>
                  <td className="px-3 py-2 align-top border-t border-black/5 whitespace-nowrap">{row.serial}</td>
                  <td className="px-3 py-2 align-top border-t border-black/5 whitespace-nowrap">{row.shippedAt}</td>
                  <td className="px-3 py-2 align-top border-t border-black/5 whitespace-nowrap">{row.arrivedAt}</td>
                  <td className="px-3 py-2 align-top border-t border-black/5 whitespace-nowrap">{row.photoAt}</td>
                  <td className="px-3 py-2 align-top border-t border-black/5 min-w-[280px]">{row.buyer}</td>
                  <td className="px-3 py-2 align-top border-t border-black/5 whitespace-nowrap">{row.method}</td>
                  <td className="px-3 py-2 align-top border-t border-black/5">{row.memo}</td>
                  <td className="px-3 py-2 align-top border-t border-black/5 whitespace-nowrap">{row.labelA}</td>
                  <td className="px-3 py-2 align-top border-t border-black/5 whitespace-nowrap">{row.labelB}</td>
                  <td className="px-3 py-2 align-top border-t border-black/5 whitespace-nowrap">{row.carrier}</td>
                  <td className="px-3 py-2 align-top border-t border-black/5 whitespace-nowrap">{row.trackingNo || "-"}</td>
                  <td className="px-3 py-2 align-top border-t border-black/5">
                    <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={row.autoMessage}
                        onChange={() => toggleAuto(row.id)}
                        className="peer sr-only"
                      />
                      <span className="w-10 h-5 rounded-full bg-black/20 peer-checked:bg-[#10b981] relative transition-colors">
                        <span className="absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-transform peer-checked:translate-x-5" />
                      </span>
                      <span className="text-xs text-black/60">{row.autoMessage ? "ON" : "OFF"}</span>
                    </label>
                  </td>
                  <td className="px-3 py-2 align-top border-t border-black/5 text-right">
                    <button
                      type="button"
                      className="inline-flex items-center px-3 py-1.5 rounded bg-[#223248] text-white text-xs hover:opacity-90"
                      onClick={() => alert("モック: 集荷情報の入力を開始します")}
                    >
                      集荷
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-3 py-2 border-t border-black/5 bg-white text-xs text-black/50">全 {rows.length} 件</div>
      </div>
    </section>
  );
}
