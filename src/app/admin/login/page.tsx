// ──────────────────────────────────────────────────────────────────────────────
// Admin Giriş Sayfası — /admin/login
//
// Şifre .env.local dosyasındaki NEXT_PUBLIC_ADMIN_PASSWORD değişkeninden gelir.
// Bu basit bir client-side korumadır; hassas veriler için sunucu taraflı
// kimlik doğrulama (NextAuth, Firebase Auth vb.) önerilir.
// ──────────────────────────────────────────────────────────────────────────────

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

// Sabit admin şifresi — değiştirmek için buradan düzenleyin
const ADMIN_PASSWORD = "Fakulte2026!";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError]       = useState(false);
  const [loading, setLoading]   = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(false);

    if (password === ADMIN_PASSWORD) {
      localStorage.setItem("admin_auth", "true");
      router.push("/admin");
    } else {
      alert("Şifre yanlış");
      setError(true);
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Başlık */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-indigo-100 rounded-2xl mb-4">
            <span className="text-2xl">🔒</span>
          </div>
          <h1 className="text-xl font-bold text-gray-900">Admin Girişi</h1>
          <p className="text-gray-400 text-sm mt-1">Devam etmek için şifrenizi girin</p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="password">
            Şifre
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className={`w-full rounded-xl border-2 px-4 py-3 text-gray-800 outline-none transition-colors ${
              error
                ? "border-red-300 focus:border-red-400"
                : "border-gray-200 focus:border-indigo-400"
            }`}
            autoFocus
          />
          {error && (
            <p className="text-red-500 text-xs mt-2">Hatalı şifre. Lütfen tekrar deneyin.</p>
          )}

          <button
            type="submit"
            disabled={loading || !password}
            className="mt-5 w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-colors duration-150"
          >
            {loading ? "Kontrol ediliyor…" : "Giriş Yap"}
          </button>
        </form>

        {/* Ana sayfaya dön */}
        <div className="text-center mt-4">
          <a href="/" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">
            ← Ana sayfaya dön
          </a>
        </div>
      </div>
    </main>
  );
}
