// ─────────────────────────────────────────────────────────────────────────────
// SABİT SORULAR DOSYASI
//
// ✏️  Soruları buradan manuel olarak düzenleyebilirsiniz.
// Her soru değişikliğinde formVersion değerini de güncelleyin.
// Bu sayede eski veri ile yeni veriyi birbirinden ayırt edebilirsiniz.
//
// Desteklenen soru tipleri:
//   "multiple_choice" → options dizisi ile birden fazla seçenek
//   "rating"          → 1-5 (veya ratingMax ile özelleştirilebilir) puanlama
//   "yes_no"          → Evet / Hayır
//   "short_text"      → Kısa metin girişi
// ─────────────────────────────────────────────────────────────────────────────

import { Question } from "@/types";

// Form sürümü — soruları her güncellediğinizde artırın (ör: "v1" → "v2")
export const FORM_VERSION = "v3";

// Üst bilgilendirme kutusu metni
export const INFO_NOTE = `Finansal farkındalık; bireylerin gelirlerini, giderlerini, tasarruflarını ve harcama alışkanlıklarını bilinçli şekilde yönetebilme becerisidir.

Günümüzde genç yaşta finansal bilinç kazanmak, ilerleyen yıllarda daha sağlıklı ekonomik kararlar almayı sağlar. Finansal farkındalığı yüksek bireyler gelir ve giderlerini planlayabilir, gereksiz harcamaları kontrol edebilir, tasarruf yapmanın önemini bilir, borç ve kredi kullanımı konusunda bilinçlidir ve geleceği için finansal hedefler belirleyebilir.

Bu kısa anketin amacı, öğrencilerin finansal farkındalık düzeyi ve para yönetimi alışkanlıkları hakkında genel bir değerlendirme yapmaktır. Ankete verdiğiniz cevaplar anonim olarak değerlendirilecek ve yalnızca istatistiksel analiz amacıyla kullanılacaktır.`;

// Ana başlık ve alt başlık
export const SITE_TITLE    = "Finansal Farkındalık Anketi";
export const SITE_SUBTITLE = "";

// ─── SORULAR ─────────────────────────────────────────────────────────────────
// id alanı Firestore'da anahtar olarak kullanılır; benzersiz ve kısa tutun.
export const QUESTIONS: Question[] = [
  // ── 1. Çoktan seçmeli ──────────────────────────────────────────────────────
  {
    id: "financial_awareness_meaning",
    type: "multiple_choice",
    text: "Finansal farkındalık neyi ifade eder?",
    required: true,
    options: [
      "Gelir ve giderleri bilinçli şekilde yönetebilme becerisi",
      "Sadece çok para kazanmak",
      "Sadece tasarruf yapmak",
      "Banka hesabına sahip olmak",
    ],
  },

  // ── 2. Çoktan seçmeli ──────────────────────────────────────────────────────
  {
    id: "high_awareness_behavior",
    type: "multiple_choice",
    text: "Finansal farkındalığı yüksek bir birey hangi davranışı gösterir?",
    required: true,
    options: [
      "Harcamalarını planlar ve kontrol eder",
      "Gelirinden fazla harcar",
      "Borçlarını takip etmez",
      "Tasarruf yapmayı gereksiz görür",
    ],
  },

  // ── 3. Çoktan seçmeli ──────────────────────────────────────────────────────
  {
    id: "financial_awareness_part",
    type: "multiple_choice",
    text: "Aşağıdakilerden hangisi finansal farkındalığın bir parçasıdır?",
    required: true,
    options: [
      "Tasarruf yapmayı öğrenmek",
      "Gereksiz harcamaları kontrol etmek",
      "Finansal hedefler belirlemek",
      "Hepsi",
    ],
  },

  // ── 4. Çoktan seçmeli ──────────────────────────────────────────────────────
  {
    id: "expense_tracking",
    type: "multiple_choice",
    text: "Aylık harcamalarınızı ne sıklıkla takip edersiniz?",
    required: true,
    options: [
      "Düzenli olarak",
      "Bazen",
      "Nadiren",
      "Hiç",
    ],
  },

  // ── 5. Çoktan seçmeli ──────────────────────────────────────────────────────
  {
    id: "saving_habit",
    type: "multiple_choice",
    text: "Gelirinizin bir kısmını tasarruf etmeye çalışır mısınız?",
    required: true,
    options: [
      "Evet, düzenli olarak",
      "Bazen",
      "Çok nadiren",
      "Hiç",
    ],
  },
];
