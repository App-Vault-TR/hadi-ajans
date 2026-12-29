import styles from "../signup.module.css";

export const metadata = { title: "Ödeme Sonucu | Hadi Ajans" };

const results = {
  basarili: {
    heading: "Ödemeniz alındı",
    text: "Aboneliğiniz başladı. Ekibimiz panel erişiminizi en geç 1 iş günü içinde açacak. Cep telefonu numaranızla giriş yapıp reklam bütçenizi ayrıca yükleyebilirsiniz. Bütçeniz 7 gün sonra reklam hesabınıza ekibimiz tarafından tanımlanır.",
    note: "Sözleşmenizin örneğini indirip saklayın. Bu tarayıcıda 24 saat, sonrasında müşteri panelindeki Abonelik sayfasında bulabilirsiniz.",
    action: { href: "/musteripaneli/api/m/subscriptions/contract", label: "Sözleşmenizi indirin (PDF)" },
    home: true,
  },
  belge: {
    heading: "Belgeye buradan ulaşılamıyor",
    text: "İndirme bağlantısı yalnızca ödemenin yapıldığı tarayıcıda ve 24 saat çalışır. Sözleşmenizi müşteri panelindeki Abonelik sayfasından indirebilirsiniz.",
    action: { href: "/musteripaneli/abonelik", label: "Müşteri paneline git" },
    home: true,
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
        {result.note && <p className={styles.resultNote}>{result.note}</p>}
        <div className={styles.actions}>
          {result.home && <a className="button button-outline" href="/">Ana sayfaya dön</a>}
          <a className="button button-orange" href={result.action.href}>{result.action.label}</a>
        </div>
      </section>
    </div>
  );
}
