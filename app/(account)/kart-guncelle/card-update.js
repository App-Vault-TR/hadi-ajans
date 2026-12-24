"use client";

import { useEffect, useRef, useState } from "react";
import { PaymentStep } from "../kayitol/payment-steps";
import styles from "../kayitol/signup.module.css";

const panel = "/musteripaneli/abonelik";
const uuid = /^[0-9a-f-]{36}$/i;
const fallback = "Kart sayfası şu anda açılamadı. Lütfen tekrar deneyin.";

// Müşteri panelinden açılır. İyzico'nun formu panelde çalışmadığı için burada gösterilir; oturumu panelin sunucusu denetler.
export default function CardUpdate() {
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const asked = useRef(false);

  useEffect(() => {
    if (asked.current) return;
    asked.current = true;
    const query = new URLSearchParams(window.location.search);
    const business = query.get("isletme") ?? "";
    const subscription = query.get("abonelik") ?? "";
    if (!uuid.test(business) || !uuid.test(subscription)) {
      setError("Bu sayfa müşteri panelindeki Abonelik bölümünden açılır.");
      return;
    }
    fetch(`/musteripaneli/api/m/businesses/${business}/subscriptions/${subscription}/card`, { method: "POST" })
      .then(async (response) => {
        const result = await response.json();
        if (response.ok && result.checkoutFormContent) setContent(result.checkoutFormContent);
        else if (response.status === 401) setError("Oturumunuz kapanmış. Panele yeniden girip Abonelik bölümünden devam edin.");
        else setError(response.status < 500 && typeof result.message === "string" ? result.message : fallback);
      })
      .catch(() => setError(fallback));
  }, []);

  const back = () => window.location.assign(panel);

  return (
    <div className={styles.flow}>
      <section className={styles.surface} aria-labelledby="card-title">
        <h1 id="card-title" className={styles.resultTitle}>Kartınızı değiştirin</h1>
        <p>Kartı doğrulamak için 1 TL çekilir ve hemen iade edilir. Alınamamış bir ödemeniz varsa, aylık abonelik tutarı yeni kartınızdan hemen çekilir.</p>
        {content && <PaymentStep content={content} onBack={back} backLabel="Panele dön" />}
        {!content && !error && <p className={styles.note} role="status">Kart sayfası açılıyor…</p>}
        {error && (
          <>
            <p className={styles.error} role="alert">{error}</p>
            <div className={styles.actions}><a className="button button-orange" href={panel}>Panele dön</a></div>
          </>
        )}
      </section>
    </div>
  );
}
