import { formatPrice, reportingPlans } from "../../lib/packages";
import { pageMetadata } from "../../lib/seo";
import { SiteFooter, SiteHeader } from "../site-sections";

export const metadata = pageMetadata({
  title: "Hadi Konsol | Reklam Raporlama Yazılımı",
  description: "Hadi Konsol ile Google Ads veya Meta kampanyalarınızın harcama, tıklama ve talep verilerini panelde takip edin. Aylık abonelik planlarını inceleyin.",
  path: "/hadi-konsol",
});

export default function HadiKonsolPage() {
  return (
    <>
      <SiteHeader servicePage />
      <main id="icerik">
        <section className="hero">
          <div className="shell section hero-copy">
            <h1>Hadi Konsol</h1>
            <p>Google Ads ve Meta performansınızı takip etmek için reklam raporlama yazılımı. Harcamayı, tıklamaları ve ölçülen talepleri dönemlere göre inceleyin.</p>
            <a className="button button-orange" href="#konsol-planlari">Abonelik planlarını görün</a>
          </div>
        </section>

        <section className="shell section" id="konsol-planlari">
          <div className="section-heading">
            <h2>Aylık abonelik planları</h2>
            <p>Planınız seçtiğiniz platformun raporlama paneline erişim sağlar. Fiyatlara vergiler dahildir. Ajans hizmetleri ve reklam harcaması ayrı planlanır.</p>
          </div>
          <div className="price-grid">
            {reportingPlans.map((plan) => (
              <article className="price-card" key={plan.id}>
                <h3>{plan.name}</h3>
                <p>{plan.description}</p>
                <div className="price-total">
                  <span className="price-amount">{formatPrice(plan.fee)}</span>
                  <span className="price-period">/ ay</span>
                </div>
              </article>
            ))}
          </div>
          <p><a className="text-link" href="/kayıtol">Abonelik başvurusu</a></p>
        </section>

        <section className="shell section" id="iade-kosullari">
          <div className="section-heading">
            <h2>İade Politikası</h2>
            <p>Paddle üzerinden satın alınan Hadi Konsol aboneliklerinin iade koşullarını ve talep adımlarını Paddle’ın iade politikasında inceleyebilirsiniz.</p>
          </div>
          <a className="text-link" href="https://www.paddle.com/legal/refund-policy">Paddle İade Politikası</a>
        </section>
      </main>
      <SiteFooter servicePage callbackHref="/#aranma" />
    </>
  );
}
