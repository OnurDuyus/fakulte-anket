// ──────────────────────────────────────────────────────────────────────────────
// AnswerDistribution — Soru bazlı cevap dağılımı ve istatistik gösterimi
// ──────────────────────────────────────────────────────────────────────────────

import { QuestionStats } from "@/types";

interface Props {
  stats: QuestionStats[];
}

export default function AnswerDistribution({ stats }: Props) {
  return (
    <div className="flex flex-col gap-6">
      {stats.map((stat) => (
        <div key={stat.questionId} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          {/* Soru başlığı */}
          <h3 className="font-semibold text-gray-800 text-sm mb-1">{stat.questionText}</h3>
          <p className="text-xs text-gray-400 mb-4">
            {stat.totalAnswers} yanıt
            {stat.average !== undefined && (
              <span className="ml-2 font-medium text-indigo-600">
                · Ortalama: {stat.average.toFixed(2)}
              </span>
            )}
          </p>

          {/* Cevap dağılımı */}
          <div className="flex flex-col gap-2">
            {Object.entries(stat.distribution).map(([answer, count]) => {
              const percent = stat.totalAnswers > 0
                ? Math.round((count / stat.totalAnswers) * 100)
                : 0;
              return (
                <div key={answer}>
                  <div className="flex justify-between text-xs text-gray-600 mb-1">
                    <span className="truncate max-w-[70%]">{answer}</span>
                    <span className="font-medium">{count} ({percent}%)</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div
                      className="bg-indigo-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
