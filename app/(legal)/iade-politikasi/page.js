import { pageMetadata } from "../../../lib/seo";

export const metadata = pageMetadata({
  title: "İptal ve İade Politikası | Hadi Ajans",
  description: "Hadi Konsol aboneliğinin iptali, 14 günlük cayma hakkı ve ödemenin iadesi hakkında bilgi.",
  path: "/iade-politikasi",
});

export default function RefundPolicyPage() {
  return (
    <>
      <h1>İptal ve İade Politikası</h1>
      <p className="legal-updated">Son güncelleme <time dateTime="2026-12-17">17 Aralık 2026</time></p>
      <p>
        Bu sayfa, hadiajans.com üzerinden kartla satın alınan Hadi Konsol abonelikleri için geçerlidir.
        Satıcı, Hadi Ajans markasını işleten Konuk Reklam Pazarlama ve Ticaret Limited Şirketi’dir. Kart ödemeleri iyzico altyapısıyla alınır.
      </p>

      <section id="iptal">
        <h2>Abonelik iptali</h2>
        <p>
          Aboneliğinizi istediğiniz zaman, gerekçe göstermeden iptal edebilirsiniz.
          Müşteri panelinde <a href="/musteripaneli/abonelik">Abonelik</a> sayfasını açıp “Aboneliği iptal et” düğmesini kullanın.
          Panele giremiyorsanız iptal talebinizi <a href="mailto:team@sellfmedia.com">team@sellfmedia.com</a> adresine gönderin.
        </p>
        <p>
          İptalden sonra kartınızdan yeni ödeme alınmaz. Ödediğiniz dönemin sonuna kadar paneli kullanmaya devam edersiniz.
        </p>
        <p>
          Dönem sonunu beklemeden hemen ayrılmak isterseniz bunu aynı e-posta adresine yazın.
          Aboneliğinizi en geç 7 gün içinde sona erdirir, kalan günlere düşen tutarı 15 gün içinde kesinti yapmadan iade ederiz.
        </p>
      </section>

      <section id="cayma-hakki">
        <h2>14 gün içinde cayma ve tam iade</h2>
        <p>
          Aboneliğinizin başladığı günden itibaren 14 gün içinde, gerekçe göstermeden ve cezai şart ödemeden sözleşmeden cayabilirsiniz.
          Bu hakkı bireysel ve kurumsal bütün abonelerimize tanırız. Paneli kullanmaya başlamış olmanız bu hakkı ortadan kaldırmaz.
        </p>
        <p>
          Caymak için süre dolmadan <a href="mailto:team@sellfmedia.com">team@sellfmedia.com</a> adresine, abonelikte kullandığınız telefon numarasını veya e-posta adresini belirterek caymak istediğinizi yazın.
          Talebinizin bize ulaştığını e-postayla doğrularız. Cayma durumunda aboneliğiniz sona erer, panel erişiminiz kapanır ve ödediğiniz tutarın tamamı iade edilir.
        </p>
        <p>Panelden yapılan iptal yalnızca sonraki ödemeleri durdurur. Ödemenizin tamamını geri almak istiyorsanız cayma talebinizi ayrıca e-postayla iletin.</p>
      </section>

      <section id="diger-iadeler">
        <h2>Hatalı ödemeler ve diğer haklar</h2>
        <p>
          Hatalı veya mükerrer alınan ödemeler, süreye bakılmaksızın iade edilir. Hizmetin ayıplı olması dahil, mevzuattan doğan diğer haklarınız saklıdır.
        </p>
      </section>

      <section id="iade-yontemi">
        <h2>İadenin yapılması</h2>
        <p>
          Cayma iadesini, talebinizin bize ulaştığı tarihten itibaren en geç 14 gün içinde yaparız. Bütün iadeler ödemede kullandığınız karta, tek seferde ve sizden masraf alınmadan yapılır.
          Tutarın kartınıza yansıma süresi bankanıza göre değişebilir.
        </p>
      </section>

      <section id="kapsam">
        <h2>Reklam bütçesi ve ajans hizmetleri</h2>
        <p>
          Reklam bütçesi, reklam yönetimi, web sitesi ve diğer ajans hizmetleri Hadi Konsol aboneliğine dahil değildir.
          Bu hizmetlerin ödeme, iptal ve iade koşulları ilgili teklif veya hizmet sözleşmesinde yer alır.
        </p>
      </section>

      <section id="basvuru">
        <h2>İletişim ve başvuru yolları</h2>
        <p>
          Konuk Reklam Pazarlama ve Ticaret Limited Şirketi, Merkez Mahallesi, Silahşör Caddesi, Bomontiada Eski Bira Fabrikaları No:42/1, Şişli/İstanbul.
          E-posta <a href="mailto:team@sellfmedia.com">team@sellfmedia.com</a>.
        </p>
        <p>Tüketiciler, uyuşmazlık hâlinde mevzuattaki parasal sınırlara göre tüketici hakem heyetine veya tüketici mahkemesine başvurabilir.</p>
      </section>
    </>
  );
}
