// KDV hariç önerilen medya tutarları; müşteri kartından %20 KDV ile çekilir.
const suggestedBudget = [5000, 6000];
const grossMediaBudget = suggestedBudget.map((budget) => Math.round(budget * 1.2));

const formatNumber = (amount) => new Intl.NumberFormat("tr-TR").format(amount);

export const formatPrice = (amount) => `${formatNumber(amount)} TL`;

export const mediaBudget = `${grossMediaBudget.map(formatNumber).join("–")} TL`;

export function estimatedTotal(fee) {
  return grossMediaBudget.map((budget) => formatNumber(fee + budget)).join("–");
}

export const packages = [
  {
    id: "google",
    slug: "google-ads-yonetimi",
    name: "Google Reklamları",
    heading: "Google Ads yönetimi",
    description: "Google’da verdiğiniz hizmeti arayanlar sizi bulsun.",
    example: "Örneğin, yakınında açık bir kahvehane arayan biri sizi bulsun.",
    fee: 7490,
  },
  {
    id: "meta",
    slug: "instagram-facebook-reklam-yonetimi",
    name: "Instagram ve Facebook Reklamları",
    heading: "Instagram ve Facebook reklam yönetimi",
    description: "Hizmetinizi bölgenizdeki kişilere gösterin, mesaj alın.",
    example: "Örneğin, butiğinizin yeni ürünlerini gören biri WhatsApp’tan yazsın.",
    fee: 5490,
  },
];

const reportingDetails = {
  google: {
    name: "Google Ads",
    description: "Google Ads reklamlarınızı ekibimiz kursun ve yönetsin. Harcama ve ölçülebilen talepleri Hadi Konsol’da takip edin.",
  },
  meta: {
    name: "Meta",
    description: "Instagram ve Facebook reklamlarınızı ekibimiz kursun ve yönetsin. Harcama ve ölçülebilen talepleri Hadi Konsol’da takip edin.",
  },
};

const singlePlans = packages.map(({ id, fee }) => ({ id, fee, ...reportingDetails[id] }));
const bothFee = 10490;

// Hadi Konsol abonelikleri. Ücretler iyzico'daki planlarla aynı olmalıdır (iyzico:plans).
export const reportingPlans = [
  ...singlePlans,
  {
    id: "both",
    fee: bothFee,
    name: "Google Ads ve Meta",
    description: "Google Ads, Instagram ve Facebook reklamlarının kurulumu, yönetimi ve tek panelden raporlanması.",
    saving: singlePlans.reduce((total, plan) => total + plan.fee, 0) - bothFee,
  },
];

export const projectServices = [
  {
    id: "website",
    slug: "web-sitesi-kurulumu",
    name: "Web Sitesi Kurulumu",
    heading: "Küçük işletmeler için web sitesi kurulumu",
    description: "Hizmetleriniz, adresiniz, telefonunuz, WhatsApp ve talep formunuz tek sayfada.",
    fee: 21000,
  },
  {
    id: "social",
    name: "Sosyal Medya Yönetimi",
    description: "İşletmenizin sosyal medya içerikleri ve tasarımları. İçerik adedini ve yayın planını görüşelim.",
    fee: 14990,
  },
  {
    id: "production",
    name: "Prodüksiyon",
    description: "Çekim ve içerik üretimi için ihtiyacınıza göre teklif hazırlayalım.",
  },
];

export const interestOptions = [...packages, ...projectServices].map(({ id, name }) => ({ id, name }));
