import { pageMetadata } from "../../../lib/seo";

export const metadata = pageMetadata({
  title: "Gizlilik Politikası ve KVKK Aydınlatma Metni | Hadi Ajans",
  description: "Hadi Ajans web sitesinde ve iletişim kanallarında kişisel verilerin nasıl işlendiği ve KVKK kapsamındaki haklarınız.",
  path: "/gizlilik-politikasi",
});

export default function PrivacyPage() {
  return (
    <>
      <h1>Gizlilik Politikası ve KVKK Aydınlatma Metni</h1>
      <p className="legal-updated">Son güncelleme <time dateTime="2026-12-10">10 Aralık 2026</time></p>
      <p>
        6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında veri sorumlusu, Hadi Ajans markasını işleten Konuk Reklam Pazarlama ve Ticaret Limited Şirketi’dir.
        Bu metin, hadiajans.com’un herkese açık sayfalarını ziyaret ettiğinizde ve bu sayfalardaki kanallardan bize ulaştığınızda işlenen kişisel verileri kapsar.
      </p>

      <section id="aranma-talebi">
        <h2>İletişim ve aranma talepleri</h2>
        <p>
          Aranma formu açık olduğunda adınızı, işletme adınızı, telefon numaranızı ve belirtirseniz ilgilendiğiniz hizmeti form üzerinden elektronik olarak alırız.
          Telefon veya WhatsApp üzerinden bize ulaştığınızda numaranızı ve görüşme ya da yazışmada verdiğiniz bilgileri alırız.
          Bu bilgileri talebinizi değerlendirmek, size dönüş yapmak, görüşmeyi yürütmek ve istediğinizde teklif hazırlamak için kullanırız.
        </p>
        <p>
          Olası bir sözleşmenin tarafı olmanız ve işlemenin sözleşmenin kurulması için gerekli olması hâlinde dayanağımız KVKK m. 5/2(c)’dir.
          Bir işletme adına iletişim kurduğunuzda veya genel bir soru sorduğunuzda, temel hak ve özgürlükleriniz korunarak iletişimi yürütme konusundaki meşru menfaatimize dayanırız (m. 5/2(f)).
        </p>
      </section>

      <section id="abonelik-basvurusu">
        <h2>Abonelik başvuruları</h2>
        <p>
          Başvuru formunda cep telefonu numaranızı, e-posta adresinizi ve seçtiğiniz abonelik planını elektronik olarak alır ve Hadi Konsol’da bekleyen başvuru olarak saklarız.
          Bu bilgileri talebinizi değerlendirmek, abonelik işlemlerini hazırlamak ve başvurunuzla ilgili size ulaşmak için kullanırız.
          Sözleşmenin tarafı olmanız ve işlemenin sözleşmenin kurulması için gerekli olması hâlinde KVKK m. 5/2(c), bir işletme adına başvurduğunuzda ise başvuruyu yürütmeye ilişkin meşru menfaatimiz kapsamında m. 5/2(f) uygulanır.
        </p>
        <p>Hadi Konsol’un barındırma ve veritabanı hizmetleri Vercel ile Neon altyapısını kullanır. Başvuru bilgileri, başvuruyu yürütmek için gereken süre boyunca saklanır.</p>
      </section>

      <section>
        <h2>Site ziyareti ve teknik veriler</h2>
        <p>
          Tarayıcınızın bağlantı sırasında ilettiği IP adresi, istek zamanı, sayfa yolu ve tarayıcı bilgileri barındırma altyapısında otomatik olarak işlenir.
          Bunları sayfaları sunmak, teknik hataları gidermek ve kötüye kullanımı önlemek için, sitenin güvenli biçimde işletilmesine ilişkin meşru menfaatimize dayanarak işleriz (m. 5/2(f)).
        </p>
      </section>

      <section>
        <h2>Verilerin paylaşılması ve yurt dışına aktarım</h2>
        <p>
          Site istekleri Vercel’in barındırma altyapısından geçer. Aranma formu açık olduğunda form bilgileri, talebi ekibimize iletmek için Resend ve e-posta altyapısı üzerinden işlenir.
          WhatsApp üzerinden bize ulaştığınızda, numaranız ve iletileriniz WhatsApp’ın altyapısı üzerinden bize ulaşır. WhatsApp, kendi hizmetine ilişkin veri işlemlerini kendi gizlilik politikası kapsamında yürütür.
        </p>
        <p>
          Bu hizmetlerin ilgili altyapısı yurt dışında bulunabilir. Yurt dışına aktarım için KVKK m. 9’daki şartlar aranır.
          Mevzuatın gerektirdiği durumlarda talep edilen veriler yetkili kamu kurum ve kuruluşlarına yasal yükümlülüğün yerine getirilmesi amacıyla iletilir (m. 5/2(ç)).
          Uyuşmazlık durumunda gerekli bilgiler, bir hakkın tesisi, kullanılması veya korunması amacıyla yetkili mercilere ve hukuki danışmanlara iletilebilir (m. 5/2(e)).
        </p>
      </section>

      <section>
        <h2>Saklama süresi</h2>
        <p>
          İletişim bilgilerini talebi değerlendirmek ve görüşmeyi sonuçlandırmak için gereken süre boyunca, teknik verileri ise sitenin işletimi ve güvenliği için gereken süre boyunca saklarız.
          Bir yasal saklama yükümlülüğü veya uyuşmazlık varsa ilgili süreler esas alınır. İşleme nedenleri ortadan kalktığında verileri KVKK uyarınca siler, yok eder veya anonim hâle getiririz.
        </p>
      </section>

      <section>
        <h2>KVKK kapsamındaki haklarınız</h2>
        <p>KVKK m. 11 uyarınca şu hakları kullanabilirsiniz.</p>
        <ul>
          <li>Verilerinizin işlenip işlenmediğini öğrenme ve işlenmişse bilgi isteme.</li>
          <li>İşleme amacını ve verilerin bu amaca uygun kullanılıp kullanılmadığını öğrenme.</li>
          <li>Verilerin aktarıldığı yurt içindeki ve yurt dışındaki üçüncü kişileri bilme.</li>
          <li>Eksik veya yanlış işlenen verilerin düzeltilmesini, KVKK m. 7’deki şartlar oluştuğunda silinmesini veya yok edilmesini isteme ve bu işlemlerin verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme.</li>
          <li>Verilerinizin yalnızca otomatik sistemlerle analiz edilmesi sonucu aleyhinize bir sonuca itiraz etme.</li>
          <li>Verilerin kanuna aykırı işlenmesi nedeniyle uğradığınız zararın giderilmesini isteme.</li>
        </ul>
        <p>
          Başvurunuzu Konuk Reklam Pazarlama ve Ticaret Limited Şirketi’ne, Merkez Mahallesi, Silahşör Caddesi, Bomontiada Eski Bira Fabrikaları No:42/1, Şişli/İstanbul adresine yazılı olarak veya mevzuatın öngördüğü diğer başvuru yöntemleriyle iletebilirsiniz.
          Daha önce bize bildirdiğiniz ve sistemimizde kayıtlı olan e-posta adresinizden <a href="mailto:team@sellfmedia.com">team@sellfmedia.com</a> adresine de başvurabilirsiniz.
          Başvurular, talebin niteliğine göre en geç 30 gün içinde sonuçlandırılır.
        </p>
      </section>
    </>
  );
}
