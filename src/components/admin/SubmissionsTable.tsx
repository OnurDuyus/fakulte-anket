// ──────────────────────────────────────────────────────────────────────────────
// SubmissionsTable — Tüm gönderileri tablo olarak listeler
// CSV export özelliği de bu bileşende yer alır
// ──────────────────────────────────────────────────────────────────────────────

"use client";

import * as XLSX from "xlsx";
import { Submission } from "@/types";
import { Question } from "@/types";
import { formatTimestamp } from "@/lib/firestore";

interface Props {
  submissions: Submission[];
  questions: Question[];
}

// ─── Excel export yardımcısı ──────────────────────────────────────────────────
function exportToExcel(submissions: Submission[], questions: Question[]) {
  // Başlık satırı
  const headers = ["Tarih", ...questions.map((q) => q.text)];

  // Veri satırları
  const rows = submissions.map((s) => {
    const date = formatTimestamp(s.createdAt as never);
    const cols = questions.map((q) => {
      const val = s.answers?.[q.id];
      return val !== undefined && val !== null ? val : "—";
    });
    return [date, ...cols];
  });

  // Worksheet oluştur
  const wsData = [headers, ...rows];
  const ws = XLSX.utils.aoa_to_sheet(wsData);

  // Sütun genişliklerini ayarla
  ws["!cols"] = headers.map((h) => ({
    wch: Math.max(String(h).length + 4, 16),
  }));

  // Workbook oluştur ve dosyayı indir
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Anket Sonuçları");
  XLSX.writeFile(wb, "anket-sonuclari.xlsx");
}

// ─── Bileşen ──────────────────────────────────────────────────────────────────
export default function SubmissionsTable({ submissions, questions }: Props) {
  if (submissions.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400 text-sm">
        Henüz hiç gönderim bulunmuyor.
      </div>
    );
  }

  return (
    <div>
      {/* CSV butonu */}
      <div className="flex justify-end mb-3">
        <button
          onClick={() => exportToExcel(submissions, questions)}
          className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors duration-150"
        >
          <span>⬇️</span>
          Excel İndir
        </button>
      </div>

      {/* Tablo */}
      <div className="overflow-x-auto rounded-2xl border border-gray-100 shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">
                Tarih
              </th>
              {questions.map((q) => (
                <th
                  key={q.id}
                  className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap"
                >
                  {/* Soru metnini kıs */}
                  {q.text.length > 30 ? q.text.slice(0, 30) + "…" : q.text}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {submissions.map((s, idx) => (
              <tr
                key={s.id ?? idx}
                className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}
              >
                <td className="px-4 py-3 text-gray-500 whitespace-nowrap">
                  {formatTimestamp(s.createdAt as never)}
                </td>
                {questions.map((q) => {
                  const val = s.answers?.[q.id];
                  return (
                    <td key={q.id} className="px-4 py-3 text-gray-700 max-w-50 truncate">
                      {val !== undefined && val !== null ? String(val) : "—"}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
