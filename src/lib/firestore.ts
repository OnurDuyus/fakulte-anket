// ─────────────────────────────────────────────────────────────────────────────
// Firestore veri işlemleri
// - Kullanıcı formunu kaydetme
// - Admin paneli için tüm gönderileri okuma
// ─────────────────────────────────────────────────────────────────────────────

import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import { db } from "./firebase";
import { Answers, Submission } from "@/types";
import { FORM_VERSION } from "./questions";

// Firestore koleksiyon adı
const COLLECTION_NAME = "submissions";

// ─── Form gönderimini Firestore'a kaydet ──────────────────────────────────────
export async function saveSubmission(answers: Answers): Promise<string> {
  const docRef = await addDoc(collection(db, COLLECTION_NAME), {
    answers,
    createdAt: serverTimestamp(),
    formVersion: FORM_VERSION,
    deviceSubmitted: true, // Cihaz kontrolü localStorage ile yapılır; bu alan metadata içindir
  });
  return docRef.id;
}

// ─── Tüm gönderileri tarihe göre sıralı getir (admin için) ───────────────────
export async function getAllSubmissions(): Promise<Submission[]> {
  const q = query(
    collection(db, COLLECTION_NAME),
    orderBy("createdAt", "desc")
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...(doc.data() as Omit<Submission, "id">),
  }));
}

// ─── Yardımcı: Timestamp'ı okunabilir tarihe çevir ───────────────────────────
export function formatTimestamp(ts: Timestamp | Date | undefined): string {
  if (!ts) return "—";
  const date = ts instanceof Timestamp ? ts.toDate() : ts;
  return new Intl.DateTimeFormat("tr-TR", {
    day:    "2-digit",
    month:  "2-digit",
    year:   "numeric",
    hour:   "2-digit",
    minute: "2-digit",
  }).format(date);
}
