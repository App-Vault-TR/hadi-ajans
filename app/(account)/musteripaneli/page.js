import { formatPrice, reportingPlans } from "../../../lib/packages";
import PanelLogin from "./panel-login";
import styles from "./panel-login.module.css";

export const metadata = { title: "Panele Giriş | Hadi Ajans" };

export default async function CustomerPanelPage({ searchParams }) {
  const { deneme } = await searchParams;
  const plan = reportingPlans.find(({ id }) => id === deneme);

  if (deneme === "giris") {
    return (
      <div className={styles.shell}>
        <div className={styles.card}>
          <h1>Müşteri Paneli</h1>
          <p className={styles.lead}>Giriş denemesi tamamlandı. Canlı panelde aboneliğinizi ve reklamlarınızı burada takip edebileceksiniz.</p>
          <a className="button button-outline" href="/musteripaneli">Giriş ekranına dön</a>
        </div>
      </div>
    );
  }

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
            <span className="price-period">/ ay · Vergiler dahil</span>
          </div>
          <div className="price-actions">
            <a className="button button-outline" href="/kayıtol">Denemeyi yeniden başlat</a>
          </div>
        </section>
      </div>
    );
  }

  return <PanelLogin />;
}
