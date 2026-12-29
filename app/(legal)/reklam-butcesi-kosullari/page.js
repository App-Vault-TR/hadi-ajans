import { budgetTerms as terms, company, requireLegalReady } from "../../../lib/company";
import { formatPrice } from "../../../lib/packages";
import { pageMetadata } from "../../../lib/seo";
import { SellerDetails } from "../contract-parts";

export const metadata = pageMetadata({
  title: "Reklam Bütçesi Koşulları | Hadi Ajans",
  description: "Müşteri panelinden kartla ödenen reklam bütçesinin tutarı, KDV’si, kullanımı ve iadesi hakkında ön bilgilendirme ve koşullar.",
  path: "/reklam-butcesi-kosullari",
});

const example = 5000;

export default function BudgetTermsPage() {
  requireLegalReady();
  return (
    <>
      <h1>Reklam Bütçesi Ön Bilgilendirme ve Koşulları</h1>
      <p className="legal-updated">Sürüm <time dateTime={terms.version}>{terms.date}</time></p>
      <p>Bu metin, müşteri panelinden kartla yapılan reklam bütçesi ödemeleri için geçerlidir. Ödemeden önce okuyup onaylamanız istenir. Onayladığınız metnin bir örneğini ödeme belgenizle birlikte panelden indirebilirsiniz.</p>

      <section id="satici">
        <h2>1. Satıcı</h2>
        <SellerDetails />
      </section>

      <section id="hizmet">
        <h2>2. Hizmetin konusu</h2>
        <p>Ödediğiniz reklam bütçesi, işletmeniz adına seçtiğiniz platformda (Google Ads veya Meta) reklam yayınlamak için kullanılır. Reklamların hazırlanması ve yönetimi, seçtiğiniz Hadi Ajans aboneliğinin kapsamına göre ekibimiz tarafından yürütülür.</p>
        <p>Reklam bütçesi yalnızca işletmenizin reklamlarında kullanılır. Başka bir ödemede kullanılamaz, başkasına devredilemez ve faiz getirmez.</p>
        <p>Reklamların göstereceği sonuç platformların işleyişine, rekabete ve hedeflemeye göre değişir. Belirli bir arama, mesaj veya satış sayısı taahhüt edilmez. İlk 30 gün için koşullu hizmet bedeli iade garantisi <a href="/iade-politikasi#arama-garantisi">İptal ve İade Politikası</a>’nda açıklanır; reklam bütçesi bu garantiye dahil değildir.</p>
      </section>

      <section id="tutar">
        <h2>3. Tutar ve vergiler</h2>
        <p>Panelde yazdığınız tutar, KDV hariç reklam bütçenizdir. Üzerine %{terms.vatPercent} KDV eklenir ve kartınızdan toplam tutar çekilir.</p>
        <ul>
          <li>Örnek reklam bütçesi: {formatPrice(example)}</li>
          <li>KDV (%{terms.vatPercent}): {formatPrice((example * terms.vatPercent) / 100)}</li>
          <li>Karttan çekilen toplam: <strong>{formatPrice(example + (example * terms.vatPercent) / 100)}</strong></li>
        </ul>
        <p>Ödemeniz için bu toplam üzerinden fatura düzenlenir.</p>
      </section>

      <section id="en-az">
        <h2>4. Aylık en az tutar</h2>
        <p>Bir takvim ayında yüklediğiniz toplam reklam bütçesi, KDV hariç en az {formatPrice(terms.monthlyMin)} olmalıdır. Ayın ilk ödemesi bu tutarı karşılar, aynı ay içindeki sonraki ödemelerde alt sınır aranmaz.</p>
        <p>Bütçe yüklemek zorunlu değildir. Ödeme tek seferliktir, kartınızdan kendiliğinden yeniden çekim yapılmaz.</p>
      </section>

      <section id="odeme">
        <h2>5. Ödeme</h2>
        <p>Kart bilgilerinizi iyzico’nun ödeme sayfasında girersiniz. Kart bilgileriniz Hadi Ajans’a iletilmez ve tarafımızca saklanmaz. Taksit uygulanmaz.</p>
      </section>

      <section id="baslangic">
        <h2>6. Reklamların başlaması</h2>
        <p>Ödemeniz {terms.holdDays} gün bekletilir. Bu süre dolduktan sonra ekibimiz bütçenizi reklam hesabınıza tanımlar ve reklamınızı başlatır. Platformun reklam incelemesi yayını ayrıca geciktirebilir.</p>
      </section>

      <section id="iade">
        <h2>7. İade</h2>
        <p>Ödemeden sonraki {terms.holdDays} gün içinde, gerekçe göstermeden iade isteyebilirsiniz. Panelde <a href="/musteripaneli/reklam-butcesi">Reklam bütçesi</a> sayfasında ödemenin altındaki “İade iste” düğmesini kullanın veya <a href={`mailto:${company.email}`}>{company.email}</a> adresine yazın. KDV dahil ödediğiniz tutarın tamamı, en geç 14 gün içinde ödemede kullandığınız karta iade edilir.</p>
        <p>Süre dolduktan sonra bütçe reklamlarınıza tanımlandığında, platformda harcanan tutar iade edilmez. Henüz harcanmamış tutar için {company.email} adresine yazabilirsiniz. Harcanmayan bütçe, talebinizin ulaştığı gün reklamlar durdurulup kalan tutar belirlendikten sonra iade edilir.</p>
        <p>Hatalı veya mükerrer ödemeler süreye bakılmaksızın iade edilir. İadenin kartınıza yansıması bankanıza göre birkaç gün sürebilir.</p>
      </section>

      <section id="sorumluluk">
        <h2>8. Platform kuralları</h2>
        <p>Reklamlarınız Google ve Meta’nın reklam politikalarına tabidir. Platform bir reklamı onaylamazsa reklamı düzeltip yeniden sunarız. Reklam hiç yayınlanamazsa harcanmayan bütçeniz iade edilir.</p>
      </section>

      <section id="veriler">
        <h2>9. Kişisel veriler</h2>
        <p>Ödeme ve fatura için verdiğiniz bilgiler, ödemenin alınması, faturanın düzenlenmesi ve yasal saklama yükümlülüğü için işlenir. T.C. kimlik numaranız yalnızca ödeme kuruluşu iyzico’ya iletilir, panelde saklanmaz. Ayrıntılar <a href="/gizlilik-politikasi">Gizlilik Politikası</a> sayfasındadır.</p>
      </section>

      <section id="basvuru">
        <h2>10. Uyuşmazlık ve başvuru</h2>
        <p>Sorularınız ve şikâyetleriniz için {company.email} adresine yazabilir veya {company.phone} numarasını arayabilirsiniz. Tüketici sayılan müşterilerimizin mevzuattan doğan cayma ve diğer hakları saklıdır; bu müşteriler parasal sınırlara göre tüketici hakem heyetine veya tüketici mahkemesine başvurabilir.</p>
      </section>
    </>
  );
}
