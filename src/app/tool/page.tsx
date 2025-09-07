import Link from "next/link";

export default function ToolHome() {
  // モック用お知らせデータ（必要に応じて編集してください）
  const news: { id: string; date: string; title: string; body?: string; badge?: string }[] = [
    {
      id: "n1",
      date: "2025-09-07",
      title: "台風接近の影響により一部地域で配達遅延が発生しています",
      badge: "遅延情報",
    },
    {
      id: "n2",
      date: "2025-09-05",
      title: "システムメンテナンスのお知らせ（9/10 02:00-04:00）",
      badge: "メンテ",
    },
    {
      id: "n3",
      date: "2025-09-01",
      title: "海外発送の燃油サーチャージ改定について",
      badge: "料金",
    },
  ];

  // ステータス件数（ダミー）
  const stats = [
    {
      key: "pending",
      label: "納品前",
      count: 8,
      href: "/tool/pending-delivery",
      color: "#f59e0b", // amber-500
    },
    {
      key: "shipping",
      label: "発送中",
      count: 12,
      href: "/tool/shipping",
      color: "#3b82f6", // blue-500
    },
    {
      key: "arrived",
      label: "到着済",
      count: 27,
      href: "/tool/arrived",
      color: "#10b981", // emerald-500
    },
  ];

  return (
    <section>
      <h1 className="text-xl font-semibold mb-4">ホーム</h1>

      {/* お知らせ */}
      <div className="bg-white rounded-lg border border-black/5 shadow-sm overflow-hidden">
        <div className="px-4 sm:px-5 py-3 border-b border-black/5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-block w-1.5 h-4 rounded-sm bg-[#223248]" />
            <h2 className="text-sm font-semibold tracking-wide">お知らせ</h2>
          </div>
          <span className="text-[11px] text-black/50">最新 {news.length} 件</span>
        </div>
        <ul className="divide-y divide-black/5">
          {news.map((n) => (
            <li key={n.id} className="px-4 sm:px-5 py-3">
              <div className="flex items-start gap-3">
                <div className="pt-0.5">
                  <span className="inline-flex items-center px-1.5 py-0.5 text-[10px] rounded bg-[#223248] text-white/95">
                    {n.badge ?? "情報"}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium leading-6 text-[#223248] truncate">
                    {n.title}
                  </p>
                  <p className="text-xs text-black/50 mt-0.5">{n.date}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* ステータス */}
      <div className="mt-6">
        <h3 className="text-sm font-semibold mb-2 text-black/70">ステータス</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {stats.map((s) => (
            <Link key={s.key} href={s.href} className="group">
              <div className="bg-white rounded-lg border border-black/5 shadow-sm overflow-hidden transition shadow-none group-hover:shadow-md">
                <div className="h-1" style={{ backgroundColor: s.color }} />
                <div className="px-4 py-3 flex items-center justify-between">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-black/80">{s.label}</p>
                    <p className="text-xs text-black/45 mt-0.5">一覧を開く</p>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-bold leading-none" style={{ color: s.color }}>
                      {s.count}
                    </span>
                    <span className="block text-[11px] text-black/50 mt-1">件</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
