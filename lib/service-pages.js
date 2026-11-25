import { estimatedTotal, formatPrice, mediaBudget, packages, projectServices } from "./packages";

const [google, meta] = packages;
const [website] = projectServices;

function budgetAnswer({ fee }) {
  return `Yönetim ücreti aylık ${formatPrice(fee)}. Önerilen ${mediaBudget} reklam bütçesiyle aylık toplam ${estimatedTotal(fee)} TL. Medya bütçesini hizmet verdiğiniz bölge ve rekabete göre birlikte belirliyoruz.`;
}

export const servicePages = [
  {
    ...google,
    title: "Google Ads Yönetimi ve Fiyatı | Hadi Ajans",
    metaDescription: "Yerel işletmeler için Google Ads yönetimi aylık 12.000 TL. Hizmet bölgenizi, Google reklam bütçenizi ve aranma hedefinizi birlikte planlayalım.",
    intro: "Tamir, bakım, montaj veya servis hizmeti arayan müşterilere Google’da ulaşın. Reklamı hizmet verdiğiniz bölgeye göre kurup her gün kontrol edelim.",
    details: [
      { heading: "Hizmetinizi arayan kişiye ulaşın", body: "Hangi işleri almak istediğinizi ve hangi ilçelere servis verdiğinizi konuşuruz. Arama kampanyasını bu hizmetlere ve bölgelere göre planlarız." },
      { heading: "Reklam harcamasını ve talepleri görün", body: "Reklamı günlük kontrol ederiz. Raporlamada reklam harcamasıyla birlikte ölçülebilen telefon tıklamalarını ve form taleplerini gösteririz." },
    ],
    faqs: [
      { question: "Google Ads yönetimi ne kadar?", answer: budgetAnswer(google) },
      { question: "Google reklamları hangi işletmelere uygun?", answer: "Müşterileri Google’da belirli bir hizmet arayan oto servisleri, tamir atölyeleri ve yerel hizmet işletmeleri için iyi bir başlangıç olabilir." },
      { question: "Telefon tıklaması neyi gösterir?", answer: "Bir ziyaretçinin telefon düğmesine dokunduğunu gösterir. Cevaplanan aramaları ve işe dönüşen talepleri işletmenizle birlikte değerlendirebiliriz." },
    ],
  },
  {
    ...meta,
    title: "Instagram ve Facebook Reklam Yönetimi | Hadi Ajans",
    metaDescription: "Instagram ve Facebook reklam yönetimi aylık 9.000 TL. Bölgenize yönelik Meta reklamları ve WhatsApp üzerinden gelen talepler için görüşelim.",
    intro: "Hizmetinizi Instagram ve Facebook’ta bölgenizdeki kişilere gösterin. İlgilenen müşteriler WhatsApp’tan yazabilsin, reklamı biz takip edelim.",
    details: [
      { heading: "Hangi işi öne çıkaracağınızı seçin", body: "Öne çıkarmak istediğiniz hizmeti, hizmet bölgenizi ve kullanabileceğimiz mevcut görselleri birlikte belirleriz." },
      { heading: "Mesaj almak için kampanyayı kurun", body: "İşletmenize uygun olduğunda reklamı WhatsApp görüşmesi başlatacak şekilde planlarız. Ekibimiz reklamı günlük kontrol eder ve ölçülebilen mesaj taleplerini raporlar." },
    ],
    faqs: [
      { question: "Instagram ve Facebook reklam yönetimi ne kadar?", answer: budgetAnswer(meta) },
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
