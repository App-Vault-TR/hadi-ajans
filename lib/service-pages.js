import { estimatedTotal, formatPrice, mediaBudget, packages, projectServices } from "./packages";

const [google, meta] = packages;
const [website] = projectServices;

function budgetAnswer({ fee }) {
  return `Yönetim ücreti aylık ${formatPrice(fee)}. KDV dahil önerilen ${mediaBudget} reklam bütçesiyle aylık toplam ${estimatedTotal(fee)} TL (vergiler dahil). Medya bütçesini hizmet verdiğiniz bölge ve rekabete göre birlikte belirliyoruz.`;
}

export const servicePages = [
  {
    ...google,
    title: "Google Reklam Ajansı ve Ads Yönetimi Fiyatı | Hadi Ajans",
    metaDescription: `Yerel işletmeler için Google Ads yönetimi aylık ${formatPrice(google.fee)}. Yönetim ücretini, örnek reklam bütçesini ve kampanya kapsamını görün.`,
    intro: "Yakınında kuaför, kahvehane, butik veya başka bir yerel işletme arayan müşterilere Google’da ulaşın. Reklamınızı hizmet verdiğiniz bölgeye göre kurup her gün kontrol edelim.",
    details: [
      { heading: "Hizmet ve bölgeye göre Google Arama reklamı", body: "Bir kuaför için yakın çevredeki saç kesimi veya boya aramalarına odaklanabiliriz. Bir butik için bölgedeki mağaza ve ürün aramalarını değerlendirebiliriz. Reklamı işletmeniz için önemli olan aramalara ve konuma göre planlarız." },
      { heading: "Günlük kontrol ve talep ölçümü", body: "Reklamın hangi aramalarda göründüğünü ve bütçenin nereye gittiğini kontrol ederiz. Raporlamada reklam harcamasıyla birlikte ölçülebilen telefon tıklamalarını ve form taleplerini gösteririz." },
    ],
    faqs: [
      { question: "Google Ads yönetimi fiyatına neler dahil?", answer: `${budgetAnswer(google)} Yönetim ücretine kampanyanın kurulumu ve günlük takibi dahil.` },
      { question: "Google reklamları hangi işletmelere uygun?", answer: "Kuaförler, mağazalar, kafe ve kahvehaneler ile servis işletmeleri için uygun olabilir. Müşterileriniz sizi genellikle konuma, ürüne veya hizmete göre arıyorsa Google Arama’yı değerlendirebiliriz." },
      { question: "Telefon tıklaması neyi gösterir?", answer: "Bir ziyaretçinin telefon düğmesine dokunduğunu gösterir. Cevaplanan aramaları ve işe dönüşen talepleri işletmenizle birlikte değerlendirebiliriz." },
    ],
  },
  {
    ...meta,
    title: "Instagram ve Facebook Reklam Yönetimi Fiyatı | Hadi Ajans",
    metaDescription: `Instagram ve Facebook reklam yönetimi aylık ${formatPrice(meta.fee)}. Meta reklam bütçesini, kampanya kapsamını ve WhatsApp mesaj hedefini inceleyin.`,
    intro: "Hizmetinizi Instagram ve Facebook’ta bölgenizdeki kişilere gösterin. İlgilenen müşteriler WhatsApp’tan yazabilsin, reklamı biz takip edelim.",
    details: [
      { heading: "Hizmetinizi görselle anlatan Meta reklamları", body: "Bir butik yeni koleksiyonunu, bir kahvehane ortamını ve menüsünü, bir kuaför ise yaptığı saç modellerini gösterebilir. Tanıtacağımız ürünü veya hizmeti, bölgeyi ve kullanılabilecek görselleri birlikte belirleriz." },
      { heading: "WhatsApp mesajı için kampanya kurulumu", body: "İşletmenize uygun olduğunda reklamı WhatsApp görüşmesi başlatacak şekilde planlarız. Ekibimiz reklamı günlük kontrol eder ve ölçülebilen mesaj taleplerini raporlar." },
    ],
    faqs: [
      { question: "Instagram ve Facebook reklam yönetimi fiyatına neler dahil?", answer: `${budgetAnswer(meta)} Yönetim ücretine kampanyanın kurulumu ve günlük takibi dahil.` },
      { question: "Reklamlar için çekim de yaptırabilir miyim?", answer: "Çekim ihtiyacınız varsa prodüksiyon kapsamını ve bedelini ayrıca belirleriz. Elinizde kullanabileceğimiz görseller varsa ilk görüşmede konuşabiliriz." },
      { question: "Reklamlar hangi işler için uygun?", answer: "Ürününü, yaptığı işi veya mekânını fotoğraf ve videoyla gösterebilen küçük işletmeler için uygundur. Örneğin butik mağazalar yeni ürünlerini, kafe ve kahvehaneler mekânlarını, kuaförler de iş örneklerini öne çıkarabilir." },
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
