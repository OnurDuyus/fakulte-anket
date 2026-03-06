# 🎓 Fakülte Memnuniyet Anketi

QR kod üzerinden erişilen, mobil öncelikli Next.js + Firebase anket uygulaması.

---

## 🚀 Kurulum

### 1. Firebase Projesi Oluşturun
- [Firebase Console](https://console.firebase.google.com/) adresine gidin
- Yeni proje oluşturun
- **Firestore Database** → Test modunda başlatın
- **Proje Ayarları → Uygulamalar → Web uygulaması ekle** → config bilgilerini kopyalayın

### 2. Ortam Değişkenlerini Ayarlayın
`.env.local` dosyasını açın ve Firebase bilgilerinizi girin:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...

NEXT_PUBLIC_ADMIN_PASSWORD=güçlü_şifreniz
```

### 3. Geliştirme Sunucusunu Başlatın
```bash
npm run dev
```

Tarayıcıda `http://localhost:3000` adresini açın.

---

## 📁 Proje Yapısı

```
src/
├── app/
│   ├── page.tsx              → Ana sayfa (anket formu)
│   ├── layout.tsx            → Global layout
│   ├── globals.css           → Global stiller
│   └── admin/
│       ├── page.tsx          → Admin paneli (/admin)
│       └── login/
│           └── page.tsx      → Admin giriş (/admin/login)
│
├── components/
│   ├── InfoBox.tsx           → Üst bilgilendirme kutusu
│   ├── QuestionRenderer.tsx  → Soru tipine göre input
│   ├── SurveyForm.tsx        → Ana form bileşeni
│   ├── ThankYou.tsx          → Başarı ekranı
│   └── admin/
│       ├── StatsCard.tsx     → İstatistik kartı
│       ├── AnswerDistribution.tsx → Cevap dağılımı
│       └── SubmissionsTable.tsx   → Gönderi tablosu + CSV
│
├── lib/
│   ├── firebase.ts           → Firebase başlatma
│   ├── firestore.ts          → Veri okuma/yazma
│   └── questions.ts          → ✏️ SORULARI BURADAN DÜZENLEYİN
│
└── types/
    └── index.ts              → TypeScript tipleri
```

---

## ✏️ Soruları Düzenleme

`src/lib/questions.ts` dosyasını açın.

| Tip | Açıklama |
|-----|----------|
| `multiple_choice` | `options` dizisi ile seçenekler |
| `rating` | 1-5 puan (veya `ratingMax` ile özelleştir) |
| `yes_no` | Evet / Hayır |
| `short_text` | Kısa metin girişi |

> ⚠️ Soruları değiştirdiğinizde `FORM_VERSION` değerini artırın (ör: `"v1"` → `"v2"`)

---

## 🔐 Admin Panel

- Adres: `/admin/login`
- Şifre: `.env.local` → `NEXT_PUBLIC_ADMIN_PASSWORD`

---

## 🗄️ Firestore Yapısı

Koleksiyon: `submissions`

```json
{
  "answers": { "year": "2. Sınıf", "education_quality": 4 },
  "createdAt": "Timestamp",
  "formVersion": "v1",
  "deviceSubmitted": true
}
```


```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
