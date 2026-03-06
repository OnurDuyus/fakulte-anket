// ─────────────────────────────────────────────
// InfoBox — Formun üstündeki sabit bilgi kutusu
// Metin lib/questions.ts → INFO_NOTE'dan gelir
// ─────────────────────────────────────────────

import { INFO_NOTE } from "@/lib/questions";

export default function InfoBox() {
  return (
    <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5">
      <div className="flex items-start gap-3">
        {/* Bilgi ikonu */}
        <span className="text-blue-500 text-xl mt-0.5 shrink-0">ℹ️</span>
        <p className="text-blue-800 text-sm leading-relaxed">{INFO_NOTE}</p>
      </div>
    </div>
  );
}
