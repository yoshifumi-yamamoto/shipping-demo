import Link from "next/link";
import type { ReactNode } from "react";

export default function ToolLayout({ children }: { children: ReactNode }) {
  const menu: { label: string; href: string }[] = [
    { label: "ホーム", href: "/tool" },
    { label: "新規出品（単品）", href: "/tool/new-single" },
    { label: "新規出品（一括）", href: "/tool/new-bulk" },
    { label: "納品前", href: "/tool/pending-delivery" },
    { label: "発送中", href: "/tool/shipping" },
    { label: "到着済", href: "/tool/arrived" },
    { label: "撮影済写真", href: "/tool/photos" },
    { label: "在庫一覧", href: "/tool/inventory" },
    { label: "未発送", href: "/tool/unshipped" },
    { label: "保留中", href: "/tool/on-hold" },
    { label: "発送済（海外）", href: "/tool/shipped-overseas" },
    { label: "発送済一覧（国内）", href: "/tool/shipped-domestic" },
    { label: "月ごと売上/手数料", href: "/tool/monthly" },
    { label: "設定", href: "/tool/settings" },
    { label: "問い合わせ/チャット", href: "/tool/support" },
  ];

  return (
    <div className="min-h-screen bg-white text-[#222]">
      {/* top bar */}
      <div className="h-11 bg-[#223248] text-white flex items-center px-4 text-sm font-semibold tracking-wide">
        <button className="mr-4" aria-label="menu">
          <span className="inline-block w-4 h-[2px] bg-white align-middle"></span>
        </button>
        発送代行ツール
      </div>
      <div className="flex">
        {/* sidebar */}
        <aside className="w-60 bg-[#0f1a2a] text-white min-h-[calc(100vh-44px)] pt-3">
          <nav className="text-sm space-y-1 px-3">
            {menu.map((m) => (
              <Link
                key={m.href}
                href={m.href}
                className="block px-3 py-2 rounded hover:bg-white/10"
              >
                {m.label}
              </Link>
            ))}
          </nav>
        </aside>
        {/* content area */}
        <main className="flex-1 p-6 bg-[#f8f9fb] min-h-[calc(100vh-44px)]">
          <div className="mx-auto max-w-5xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
