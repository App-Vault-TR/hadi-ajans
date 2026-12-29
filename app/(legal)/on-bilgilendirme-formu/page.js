import { company, requireLegalReady } from "../../../lib/company";
import { openingTime, PlanPrices, SellerDetails, VersionNote } from "../contract-parts";

export const metadata = { title: "Ön Bilgilendirme Formu | Hadi Ajans", robots: { index: false, follow: true } };

export default function PreInformationPage() {
  requireLegalReady();
  const mail = <a href={`mailto:${company.email}`}>{company.email}</a>;

  return (
    <>
      <h1>Ön Bilgilendirme Formu</h1>
      <VersionNote />
      <p>Bu form, Hadi Ajans reklam yönetimi ve Hadi Konsol aboneliğini satın almadan önce bilmeniz gerekenleri içerir. Ödemeden önce okuyup onaylamanız istenir.</p>

      <section>
        <h2>1. Satıcı</h2>
        <SellerDetails />
        <p>Soru ve şikâyetlerinizi aynı e-posta adresine ve telefon numarasına iletebilirsiniz.</p>
      </section>

      <section>
        <h2>2. Hizmetin temel nitelikleri</h2>
        <p>
          Abonelik, seçtiğiniz platformda (Google Ads, Meta veya her ikisi) reklamların hazırlanması, kurulması, günlük takibi ve yönetimi ile Hadi Konsol raporlama paneline erişimi kapsar. Panelde harcamayı ve ölçülebilen tıklama ve talepleri görürsünüz.
          Google Ads ve Meta paketi tek aboneliktir: tek ödeme alınır, iptal veya cayma iki hizmeti birlikte kapsar.
        </p>
        <p>
          Reklam bütçesi, web sitesi, prodüksiyon ve diğer ajans hizmetleri abonelik bedeline dahil değildir. Reklam bütçesi ayrıca yüklenir.
          Veriler Google ve Meta’dan alınır. Bu platformlardaki gecikme ve düzeltmeler paneldeki rakamlara yansıyabilir.
          Belirli bir satış veya müşteri sayısı taahhüt edilmez. Aşağıdaki koşullu hizmet bedeli iade garantisi saklıdır.
        </p>
        <p>Reklamın yayına başladığı tarihten itibaren ilk 30 gün içinde reklamdan kaynaklanan hiçbir gerçek müşteri araması alınmazsa ilk 30 günün hizmet bedelini iade ederiz. Telefon bağlantısına tıklanması tek başına gerçek müşteri araması sayılmaz. Reklam bütçesi bu hizmet bedeli iade garantisine dahil değildir. Ayrıntılar <a href="/iade-politikasi#arama-garantisi">İptal ve İade Politikası</a> sayfasındadır.
        </p>
        <p>Paneli kullanmak için internet bağlantısı, güncel bir tarayıcı ve giriş kodunu alacağınız, WhatsApp kullanılan bir Türkiye cep telefonu numarası gerekir.</p>
      </section>

      <section>
        <h2>3. Toplam fiyat ve ödeme</h2>
        <PlanPrices />
        <p>
          Bu tutar her aylık dönem için seçilen reklam yönetimi ve panel hizmet bedelidir. Reklam bütçesi ve ayrıca talep ettiğiniz diğer hizmetler bu bedele dahil değildir.
          İlk ödeme satın alma sırasında, sonraki ödemeler her ay kayıtlı kartınızdan otomatik alınır.
        </p>
        <p>Ödeme yalnızca banka veya kredi kartıyla, iyzico altyapısı üzerinden yapılır. Kart bilgileriniz iyzico’da saklanır, bize iletilmez.</p>
      </section>

      <section>
        <h2>4. Süre ve hizmetin başlaması</h2>
        <p>
          Abonelik belirsiz sürelidir, aylık dönemler hâlinde siz sona erdirene kadar sürer. Taahhüt ve asgari kullanım süresi yoktur.
          Panel erişiminiz, ödemenizden sonra ekibimiz tarafından {openingTime()} içinde açılır. Raporlar, reklam hesabınız panele bağlandıktan sonra görünür.
          Reklam bütçenizi panelden yükleyebilirsiniz. Ödeme 7 gün bekletilir; sonra ekibimiz bütçeyi reklam hesabınıza tanımlayıp reklamınızı hazırlayarak yayına alır. Platform incelemesi yayını ayrıca geciktirebilir. Ayrıntılar <a href="/reklam-butcesi-kosullari">Reklam Bütçesi Koşulları</a> sayfasındadır.
        </p>
      </section>

      <section>
        <h2>5. Cayma hakkı</h2>
        <p>
          Sözleşmenin kurulduğu günden itibaren 14 gün içinde, gerekçe göstermeden ve cezai şart ödemeden cayabilirsiniz.
          Paneli kullanmaya başlamış olmanız bu hakkı ortadan kaldırmaz.
        </p>
        <p>
          Cayma bildiriminizi süre dolmadan {mail} adresine veya yukarıdaki posta adresine yazılı olarak gönderin.
          Aşağıdaki örnek formu kullanabilir veya cayma isteğinizi kendi sözlerinizle yazabilirsiniz.
          Ödediğiniz tutarın tamamını, bildiriminiz bize ulaştıktan sonra en geç 14 gün içinde, ödeme yaptığınız karta, tek seferde ve masrafsız iade ederiz.
        </p>
      </section>

      <section>
        <h2>6. Aboneliği sona erdirme</h2>
        <p>
          Aboneliğinizi istediğiniz zaman, gerekçe göstermeden ve cezai şart ödemeden sona erdirebilirsiniz.
          Ayrıntılar <a href="/iade-politikasi">İptal ve İade Politikası</a> sayfasındadır.
        </p>
      </section>

      <section>
        <h2>7. Başvuru yolları</h2>
        <p>
          Uyuşmazlık hâlinde, mevzuattaki parasal sınırlara göre yerleşim yerinizdeki veya işlemin yapıldığı yerdeki tüketici hakem heyetine ya da tüketici mahkemesine başvurabilirsiniz.
          Tüketici mahkemesine başvurmadan önce arabulucuya başvurulması dava şartıdır.
        </p>
      </section>

      <section id="ornek-cayma-formu">
        <h2>Örnek cayma formu</h2>
        <p>Yalnızca sözleşmeden caymak istiyorsanız doldurup gönderin.</p>
        <ul>
          <li>Kime: {company.title}, {company.address}, {company.email}</li>
          <li>Hadi Konsol aboneliğine ilişkin sözleşmeden cayma hakkımı kullandığımı bildiririm.</li>
          <li>Abonelik paketi:</li>
          <li>Satın alma tarihi:</li>
          <li>Ödenen tutar:</li>
          <li>Ad soyad veya unvan:</li>
          <li>Abonelikte kullanılan telefon ve e-posta:</li>
          <li>Adres:</li>
          <li>Tarih ve kâğıt üzerinde gönderiliyorsa imza:</li>
        </ul>
      </section>
    </>
  );
}
