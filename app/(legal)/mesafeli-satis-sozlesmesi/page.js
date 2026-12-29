import { company, requireLegalReady } from "../../../lib/company";
import { openingTime, PlanPrices, SellerDetails, VersionNote } from "../contract-parts";

export const metadata = { title: "Mesafeli Satış Sözleşmesi | Hadi Ajans", robots: { index: false, follow: true } };

export default function DistanceContractPage() {
  requireLegalReady();
  const mail = <a href={`mailto:${company.email}`}>{company.email}</a>;

  return (
    <>
      <h1>Mesafeli Satış Sözleşmesi</h1>
      <VersionNote />

      <section>
        <h2>1. Taraflar</h2>
        <p>Satıcı (Hadi Ajans):</p>
        <SellerDetails />
        <p>
          Abone: Satın alma formunda adı, soyadı, iletişim ve fatura bilgileri yazılı kişi. Şirket adına alımda, fatura bilgileri yazılı şirket.
          Abone, verdiği bilgilerin doğru olduğunu ve şirket adına işlem yapıyorsa buna yetkili olduğunu kabul eder.
        </p>
      </section>

      <section>
        <h2>2. Konu</h2>
        <p>
          Bu sözleşme, abonenin hadiajans.com üzerinden satın aldığı Hadi Ajans reklam yönetimi ve Hadi Konsol raporlama paneli aboneliğinin koşullarını düzenler.
          <a href="/on-bilgilendirme-formu"> Ön bilgilendirme formu</a> ve <a href="/iade-politikasi">İptal ve İade Politikası</a> sözleşmenin parçasıdır.
        </p>
      </section>

      <section>
        <h2>3. Sözleşmenin kurulması ve süresi</h2>
        <p>
          Sözleşme, abone ön bilgilendirme formunu ve bu sözleşmeyi onaylayıp ilk ödemeyi tamamladığında kurulur. Sözleşme tarihi ilk ödemenin tarihidir.
          Abonelik belirsiz sürelidir ve aylık dönemler hâlinde sürer. Taahhüt süresi yoktur.
        </p>
      </section>

      <section>
        <h2>4. Hizmet</h2>
        <p>
          Abonelik, satın alınan pakete göre Google Ads, Meta veya her iki platformda reklamların hazırlanmasını, kurulmasını, günlük takibini ve yönetimini, ayrıca Hadi Konsol üzerinden harcama, tıklama ve ölçülebilen talep verilerinin raporlanmasını kapsar.
          Google Ads ve Meta paketi tek aboneliktir, sona ermesi iki hizmeti birlikte kapsar.
          Panel erişimi ödemeden sonra ekibimiz tarafından {openingTime()} içinde açılır. Raporlar, reklam hesabı panele bağlandıktan sonra görünür.
          Erişim bu sürede açılmazsa abone sözleşmeyi feshedebilir ve ödediği tutarın tamamı iade edilir.
        </p>
        <p>
          Veriler Google ve Meta’dan alınır. Hadi Ajans bu platformların kesinti, gecikme ve veri düzeltmelerinden sorumlu değildir, ancak bunlar giderildiğinde paneli günceller.
          Belirli bir satış veya müşteri sayısı taahhüt edilmez. Aşağıdaki koşullu hizmet bedeli iade garantisi saklıdır. Reklam bütçesi, web sitesi, prodüksiyon ve diğer ajans hizmetleri aboneliğe dahil değildir.
        </p>
        <p>Abone reklam bütçesini panelden ayrıca yükler. Ödeme 7 gün bekletilir, ardından ekibimiz bütçeyi reklam hesabına tanımlayıp reklamları başlatır. Platform incelemesi yayını ayrıca geciktirebilir. <a href="/reklam-butcesi-kosullari">Reklam Bütçesi Koşulları</a> uygulanır.</p>
        <p>Reklamın yayına başladığı tarihten itibaren ilk 30 gün içinde reklamdan kaynaklanan hiçbir gerçek müşteri araması alınmazsa ilk 30 günün hizmet bedeli iade edilir. Telefon bağlantısına tıklanması tek başına gerçek müşteri araması sayılmaz. Reklam bütçesi bu hizmet bedeli iade garantisine dahil değildir. <a href="/iade-politikasi#arama-garantisi">İptal ve İade Politikası</a> bu garantinin ve başvuru yolunun ayrıntılarını düzenler.
        </p>
      </section>

      <section>
        <h2>5. Fiyat ve ödeme</h2>
        <PlanPrices />
        <p>
          Abone, seçtiği paketin bedelini öder. İlk ödeme satın alma sırasında, sonraki ödemeler her aylık dönemin başında kayıtlı karttan otomatik alınır.
          Ödemeler iyzico altyapısıyla alınır. Fatura, abonenin verdiği bilgilerle elektronik olarak düzenlenir.
        </p>
        <p>Devam eden aboneliğin fiyatı, abone yeni fiyatı ayrıca onaylamadıkça değişmez.</p>
      </section>

      <section>
        <h2>6. Ödemenin alınamaması</h2>
        <p>
          Aylık ödeme alınamazsa aboneye e-posta veya telefonla bilgi verilir. Ödenmiş dönem bittikten sonra ödeme yapılana kadar panel erişimi durdurulabilir.
          Kullanılmayan dönem için bedel istenmez. Gecikme faizi uygulanmaz.
        </p>
        <p>
          Ödeme alınamadığı için panel erişimi durdurulursa abonenin reklamları da durdurulur. Bütçenin harcanmayan kısmı aboneye aittir; ödeme yapılınca reklamlar yeniden başlatılır, abone isterse kalan tutar iade edilir.
        </p>
      </section>

      <section>
        <h2>7. Panelin kullanımı</h2>
        <p>
          Panele, abonenin bildirdiği telefon numarasına WhatsApp ile gönderilen kodla girilir. Abone giriş kodunu ve bağlantılarını başkalarıyla paylaşmamalı, numarası değişirse Hadi Ajans’a bildirmelidir.
          Panelin güvenliğini bozacak girişimler ve başkasının verilerine erişme denemeleri yasaktır.
        </p>
      </section>

      <section>
        <h2>8. Cayma hakkı</h2>
        <p>
          Abone, sözleşmenin kurulduğu günden itibaren 14 gün içinde gerekçe göstermeden ve cezai şart ödemeden cayabilir. Paneli kullanmaya başlamış olmak bu hakkı ortadan kaldırmaz.
          Bildirimin süre dolmadan {mail} adresine veya satıcının posta adresine yazılı olarak gönderilmesi yeterlidir.
        </p>
        <p>
          Hadi Ajans, ödenen tutarın tamamını bildirimin ulaşmasından sonra en geç 14 gün içinde, ödemede kullanılan karta, tek seferde ve masrafsız iade eder.
        </p>
      </section>

      <section>
        <h2>9. Aboneliğin sona ermesi</h2>
        <p>Abone, aboneliğini istediği zaman gerekçe göstermeden ve cezai şart ödemeden iki yoldan biriyle sona erdirebilir:</p>
        <ul>
          <li>Müşteri panelindeki Abonelik sayfasından iptal. Yeni ödeme alınmaz, panel ödenmiş dönemin sonuna kadar kullanılır.</li>
          <li>{mail} adresine yazarak hemen fesih. Fesih en geç 7 gün içinde yerine getirilir, ödenmiş dönemin kalan günlerine düşen tutar 15 gün içinde kesintisiz iade edilir.</li>
        </ul>
        <p>
          Hadi Ajans hizmeti sona erdirmek isterse aboneye en az 30 gün önce e-postayla bildirir ve kullanılmayan döneme ait tutarı iade eder.
          Abonenin 7. maddeyi ağır biçimde ihlal etmesi hâlinde erişim beklemeden durdurulabilir.
        </p>
      </section>

      <section>
        <h2>10. Mücbir sebep</h2>
        <p>Doğal afet, savaş, genel internet veya elektrik kesintisi gibi tarafların kontrolü dışındaki olaylarda yükümlülükler olay süresince ertelenir. Hizmet bu nedenle 30 günden uzun süre verilemezse abone sözleşmeyi feshedebilir ve kullanılmayan döneme ait tutarı geri alır.</p>
      </section>

      <section>
        <h2>11. Kişisel veriler</h2>
        <p>Kişisel verilerin nasıl işlendiği <a href="/gizlilik-politikasi">Gizlilik Politikası ve KVKK Aydınlatma Metni</a>’nde açıklanır.</p>
      </section>

      <section>
        <h2>12. Uygulanacak hukuk ve uyuşmazlıklar</h2>
        <p>
          Sözleşmeye Türk hukuku uygulanır. Tüketiciler, mevzuattaki parasal sınırlara göre tüketici hakem heyetine veya arabuluculuk sürecinden sonra tüketici mahkemesine başvurabilir.
          Tüketici sayılmayan abonelerle uyuşmazlıklarda İstanbul mahkemeleri ve icra daireleri yetkilidir. Tarafların emredici mevzuattan doğan hakları saklıdır.
        </p>
      </section>
    </>
  );
}
