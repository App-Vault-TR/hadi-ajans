import { pageMetadata } from "../../../lib/seo";

export const metadata = pageMetadata({
  title: "İade Politikası | Hadi Ajans",
  description: "Paddle üzerinden satın alınan Hadi Konsol abonelikleri için iade talebi ve abonelik iptali hakkında bilgi.",
  path: "/iade-politikasi",
});

export default function RefundPolicyPage() {
  return (
    <>
      <h1>İade Politikası</h1>
      <p className="legal-updated">Son güncelleme <time dateTime="2026-12-11">11 Aralık 2026</time></p>
      <p>
        Bu sayfa, Paddle üzerinden satın alınan Hadi Konsol yazılım abonelikleri için geçerlidir.
        Paddle, bu işlemlerde satıcı olarak ödemeleri ve iade taleplerini yönetir.
      </p>

      <section>
        <h2>İade koşulları</h2>
        <p>
          İadeye uygunluk ve başvuru süresi, satın alma koşullarınıza ve geçerli mevzuata göre belirlenir.
          Yasal cayma ve iade haklarınız saklıdır. Güncel ayrıntılar için <a href="https://www.paddle.com/legal/refund-policy">Paddle İade Politikası</a> sayfasını inceleyin.
        </p>
      </section>

      <section>
        <h2>İade talebi</h2>
        <p>
          Satın alırken kullandığınız e-posta adresi veya ödeme belgenizdeki işlem bilgileriyle satın alımınızı bulun ve iade talebinizi Paddle’a iletin.{" "}
          <a href="https://paddle.net/">Paddle Alıcı Desteği</a>
        </p>
      </section>

      <section>
        <h2>Abonelik iptali</h2>
        <p>
          Aboneliğinizi, Paddle’ın abonelik onay e-postasındaki müşteri portalı bağlantısından veya Paddle Alıcı Desteği üzerinden iptal edebilirsiniz.
          İptal, mevcut faturalama döneminin sonunda yürürlüğe girer ve bir sonraki yenilemeyi durdurur. İade talebinizi Paddle Alıcı Desteği üzerinden iletebilirsiniz.
        </p>
      </section>
    </>
  );
}
