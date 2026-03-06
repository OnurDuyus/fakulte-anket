// ─────────────────────────────────────────────
// Proje genelinde kullanılan TypeScript tipleri
// ─────────────────────────────────────────────

import { Timestamp } from "firebase/firestore";

// Desteklenen soru tipleri
export type QuestionType = "multiple_choice" | "rating" | "yes_no" | "short_text";

// Tek bir soruyu tanımlar
export interface Question {
  id: string;                  // Benzersiz soru kimliği (Firestore'da anahtar olarak kullanılır)
  type: QuestionType;
  text: string;                // Soru metni
  required: boolean;           // Zorunlu alan mı?
  options?: string[];          // Sadece multiple_choice için seçenekler
  ratingMax?: number;          // Sadece rating için max değer (varsayılan 5)
}

// Kullanıcıdan gelen tek bir cevabı temsil eder
export type AnswerValue = string | number | null;

// Tüm cevaplar: soru id → cevap değeri
export type Answers = Record<string, AnswerValue>;

// Firestore'a kaydedilen belge yapısı
export interface Submission {
  id?: string;                 // Firestore tarafından otomatik atanır
  answers: Answers;
  createdAt: Timestamp | Date;
  formVersion: string;         // Soru seti değişirse eski verileri ayırt etmek için
  deviceSubmitted: boolean;    // Bu cihazdan daha önce gönderildi mi?
}

// Admin panel istatistikleri için yardımcı tip
export interface QuestionStats {
  questionId: string;
  questionText: string;
  type: QuestionType;
  totalAnswers: number;
  distribution: Record<string, number>; // cevap → kaç kişi
  average?: number;                     // Sadece rating için
}
