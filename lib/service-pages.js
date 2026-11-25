import { estimatedTotal, formatPrice, mediaBudget, packages, projectServices } from "./packages";

const [google, meta] = packages;
const [website] = projectServices;

function budgetAnswer({ fee }) {
  return `Yönetim ücreti aylık ${formatPrice(fee)}. Önerilen ${mediaBudget} reklam bütçesiyle aylık toplam ${estimatedTotal(fee)} TL. Medya bütçesini hizmet verdiğiniz bölge ve rekabete göre birlikte belirliyoruz.`;
}

export const servicePages = [
  {
    ...google,
    title: "Google Reklam Ajansı ve Ads Yönetimi Fiyatı | Hadi Ajans",
    metaDescription: `Yerel işletmeler için Google Ads yönetimi aylık ${formatPrice(google.fee)}. Yönetim ücretini, örnek reklam bütçesini ve kampanya kapsamını görün.`,
    intro: "Tamir, bakım, montaj veya servis hizmeti arayan müşterilere Google’da ulaşın. Reklamı hizmet verdiğiniz bölgeye göre kurup her gün kontrol edelim.",
    details: [
      { heading: "Hizmet ve bölgeye göre Google Arama reklamı", body: "Örneğin, Bornova’da şanzıman tamiri yapan bir servis için bu hizmeti arayan kişilere odaklanırız. Hangi işleri almak istediğinize ve servis verdiğiniz ilçelere göre aramaları ve reklam metinlerini planlarız." },
      { heading: "Günlük kontrol ve talep ölçümü", body: "Reklamın hangi aramalarda göründüğünü ve bütçenin nereye gittiğini kontrol ederiz. Raporlamada reklam harcamasıyla birlikte ölçülebilen telefon tıklamalarını ve form taleplerini gösteririz." },
    ],
    faqs: [
      { question: "Google Ads yönetimi fiyatına neler dahil?", answer: `${budgetAnswer(google)} Yönetim ücretine kampanyanın kurulumu ve günlük takibi dahil.` },
      { question: "Google reklamları hangi işletmelere uygun?", answer: "Müşterileri Google’da belirli bir hizmet arayan oto servisleri, tamir atölyeleri ve yerel hizmet işletmeleri için iyi bir başlangıç olabilir." },
      { question: "Telefon tıklaması neyi gösterir?", answer: "Bir ziyaretçinin telefon düğmesine dokunduğunu gösterir. Cevaplanan aramaları ve işe dönüşen talepleri işletmenizle birlikte değerlendirebiliriz." },
    ],
  },
  {
    ...meta,
    title: "Instagram ve Facebook Reklam Yönetimi Fiyatı | Hadi Ajans",
    metaDescription: `Instagram ve Facebook reklam yönetimi aylık ${formatPrice(meta.fee)}. Meta reklam bütçesini, kampanya kapsamını ve WhatsApp mesaj hedefini inceleyin.`,
    intro: "Hizmetinizi Instagram ve Facebook’ta bölgenizdeki kişilere gösterin. İlgilenen müşteriler WhatsApp’tan yazabilsin, reklamı biz takip edelim.",
    details: [
      { heading: "Hizmetinizi görselle anlatan Meta reklamları", body: "Örneğin, bir araç kaplama atölyesi yaptığı işin öncesini ve sonrasını gösterebilir. Öne çıkaracağımız hizmeti, erişmek istediğiniz bölgeyi ve kullanılabilecek görselleri sizinle belirleriz." },
      { heading: "WhatsApp mesajı için kampanya kurulumu", body: "İşletmenize uygun olduğunda reklamı WhatsApp görüşmesi başlatacak şekilde planlarız. Ekibimiz reklamı günlük kontrol eder ve ölçülebilen mesaj taleplerini raporlar." },
    ],
    faqs: [
      { question: "Instagram ve Facebook reklam yönetimi fiyatına neler dahil?", answer: `${budgetAnswer(meta)} Yönetim ücretine kampanyanın kurulumu ve günlük takibi dahil.` },
      { question: "Reklamlar için çekim de yaptırabilir miyim?", answer: "Çekim ihtiyacınız varsa prodüksiyon kapsamını ve bedelini ayrıca belirleriz. Elinizde kullanabileceğimiz görseller varsa ilk görüşmede konuşabiliriz." },
      { question: "Reklamlar hangi işler için uygun?", answer: "Oto bakım, araç kaplama ve atölye işleri gibi sonucu görselle anlatılabilen hizmetler için Instagram ve Facebook değerlendirilebilir." },
    ],
  },
  {
    ...website,
    title: "Küçük İşletmeler İçin Web Sitesi Kurulumu | Hadi Ajans",
    metaDescription: "21.000 TL’ye mobil uyumlu, tek sayfalık işletme sitesi. Hizmetlerinizi gösterin, müşterileriniz telefonla, WhatsApp’la veya formla ulaşsın.",
    intro: "Müşterileriniz hizmetlerinizi, adresinizi ve iletişim bilgilerinizi telefondan kolayca bulsun. İşletmeniz için tek sayfalık bir web sitesi kuralım.",
    details: [
      { heading: "İşletmenizin bilgileri tek sayfada", body: "Hazır tasarımı işletmenize uyarlayıp hizmetlerinizi, adresinizi ve iletişim bilgilerinizi mobil uyumlu bir sayfada toplarız." },
      { heading: "Müşteriler size kolayca ulaşsın", body: "Telefon ve WhatsApp düğmeleri ile talep formunu ekleriz. Reklam verecekseniz sayfada hangi hizmeti öne çıkaracağınızı görüşürüz." },
    ],
    faqs: [
      { question: "Web sitesi kurulum bedeli nedir?", answer: `Tek sayfalık web sitesi kurulum bedeli ${formatPrice(website.fee)}. Alan adı ve barındırma koşullarını teklif sırasında netleştiririz.` },
      { question: "Mevcut web sitemle reklam verebilir miyim?", answer: "Siteniz varsa mobil görünümünü, hizmet bilgilerini ve iletişim adımlarını birlikte inceleriz. Sonrasında reklam için hangi sayfayı kullanacağınızı belirleriz." },
    ],
  },
];
