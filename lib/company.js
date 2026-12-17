import { notFound } from "next/navigation";

// Sözleşme sayfalarındaki satıcı bilgileri. null olanlar tamamlanmadan ön bilgilendirme ve sözleşme sayfaları canlıda açılmaz (404).
export const company = {
  title: "Konuk Reklam Pazarlama ve Ticaret Limited Şirketi",
  address: "İstinye Mahallesi, Boğaziçi Caddesi No:17 B, Sarıyer/İstanbul",
  email: "team@sellfmedia.com",
  phone: "+90 530 359 40 34",
  taxOffice: "Sarıyer",
  taxNumber: "5761150574",
  mersis: null,
  kep: null,
  // Ödemeden sonra panel erişiminin en geç kaç iş günü içinde açılacağı.
  openingDays: 1,
};

// Metinler değişince güncellenir. Hadi Konsol'daki IYZICO_TERMS_VERSION ile aynı olmalıdır: müşterinin onayladığı sürüm budur.
export const termsVersion = "2026-12-17";
export const termsDate = "17 Aralık 2026";

// Yönetmelik MERSİS veya vergi numarasından birini ister; MERSİS ve KEP gelince eklenir, boşken canlıda satırı görünmez.
const required = ["phone", "taxOffice", "taxNumber", "openingDays"];
export const legalReady = required.every((key) => company[key]);

export const info = (key, label) => company[key] ?? `[${label} eklenecek]`;

export function requireLegalReady() {
  if (process.env.VERCEL_ENV === "production" && !legalReady) notFound();
}
