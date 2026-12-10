import { formatPrice, packages } from "../../../lib/packages";

export const metadata = { title: "Panele Giriş | Hadi Ajans" };

export default async function CustomerPanelPage({ searchParams }) {
  const { deneme } = await searchParams;
  const plan = packages.find(({ id }) => id === deneme);

  if (plan) {
    return (
      <div className="hero-copy">
        <h1>Müşteri Paneli</h1>
        <p>Deneme akışı tamamlandı. Aşağıda seçtiğiniz paketin panelde nasıl görüneceğini görebilirsiniz.</p>
        <section className="price-card service-price" aria-labelledby="demo-panel-plan">
          <h2 id="demo-panel-plan" className="visually-hidden">Abonelik önizlemesi</h2>
          <h3>{plan.name}</h3>
          <div className="price-total">
            <span className="price-amount">{formatPrice(plan.fee)}</span>
            <span className="price-period">/ ay · Yönetim ücreti</span>
          </div>
          <div className="price-actions">
            <a className="button button-outline" href="/kayıtol">Denemeyi yeniden başlat</a>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="hero-copy">
      <h1>Panele Giriş</h1>
      <p>Müşteri paneli hazırlanıyor.</p>
      <a className="button button-outline" href="/">Ana sayfaya dön</a>
    </div>
  );
}
