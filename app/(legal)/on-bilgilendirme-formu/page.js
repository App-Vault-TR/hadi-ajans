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
      <p>Bu form, Hadi Konsol aboneliğini satın almadan önce bilmeniz gerekenleri içerir. Ödemeden önce okuyup onaylamanız istenir.</p>

      <section>
        <h2>1. Satıcı</h2>
        <SellerDetails />
        <p>Soru ve şikâyetlerinizi aynı e-posta adresine ve telefon numarasına iletebilirsiniz.</p>
      </section>

      <section>
        <h2>2. Hizmetin temel nitelikleri</h2>
        <p>
          Hadi Konsol, reklam kampanyalarınızın harcama, tıklama ve talep verilerini internet üzerinden gösteren bir raporlama panelidir.
          Seçtiğiniz pakete göre Google Ads verilerini, Meta (Instagram ve Facebook) verilerini veya ikisini birlikte görürsünüz. Her paket ayrı bir aboneliktir.
          Google Ads ve Meta paketi tek aboneliktir: tek ödeme alınır, iptal veya cayma iki raporu birlikte kapsar.
        </p>
        <p>
          Reklam yönetimi, reklam bütçesi, web sitesi ve diğer ajans hizmetleri aboneliğe dahil değildir.
          Veriler Google ve Meta’dan alınır. Bu platformlardaki gecikme ve düzeltmeler paneldeki rakamlara yansıyabilir.
          Abonelik, belirli bir reklam sonucunu taahhüt etmez.
        </p>
        <p>Paneli kullanmak için internet bağlantısı, güncel bir tarayıcı ve giriş kodunu alacağınız, WhatsApp kullanılan bir Türkiye cep telefonu numarası gerekir.</p>
      </section>

      <section>
        <h2>3. Toplam fiyat ve ödeme</h2>
        <PlanPrices />
        <p>
          Bu tutar her aylık dönem için ödeyeceğiniz toplam bedeldir. Ek ücret alınmaz.
          İlk ödeme satın alma sırasında, sonraki ödemeler her ay kayıtlı kartınızdan otomatik alınır.
        </p>
        <p>Ödeme yalnızca banka veya kredi kartıyla, iyzico altyapısı üzerinden yapılır. Kart bilgileriniz iyzico’da saklanır, bize iletilmez.</p>
      </section>

      <section>
        <h2>4. Süre ve hizmetin başlaması</h2>
        <p>
          Abonelik belirsiz sürelidir, aylık dönemler hâlinde siz sona erdirene kadar sürer. Taahhüt ve asgari kullanım süresi yoktur.
          Panel erişiminiz, ödemenizden sonra {openingTime()} içinde açılır. Raporlar, reklam hesabınız panele bağlandıktan sonra görünür.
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
