// ──────────────────────────────────────────────────────────────────────────────
// Admin Paneli — /admin
//
// - Giriş doğrulama (sessionStorage)
// - Toplam katılım istatistikleri
// - Soru bazlı dağılım grafikleri
// - Tüm gönderimler tablosu + CSV export
// ──────────────────────────────────────────────────────────────────────────────

"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { getAllSubmissions } from "@/lib/firestore";
import { QUESTIONS } from "@/lib/questions";
import { Submission, QuestionStats, AnswerValue } from "@/types";
import StatsCard from "@/components/admin/StatsCard";
import AnswerDistribution from "@/components/admin/AnswerDistribution";
import SubmissionsTable from "@/components/admin/SubmissionsTable";

// ─── İstatistik hesaplama yardımcısı ─────────────────────────────────────────
function computeStats(submissions: Submission[]): QuestionStats[] {
  return QUESTIONS.map((q) => {
    const distribution: Record<string, number> = {};
    let totalAnswers = 0;
    let sum = 0;

    submissions.forEach((s) => {
      const val: AnswerValue = s.answers?.[q.id];
      if (val === undefined || val === null || val === "") return;

      totalAnswers++;
      const key = String(val);
      distribution[key] = (distribution[key] ?? 0) + 1;

      if (q.type === "rating" && typeof val === "number") {
        sum += val;
      }
    });

    // Rating için sıralı dağılım (1'den N'e)
    let sortedDistribution = distribution;
    if (q.type === "rating") {
      sortedDistribution = {};
      for (let i = 1; i <= (q.ratingMax ?? 5); i++) {
        sortedDistribution[String(i)] = distribution[String(i)] ?? 0;
      }
    }

    return {
      questionId:   q.id,
      questionText: q.text,
      type:         q.type,
      totalAnswers,
      distribution: sortedDistribution,
      average:      q.type === "rating" && totalAnswers > 0 ? sum / totalAnswers : undefined,
    };
  });
}

// ─── Bileşen ──────────────────────────────────────────────────────────────────
export default function AdminPage() {
  const router = useRouter();

  const [submissions, setSubmissions]   = useState<Submission[]>([]);
  const [stats, setStats]               = useState<QuestionStats[]>([]);
  const [loading, setLoading]           = useState(true);
  const [activeTab, setActiveTab]       = useState<"stats" | "table">("stats");

  // ── Oturum kontrolü ─────────────────────────────────────────────────────────
  useEffect(() => {
    const isAuth = localStorage.getItem("admin_auth") === "true";
    if (!isAuth) {
      router.replace("/admin/login");
    }
  }, [router]);

  // ── Veri çekme ──────────────────────────────────────────────────────────────
  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getAllSubmissions();
      setSubmissions(data);
      setStats(computeStats(data));
    } catch (err) {
      console.error("Veri çekilemedi:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // ── Yükleme ekranı ──────────────────────────────────────────────────────────
  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-indigo-300 border-t-indigo-600 rounded-full animate-spin mx-auto mb-3" />
          <p className="text-gray-400 text-sm">Veriler yükleniyor…</p>
        </div>
      </main>
    );
  }

  // ── Ortalama puanları hesapla (özet kartlar için) ───────────────────────────
  const ratingStats    = stats.filter((s) => s.average !== undefined);
  const overallAverage = ratingStats.length > 0
    ? ratingStats.reduce((acc, s) => acc + (s.average ?? 0), 0) / ratingStats.length
    : null;

  // ── Çıkış yap ───────────────────────────────────────────────────────────────
  const handleLogout = () => {
    localStorage.removeItem("admin_auth");
    router.push("/admin/login");
  };

  return (
    <main className="min-h-screen bg-gray-100">
      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-gray-900">Admin Paneli</h1>
            <p className="text-xs text-gray-400">Fakülte Memnuniyet Anketi</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={fetchData}
              className="text-sm text-indigo-600 hover:text-indigo-800 font-medium transition-colors"
            >
              🔄 Yenile
            </button>
            <button
              onClick={handleLogout}
              className="text-sm text-red-500 hover:text-red-700 font-medium transition-colors"
            >
              Çıkış
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-6">

        {/* ── Özet istatistik kartları ─────────────────────────────────────── */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
          <StatsCard
            label="Toplam Katılım"
            value={submissions.length}
            icon="📋"
            accent="blue"
          />
          {overallAverage !== null && (
            <StatsCard
              label="Genel Ortalama"
              value={`${overallAverage.toFixed(2)} / 5`}
              icon="⭐"
              accent="purple"
            />
          )}
          <StatsCard
            label="Soru Sayısı"
            value={QUESTIONS.length}
            icon="❓"
            accent="green"
          />
        </div>

        {/* ── Sekme geçişi ──────────────────────────────────────────────────── */}
        <div className="flex gap-1 bg-white rounded-2xl p-1 shadow-sm border border-gray-100 mb-6 w-fit">
          <button
            onClick={() => setActiveTab("stats")}
            className={`px-5 py-2 rounded-xl text-sm font-medium transition-colors duration-150 ${
              activeTab === "stats"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            📊 İstatistikler
          </button>
          <button
            onClick={() => setActiveTab("table")}
            className={`px-5 py-2 rounded-xl text-sm font-medium transition-colors duration-150 ${
              activeTab === "table"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            📋 Tüm Gönderimleri
          </button>
        </div>

        {/* ── İçerik ────────────────────────────────────────────────────────── */}
        {activeTab === "stats" && (
          <AnswerDistribution stats={stats} />
        )}

        {activeTab === "table" && (
          <SubmissionsTable submissions={submissions} questions={QUESTIONS} />
        )}
      </div>
    </main>
  );
}
