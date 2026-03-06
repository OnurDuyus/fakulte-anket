// ──────────────────────────────────────────────────────────────────────────────
// SurveyForm — Ana form bileşeni
//
// - Soruları lib/questions.ts'den alır
// - Cevapları state'te tutar
// - Zorunlu alanları validate eder
// - Firestore'a kaydeder
// - localStorage ile çift gönderim önler
// ──────────────────────────────────────────────────────────────────────────────

"use client";

import { useState } from "react";
import { QUESTIONS, FORM_VERSION } from "@/lib/questions";
import { saveSubmission } from "@/lib/firestore";
import { Answers } from "@/types";
import QuestionRenderer from "./QuestionRenderer";

// localStorage anahtarı — form sürümüne bağlı, sürüm değişince sıfırlanır
const STORAGE_KEY = `survey_submitted_${FORM_VERSION}`;

interface Props {
  onSuccess: () => void; // Form gönderilince üst bileşeni bilgilendir
}

export default function SurveyForm({ onSuccess }: Props) {
  // Her soru id'si için cevap tutan nesne
  const [answers, setAnswers] = useState<Answers>({});
  // Hangi sorular hatalı (validation)
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  // Gönderim süreci
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Tek soru cevabını güncelle
  const handleChange = (questionId: string, value: Answers[string]) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
    // Kullanıcı cevap verince o sorunun hatasını kaldır
    setErrors((prev) => ({ ...prev, [questionId]: false }));
  };

  // Form gönderimi
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    // ── Validation ────────────────────────────────────────
    const newErrors: Record<string, boolean> = {};
    let hasError = false;

    QUESTIONS.forEach((q) => {
      if (q.required) {
        const val = answers[q.id];
        // Boş string, null veya undefined ise hata
        if (val === undefined || val === null || val === "") {
          newErrors[q.id] = true;
          hasError = true;
        }
      }
    });

    if (hasError) {
      setErrors(newErrors);
      // İlk hatalı soruya kaydır
      const firstErrorId = Object.keys(newErrors).find((k) => newErrors[k]);
      if (firstErrorId) {
        document.getElementById(`q-${firstErrorId}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    // ── Firestore kayıt ───────────────────────────────────
    try {
      setSubmitting(true);
      await saveSubmission(answers);
      // Başarıyla kaydedildi; localStorage'a işaretle
      localStorage.setItem(STORAGE_KEY, "true");
      onSuccess();
    } catch (err) {
      console.error("Kayıt hatası:", err);
      setSubmitError("Gönderim sırasında bir hata oluştu. Lütfen tekrar deneyin.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="flex flex-col gap-4">
        {QUESTIONS.map((question) => (
          <div key={question.id} id={`q-${question.id}`}>
            <QuestionRenderer
              question={question}
              value={answers[question.id] ?? null}
              onChange={(val) => handleChange(question.id, val)}
              error={errors[question.id]}
            />
          </div>
        ))}
      </div>

      {/* Sunucu hatası */}
      {submitError && (
        <div className="mt-4 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-red-700 text-sm">
          {submitError}
        </div>
      )}

      {/* Gönder butonu */}
      <button
        type="submit"
        disabled={submitting}
        className="mt-6 w-full bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-base py-4 rounded-2xl transition-colors duration-150 shadow-md"
      >
        {submitting ? "Gönderiliyor…" : "Anketi Gönder"}
      </button>
    </form>
  );
}
