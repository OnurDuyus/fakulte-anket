// ──────────────────────────────────────────────────────────────────────────────
// Ana sayfa — QR kod ile gelen kullanıcılar bu sayfayı görür
//
// Akış:
//   1. localStorage kontrol → daha önce gönderildiyse ThankYou göster
//   2. Form → SurveyForm bileşeni
//   3. Başarılı gönderimde → ThankYou ekranına geç + localStorage işaretle
// ──────────────────────────────────────────────────────────────────────────────

"use client";

import { useEffect, useState } from "react";
import { SITE_TITLE, SITE_SUBTITLE, FORM_VERSION } from "@/lib/questions";
import InfoBox from "@/components/InfoBox";
import SurveyForm from "@/components/SurveyForm";
import ThankYou from "@/components/ThankYou";

// localStorage anahtarı
const STORAGE_KEY = `survey_submitted_${FORM_VERSION}`;

export default function HomePage() {
  // null = henüz kontrol edilmedi (SSR hydration uyumsuzluğunu önler)
  const [submitted, setSubmitted] = useState<boolean | null>(null);

  useEffect(() => {
    const alreadySubmitted = localStorage.getItem(STORAGE_KEY) === "true";
    setSubmitted(alreadySubmitted);
  }, []);

  // Sunucu render sırasında spinner göster (flash önleme)
  if (submitted === null) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-indigo-300 border-t-indigo-600 rounded-full animate-spin" />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-lg mx-auto">

        {/* ── Başlık alanı */}
        <header className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-indigo-100 rounded-2xl mb-4">
            <span className="text-2xl">🎓</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 leading-tight">{SITE_TITLE}</h1>
          <p className="text-gray-500 text-sm mt-1">{SITE_SUBTITLE}</p>
        </header>

        {/* ── Bilgilendirme kutusu */}
        <div className="mb-6">
          <InfoBox />
        </div>

        {/* ── Form veya Teşekkür ekranı */}
        {submitted ? (
          <ThankYou />
        ) : (
          <SurveyForm onSuccess={() => setSubmitted(true)} />
        )}

       
      </div>
    </main>
  );
}


