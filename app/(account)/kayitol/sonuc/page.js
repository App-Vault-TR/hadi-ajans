import styles from "../signup.module.css";

export const metadata = { title: "Ödeme Sonucu | Hadi Ajans" };

const results = {
  basarili: {
    heading: "Ödemeniz alındı",
    text: "Aboneliğiniz başladı. Ekibimiz reklam hesabınızı panele bağlayınca cep telefonu numaranızla giriş yapabilirsiniz.",
    action: { href: "/", label: "Ana sayfaya dön" },
  },
  basarisiz: {
    heading: "Ödeme tamamlanmadı",
    text: "Aboneliğiniz başlamadı. Kart bilgilerinizi kontrol edip yeniden deneyebilir veya başka bir kart kullanabilirsiniz.",
    action: { href: "/kayıtol", label: "Yeniden dene" },
  },
  bekliyor: {
    heading: "Ödemenizi kontrol ediyoruz",
    text: "Sonuç henüz kesinleşmedi. Lütfen yeniden ödeme yapmayın. Ödemeniz alındıysa aboneliğiniz kendiliğinden başlar.",
    action: { href: "/", label: "Ana sayfaya dön" },
  },
};

export default async function PaymentResultPage({ searchParams }) {
  const { durum } = await searchParams;
  const result = Object.hasOwn(results, durum) ? results[durum] : results.bekliyor;

  return (
    <div className={styles.flow}>
      <section className={styles.surface} aria-labelledby="payment-result-title">
        <h1 id="payment-result-title" className={styles.resultTitle}>{result.heading}</h1>
        <p>{result.text}</p>
        <div className={styles.actions}>
          <a className="button button-orange" href={result.action.href}>{result.action.label}</a>
        </div>
      </section>
    </div>
  );
}
