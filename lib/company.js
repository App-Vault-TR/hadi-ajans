import { notFound } from "next/navigation";

// Sözleşme sayfalarındaki satıcı bilgileri. null olanlar tamamlanmadan ön bilgilendirme ve sözleşme sayfaları canlıda açılmaz (404).
export const company = {
  title: "Konuk Reklam Pazarlama ve Ticaret Limited Şirketi",
  address: "İstinye Mahallesi, Boğaziçi Caddesi No:17 B, Sarıyer/İstanbul",
  email: "team@sellfmedia.com",
  phone: "+90 530 359 40 34",
  taxOffice: "Sarıyer",
  taxNumber: "5761150574",
  mersis: "0576115057400001",
  kep: "konukreklampazarlama@hs09.kep.tr",
  // Ödemeden sonra panel erişiminin en geç kaç iş günü içinde açılacağı.
  openingDays: 1,
};

// Metinler değişince güncellenir. Hadi Konsol'daki IYZICO_TERMS_VERSION ile aynı olmalıdır: müşterinin onayladığı sürüm budur.
export const termsVersion = "2026-12-17";
export const termsDate = "17 Aralık 2026";

// Reklam bütçesi ödemesinin koşulları (/reklam-butcesi-kosullari). Hadi Konsol'daki BUDGET_* ayarlarıyla aynı olmalıdır:
// version = BUDGET_TERMS_VERSION, vatPercent = BUDGET_VAT_PERCENT, monthlyMin = BUDGET_MONTHLY_MIN, holdDays = BUDGET_HOLD_DAYS.
export const budgetTerms = { version: "2026-12-17", date: "17 Aralık 2026", vatPercent: 20, monthlyMin: 3000, holdDays: 7 };

// Yönetmelik MERSİS veya vergi numarasından birini ister; MERSİS ya da KEP boşsa canlıda satırı görünmez.
const required = ["phone", "taxOffice", "taxNumber", "openingDays"];
export const legalReady = required.every((key) => company[key]);

export const info = (key, label) => company[key] ?? `[${label} eklenecek]`;

export function requireLegalReady() {
  if (process.env.VERCEL_ENV === "production" && !legalReady) notFound();
}
