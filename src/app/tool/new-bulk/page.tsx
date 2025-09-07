"use client";

import { useEffect, useState } from "react";

type Row = {
  shippingNo: string;
  sku: string;
  title: string;
  serial: string;
  eta: string; // yyyy-mm-dd
};

const makeEmptyRow = (): Row => ({
  shippingNo: "",
  sku: "",
  title: "",
  serial: "",
  eta: "",
});

export default function NewBulkPage() {
  const [rows, setRows] = useState<Row[]>(Array.from({ length: 5 }, makeEmptyRow));
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<null | { type: "success" | "error"; text: string }>(null);

  const addRow = (count = 1) =>
    setRows((r) => [...r, ...Array.from({ length: count }, makeEmptyRow)]);

  const clearAll = () => setRows([makeEmptyRow()]);

  const update = (i: number, key: keyof Row, value: string) => {
    setRows((prev) => {
      const next = [...prev];
      next[i] = { ...next[i], [key]: value };
      return next;
    });
  };

  const filledCount = rows.filter((r) => Object.values(r).some((v) => v.trim() !== "")).length;
  const canRegister = filledCount > 0 && !submitting;

  const handleRegister = async () => {
    if (filledCount === 0) {
      setResult({ type: "error", text: "登録対象の行がありません" });
      return;
    }
    setSubmitting(true);
    // モック: API 呼び出しの代わりに待機
    await new Promise((r) => setTimeout(r, 700));
    setSubmitting(false);
    setResult({ type: "success", text: `モック: ${filledCount} 件を登録しました` });
  };

  useEffect(() => {
    if (!result) return;
    const t = setTimeout(() => setResult(null), 2500);
    return () => clearTimeout(t);
  }, [result]);

  return (
    <section>
      <h1 className="text-xl font-semibold mb-4">新規出品（一括）</h1>

      {/* 操作バー */}
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <button
          onClick={() => addRow(1)}
          className="px-3 py-1.5 text-sm rounded bg-[#223248] text-white hover:opacity-90"
        >
          行を追加
        </button>
        <button
          onClick={() => addRow(5)}
          className="px-3 py-1.5 text-sm rounded bg-black/5 hover:bg-black/10"
        >
          5行追加
        </button>
        <button
          onClick={clearAll}
          className="px-3 py-1.5 text-sm rounded text-[#c1121f] hover:bg-[#c1121f]/10"
        >
          すべてクリア
        </button>
        <span className="text-xs text-black/50 ml-auto">{rows.length} 行</span>
      </div>

      {result && (
        <div
          className={`mb-3 px-3 py-2 rounded border text-sm ${
            result.type === "success"
              ? "bg-[#e9f8f1] border-[#b6ead3] text-[#0a6c44]"
              : "bg-[#fff4f4] border-[#ffd6d6] text-[#9b1c1c]"
          }`}
        >
          {result.text}
        </div>
      )}

      {/* 入力テーブル */}
      <div className="bg-white rounded-lg border border-black/5 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-[720px] w-full text-sm">
            <thead className="bg-[#f4f6f8] text-black/70">
              <tr>
                <th className="text-left font-semibold px-3 py-2 border-b border-black/5">発送番号</th>
                <th className="text-left font-semibold px-3 py-2 border-b border-black/5">SKU番号</th>
                <th className="text-left font-semibold px-3 py-2 border-b border-black/5">商品タイトル</th>
                <th className="text-left font-semibold px-3 py-2 border-b border-black/5">シリアル番号</th>
                <th className="text-left font-semibold px-3 py-2 border-b border-black/5">発送予定日</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i} className="odd:bg-white even:bg-[#fafbfc]">
                  <td className="px-3 py-2 align-top border-t border-black/5">
                    <input
                      aria-label={`発送番号 ${i + 1}`}
                      value={row.shippingNo}
                      onChange={(e) => update(i, "shippingNo", e.target.value)}
                      placeholder="AB123456789JP"
                      className="w-full bg-white rounded border border-black/10 px-2 py-1 focus:outline-none focus:ring-2 focus:ring-[#223248]/20"
                    />
                  </td>
                  <td className="px-3 py-2 align-top border-t border-black/5">
                    <input
                      aria-label={`SKU番号 ${i + 1}`}
                      value={row.sku}
                      onChange={(e) => update(i, "sku", e.target.value)}
                      placeholder="SKU-001"
                      className="w-full bg-white rounded border border-black/10 px-2 py-1 focus:outline-none focus:ring-2 focus:ring-[#223248]/20"
                    />
                  </td>
                  <td className="px-3 py-2 align-top border-t border-black/5">
                    <input
                      aria-label={`商品タイトル ${i + 1}`}
                      value={row.title}
                      onChange={(e) => update(i, "title", e.target.value)}
                      placeholder="商品タイトルを入力"
                      className="w-full bg-white rounded border border-black/10 px-2 py-1 focus:outline-none focus:ring-2 focus:ring-[#223248]/20"
                    />
                  </td>
                  <td className="px-3 py-2 align-top border-t border-black/5">
                    <input
                      aria-label={`シリアル番号 ${i + 1}`}
                      value={row.serial}
                      onChange={(e) => update(i, "serial", e.target.value)}
                      placeholder="SN-XXXX"
                      className="w-full bg-white rounded border border-black/10 px-2 py-1 focus:outline-none focus:ring-2 focus:ring-[#223248]/20"
                    />
                  </td>
                  <td className="px-3 py-2 align-top border-t border-black/5">
                    <input
                      aria-label={`発送予定日 ${i + 1}`}
                      type="date"
                      value={row.eta}
                      onChange={(e) => update(i, "eta", e.target.value)}
                      className="w-full bg-white rounded border border-black/10 px-2 py-1 focus:outline-none focus:ring-2 focus:ring-[#223248]/20"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-3 py-2 border-t border-black/5 bg-white flex items-center gap-2">
          <button
            onClick={() => addRow(1)}
            className="px-3 py-1.5 text-sm rounded bg-[#223248] text-white hover:opacity-90"
          >
            行を追加
          </button>
          <span className="text-xs text-black/45">必要な行数だけ追加できます。</span>
          <button
            onClick={handleRegister}
            disabled={!canRegister}
            className={`ml-auto px-3 py-1.5 text-sm rounded text-white ${
              canRegister ? "bg-[#10b981] hover:opacity-90" : "bg-[#10b981]/50 cursor-not-allowed"
            }`}
          >
            {submitting ? "登録中..." : `登録 (${filledCount}件)`}
          </button>
        </div>
      </div>
    </section>
  );
}
