import { formatPrice, reportingPlans } from "../../lib/packages";
import { pageMetadata } from "../../lib/seo";
import { SiteFooter, SiteHeader } from "../site-sections";

export const metadata = pageMetadata({
  title: "Hadi Konsol | Reklam Raporlama Yazılımı",
  description: "Hadi Konsol ile Google Ads ve Meta kampanyalarınızın harcama, tıklama ve talep verilerini panelde takip edin. Aylık abonelik planlarını inceleyin.",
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
            <p>Planınız seçtiğiniz platformdaki reklam kurulumu, günlük yönetim ve raporlama paneline erişimi kapsar. Fiyatlara vergiler dahildir. Reklam bütçesi ve diğer hizmetler ayrı planlanır.</p>
          </div>
          <div className="price-grid price-grid-three">
            {reportingPlans.map((plan) => (
              <article className="price-card" key={plan.id}>
                <h3>{plan.name}</h3>
                <p>{plan.description}</p>
                {plan.saving > 0 && <p>Ayrı ayrı almaya göre ayda {formatPrice(plan.saving)} daha az.</p>}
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
            <h2>İptal ve iade</h2>
            <p>Aboneliğinizi istediğiniz zaman iptal edebilir, ilk 14 gün içinde cayarak ödemenizin tamamını geri alabilirsiniz. Reklam yayına başladıktan sonraki ilk 30 günde reklamdan gelen hiçbir gerçek müşteri araması olmazsa ilk 30 günün hizmet bedeli iade edilir; reklam bütçesi hariçtir.</p>
          </div>
          <a className="text-link" href="/iade-politikasi">İptal ve iade koşullarını görün</a>
        </section>
      </main>
      <SiteFooter servicePage callbackHref="/#aranma" />
    </>
  );
}
