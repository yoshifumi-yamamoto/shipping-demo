"use client";

import { useEffect, useState } from "react";

type Form = {
  shippingNo: string;
  sku: string;
  title: string;
  serial: string;
  eta: string; // yyyy-mm-dd
};

const emptyForm: Form = { shippingNo: "", sku: "", title: "", serial: "", eta: "" };

export default function NewSinglePage() {
  const [form, setForm] = useState<Form>({ ...emptyForm });
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<null | { type: "success" | "error"; text: string }>(null);

  const update = (key: keyof Form, value: string) => setForm((f) => ({ ...f, [key]: value }));

  const handleClear = () => setForm({ ...emptyForm });

  const validate = () => {
    if (!form.shippingNo.trim() || !form.sku.trim() || !form.title.trim()) {
      setResult({ type: "error", text: "発送番号・SKU番号・商品タイトルは必須です" });
      return false;
    }
    return true;
  };

  const handleRegister = async () => {
    if (!validate()) return;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 700));
    setSubmitting(false);
    setResult({ type: "success", text: "モック: 1件を登録しました" });
    // 必要であればクリア
    // setForm({ ...emptyForm });
  };

  useEffect(() => {
    if (!result) return;
    const t = setTimeout(() => setResult(null), 2500);
    return () => clearTimeout(t);
  }, [result]);

  return (
    <section>
      <h1 className="text-xl font-semibold mb-4">新規出品（単品）</h1>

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

      <div className="bg-white rounded-lg border border-black/5 shadow-sm overflow-hidden">
        <div className="px-4 py-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-black/60 mb-1">発送番号</label>
              <input
                value={form.shippingNo}
                onChange={(e) => update("shippingNo", e.target.value)}
                placeholder="AB123456789JP"
                className="w-full bg-white rounded border border-black/10 px-2 py-2 focus:outline-none focus:ring-2 focus:ring-[#223248]/20"
              />
            </div>
            <div>
              <label className="block text-xs text-black/60 mb-1">SKU番号</label>
              <input
                value={form.sku}
                onChange={(e) => update("sku", e.target.value)}
                placeholder="SKU-001"
                className="w-full bg-white rounded border border-black/10 px-2 py-2 focus:outline-none focus:ring-2 focus:ring-[#223248]/20"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs text-black/60 mb-1">商品タイトル</label>
              <input
                value={form.title}
                onChange={(e) => update("title", e.target.value)}
                placeholder="商品タイトルを入力"
                className="w-full bg-white rounded border border-black/10 px-2 py-2 focus:outline-none focus:ring-2 focus:ring-[#223248]/20"
              />
            </div>
            <div>
              <label className="block text-xs text-black/60 mb-1">シリアル番号</label>
              <input
                value={form.serial}
                onChange={(e) => update("serial", e.target.value)}
                placeholder="SN-XXXX"
                className="w-full bg-white rounded border border-black/10 px-2 py-2 focus:outline-none focus:ring-2 focus:ring-[#223248]/20"
              />
            </div>
            <div>
              <label className="block text-xs text-black/60 mb-1">発送予定日</label>
              <input
                type="date"
                value={form.eta}
                onChange={(e) => update("eta", e.target.value)}
                className="w-full bg-white rounded border border-black/10 px-2 py-2 focus:outline-none focus:ring-2 focus:ring-[#223248]/20"
              />
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2">
            <button
              onClick={handleRegister}
              disabled={submitting}
              className={`px-3 py-1.5 text-sm rounded text-white ${
                submitting ? "bg-[#10b981]/50 cursor-not-allowed" : "bg-[#10b981] hover:opacity-90"
              }`}
            >
              {submitting ? "登録中..." : "登録"}
            </button>
            <button
              onClick={handleClear}
              disabled={submitting}
              className="px-3 py-1.5 text-sm rounded text-[#c1121f] hover:bg-[#c1121f]/10"
            >
              クリア
            </button>
            <span className="text-xs text-black/45 ml-auto">必須: 発送番号 / SKU番号 / 商品タイトル</span>
          </div>
        </div>
      </div>
    </section>
  );
}
