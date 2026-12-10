import { pageMetadata } from "../../../lib/seo";

export const metadata = pageMetadata({
  title: "Kullanım Koşulları | Hadi Ajans",
  description: "Hadi Ajans web sitesinin kullanım koşulları ve hizmet taleplerine ilişkin bilgiler.",
  path: "/kullanim-kosullari",
});

export default function TermsPage() {
  return (
    <>
      <h1>Kullanım Koşulları</h1>
      <p className="legal-updated">Son güncelleme <time dateTime="2026-12-10">10 Aralık 2026</time></p>
      <p>
        hadiajans.com, Konuk Reklam Pazarlama ve Ticaret Limited Şirketi tarafından Hadi Ajans markasıyla işletilir.
        Bu koşullar sitenin herkese açık sayfaları, içerikleri ve iletişim kanallarının kullanımını kapsar.
      </p>

      <section>
        <h2>Hizmet ve teklif talepleri</h2>
        <p>
          Sitede Google Ads ve Meta reklam yönetimi ile web sitesi hizmetleri hakkında bilgi alabilir ve bir görüşme talep edebilirsiniz.
          Telefon, WhatsApp veya aranma formu üzerinden bize ulaşmanız görüşme sürecini başlatır.
          Hizmetin kapsamı, yönetim bedeli, reklam bütçesi, vergiler, ödeme takvimi ve sona erme koşulları, tarafların kabul ettiği teklif veya hizmet sözleşmesiyle belirlenir.
        </p>
        <p>
          Sitedeki bütçe tahminleri ve örnek panel, hizmetin işleyişini gösterir.
          Kampanya sonuçları bütçe, rekabet, dönemsel talep ve reklam platformlarının kararları gibi etkenlere göre değişir.
        </p>
      </section>

      <section>
        <h2>Sitenin kullanımı ve içerik hakları</h2>
        <p>
          İletişime geçerken doğru bilgiler verin ve yalnızca paylaşma yetkiniz olan bilgileri iletin.
          Sitenin güvenliğini veya erişilebilirliğini bozacak girişimler, izinsiz erişim ve istenmeyen toplu gönderimler yasaktır.
        </p>
        <p>
          Sitedeki Hadi Ajans markası, tasarımlar, metinler ve görseller ilgili hak sahiplerine aittir.
          Mevzuatın izin verdiği kullanımlar saklıdır. Ticari yeniden kullanım için ilgili hak sahibinin izni gerekir.
        </p>
      </section>

      <section>
        <h2>Üçüncü taraf platformları</h2>
        <p>
          WhatsApp üzerinden iletişim kurduğunuzda WhatsApp’ın kendi kullanım ve gizlilik koşulları geçerlidir.
          Google ve Meta reklam hizmetleri, ilgili reklam platformlarının kurallarına ve onay süreçlerine tabidir.
        </p>
      </section>

      <section>
        <h2>Uygulanacak hukuk ve iletişim</h2>
        <p>
          Bu koşullara Türk hukuku uygulanır. Zorunlu mevzuattan doğan haklar ve başvuru yolları saklıdır.
          Sorularınız için <a href="mailto:team@sellfmedia.com">team@sellfmedia.com</a> adresinden bize ulaşabilirsiniz.
          Kişisel verilerin işlenmesi hakkında bilgi için <a href="/gizlilik-politikasi">Gizlilik Politikası</a> sayfasına bakabilirsiniz.
        </p>
      </section>
    </>
  );
}
