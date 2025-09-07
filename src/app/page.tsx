"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("hassodaiko@gmail.com");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // モックなので認証は行わず遷移のみ
    router.push("/tool");
  };

  return (
    <div className="min-h-screen w-full bg-[#f5f6f8] flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-md shadow-[0_8px_24px_rgba(0,0,0,0.08)] border border-black/5">
        <div className="p-6">
          <h1 className="text-[18px] font-semibold mb-6">発送代行ツール ログイン</h1>
          <form className="space-y-4" onSubmit={handleLogin}>
            <div>
              <label className="block text-sm text-black/70 mb-1">メールアドレス</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-black/10 rounded-sm h-9 px-3 text-sm placeholder-black/30 focus:outline-none focus:ring-2 focus:ring-[#1e63da] focus:border-transparent"
                placeholder="hassodaiko@gmail.com"
              />
            </div>
            <div>
              <label className="block text-sm text-black/70 mb-1">パスワード</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-black/10 rounded-sm h-9 px-3 text-sm placeholder-black/30 focus:outline-none focus:ring-2 focus:ring-[#1e63da] focus:border-transparent"
                placeholder="XXXXXXXX@~*"
              />
            </div>
            <div className="text-right text-[12px]">
              <a className="text-[#1e63da] hover:underline" href="#">パスワードをお忘れですか？</a>
            </div>
            <button
              type="submit"
              className="w-full bg-[#1e63da] hover:bg-[#1956bd] text-white rounded-sm h-9 text-sm font-semibold"
            >
              ログイン
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
