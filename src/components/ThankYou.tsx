// ─────────────────────────────────────────────────────────
// ThankYou — Form başarıyla gönderildikten sonra gösterilen ekran
// ─────────────────────────────────────────────────────────

export default function ThankYou() {
  return (
    <div className="flex flex-col items-center justify-center text-center py-10 px-4">
      {/* Başarı ikonu */}
      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
        <svg
          className="w-10 h-10 text-green-600"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.5}
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <h2 className="text-2xl font-bold text-gray-800 mb-3">
        Teşekkür Ederiz!
      </h2>
      <p className="text-gray-500 text-base leading-relaxed max-w-sm">
        Görüşleriniz başarıyla alındı. Katkınız fakültemizin gelişimine değerli bir katkı sağlayacaktır.
      </p>

      {/* Küçük bilgilendirme */}
      <div className="mt-8 bg-gray-50 rounded-2xl px-5 py-4 text-sm text-gray-400 max-w-sm">
        Bu anketi daha önce doldurduğunuz için tekrar gönderim yapılamaz.
      </div>
    </div>
  );
}
