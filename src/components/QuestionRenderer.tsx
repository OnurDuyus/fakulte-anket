// ──────────────────────────────────────────────────────────────────────────────
// QuestionRenderer — Soru tipine göre doğru input bileşenini render eder
//
// Desteklenen tipler:
//   multiple_choice → Radio butonlar
//   rating          → 1-N puan seçimi (büyük butonlar)
//   yes_no          → Evet / Hayır butonları
//   short_text      → Textarea
// ──────────────────────────────────────────────────────────────────────────────

"use client";

import { Question, AnswerValue } from "@/types";

interface Props {
  question: Question;
  value: AnswerValue;
  onChange: (value: AnswerValue) => void;
  error?: boolean;
}

export default function QuestionRenderer({ question, value, onChange, error }: Props) {
  const baseCard = `w-full rounded-2xl border-2 transition-colors duration-150 ${
    error ? "border-red-300" : "border-gray-100"
  } bg-white p-5 shadow-sm`;

  return (
    <div className={baseCard}>
      {/* Soru metni */}
      <p className="text-gray-800 font-medium text-base mb-4 leading-snug">
        {question.text}
        {question.required && (
          <span className="text-red-500 ml-1" aria-label="Zorunlu alan">*</span>
        )}
      </p>

      {/* ── Çoktan seçmeli ─────────────────────────────────── */}
      {question.type === "multiple_choice" && (
        <div className="flex flex-col gap-2">
          {question.options?.map((option) => {
            const selected = value === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => onChange(option)}
                className={`w-full text-left px-4 py-3 rounded-xl border-2 text-sm font-medium transition-colors duration-150 ${
                  selected
                    ? "bg-indigo-600 border-indigo-600 text-white"
                    : "bg-gray-50 border-gray-200 text-gray-700 hover:border-indigo-300 hover:bg-indigo-50"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      )}

      {/* ── Puanlama (1-N) ─────────────────────────────────── */}
      {question.type === "rating" && (
        <div>
          <div className="flex gap-2 justify-between">
            {Array.from({ length: question.ratingMax ?? 5 }, (_, i) => i + 1).map((n) => {
              const selected = value === n;
              return (
                <button
                  key={n}
                  type="button"
                  onClick={() => onChange(n)}
                  className={`flex-1 py-3 rounded-xl border-2 text-base font-bold transition-colors duration-150 ${
                    selected
                      ? "bg-indigo-600 border-indigo-600 text-white"
                      : "bg-gray-50 border-gray-200 text-gray-700 hover:border-indigo-300 hover:bg-indigo-50"
                  }`}
                >
                  {n}
                </button>
              );
            })}
          </div>
          <div className="flex justify-between mt-1 px-1">
            <span className="text-xs text-gray-400">Çok Kötü</span>
            <span className="text-xs text-gray-400">Mükemmel</span>
          </div>
        </div>
      )}

      {/* ── Evet / Hayır ───────────────────────────────────── */}
      {question.type === "yes_no" && (
        <div className="flex gap-3">
          {["Evet", "Hayır"].map((opt) => {
            const selected = value === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => onChange(opt)}
                className={`flex-1 py-3 rounded-xl border-2 text-sm font-semibold transition-colors duration-150 ${
                  selected
                    ? opt === "Evet"
                      ? "bg-green-600 border-green-600 text-white"
                      : "bg-red-500 border-red-500 text-white"
                    : "bg-gray-50 border-gray-200 text-gray-700 hover:border-indigo-300 hover:bg-indigo-50"
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      )}

      {/* ── Kısa metin ─────────────────────────────────────── */}
      {question.type === "short_text" && (
        <textarea
          rows={3}
          value={typeof value === "string" ? value : ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Cevabınızı buraya yazın..."
          className={`w-full rounded-xl border-2 px-4 py-3 text-sm text-gray-800 resize-none outline-none transition-colors duration-150 placeholder:text-gray-400 ${
            error ? "border-red-300 focus:border-red-400" : "border-gray-200 focus:border-indigo-400"
          }`}
        />
      )}

      {/* Hata mesajı */}
      {error && (
        <p className="text-red-500 text-xs mt-2">Bu alan zorunludur.</p>
      )}
    </div>
  );
}
