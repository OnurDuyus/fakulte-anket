// ─────────────────────────────────────────────────────────
// StatsCard — Admin paneldeki özet istatistik kartı
// ─────────────────────────────────────────────────────────

interface Props {
  label: string;
  value: string | number;
  icon?: string;
  accent?: "blue" | "green" | "purple";
}

const accentMap = {
  blue:   { card: "bg-blue-50 border-blue-100",   label: "text-blue-600",  value: "text-blue-800"  },
  green:  { card: "bg-green-50 border-green-100", label: "text-green-600", value: "text-green-800" },
  purple: { card: "bg-purple-50 border-purple-100", label: "text-purple-600", value: "text-purple-800" },
};

export default function StatsCard({ label, value, icon, accent = "blue" }: Props) {
  const c = accentMap[accent];
  return (
    <div className={`rounded-2xl border p-5 ${c.card}`}>
      {icon && <div className="text-2xl mb-2">{icon}</div>}
      <p className={`text-xs font-semibold uppercase tracking-wide ${c.label}`}>{label}</p>
      <p className={`text-3xl font-bold mt-1 ${c.value}`}>{value}</p>
    </div>
  );
}
