"use client";

import { useEffect, useRef, useState } from "react";
import { formatPrice, reportingPlans } from "../../../lib/packages";
import { BillingStep, emptyDetails, PaymentStep } from "./payment-steps";
import styles from "./signup.module.css";

const steps = [
  { label: "Paket", heading: "Paketinizi seçin" },
  { label: "İletişim", heading: "İletişim bilgilerinizi girin" },
  { label: "Başvuru alındı", heading: "Başvurunuz alındı" },
];
const paymentSteps = [
  { label: "Paket", heading: "Paketinizi seçin" },
  { label: "Bilgiler", heading: "Fatura ve hesap bilgileri" },
  { label: "Ödeme", heading: "Kartla ödeme" },
];
// Gizli deneme bağlantısı (/kayitol?deneme=…): sunucudaki 300 TL'lik deneme planı. Anahtarı sunucu denetler; yanlışsa ödeme başlamaz.
const trialFee = 300;
const serviceKinds = { google: "google_ads", meta: "meta_ads", both: "google_meta" };

function PackageStep({ plans, selectedPlan, ready, onSelect, onContinue }) {
  return (
    <fieldset className={styles.packageFieldset}>
      <legend className="visually-hidden">Aylık Hadi Ajans abonelikleri</legend>
      <div className={plans.length > 2 ? `${styles.packages} ${styles.three}` : styles.packages}>
        {plans.map((plan) => (
          <label key={plan.id} className={styles.package}>
            <span className={styles.packageHeader}>
              <span id={`signup-package-${plan.id}`} className={styles.packageName}>{plan.name}</span>
              <input
                type="radio"
                name="signup-package"
                value={plan.id}
                aria-labelledby={`signup-package-${plan.id}`}
                checked={selectedPlan === plan.id}
                onChange={() => onSelect(plan.id)}
              />
            </span>
            <span className={styles.packageDescription}>{plan.description}</span>
            {plan.saving > 0 && <span className={styles.packageDescription}>Ayrı ayrı almaya göre ayda {formatPrice(plan.saving)} daha az</span>}
            <span className={styles.packageFee}>
              <strong>{formatPrice(plan.fee)}</strong><span>/ ay</span>
            </span>
          </label>
        ))}
      </div>
      <p className={styles.note}>Fiyatlara vergiler dahildir. Seçilen platformda reklam kurulumu, yönetimi ve Hadi Konsol erişimi dahildir. Reklam bütçesi ayrıca yüklenir. <a href="/iade-politikasi#arama-garantisi" target="_blank" rel="noopener">İlk 30 gün hizmet bedeli iade garantisi</a> koşullarını inceleyin.</p>
      <div className={styles.actions}>
        <button type="button" className="button button-orange" disabled={!selectedPlan || !ready} onClick={onContinue}>Devam et</button>
      </div>
    </fieldset>
  );
}

function AccountStep({ contact, onContactChange, onBack, onContinue, busy, error }) {
  function submit(event) {
    event.preventDefault();
    onContinue();
  }

  return (
    <form className={styles.form} aria-busy={busy} onSubmit={submit}>
      <label className={styles.field} htmlFor="signup-phone">
        Cep telefonu numarası
        <input
          id="signup-phone"
          type="tel"
          autoComplete="tel"
          placeholder="05XX XXX XX XX"
          value={contact.phone}
          maxLength={26}
          disabled={busy}
          required
          onChange={(event) => onContactChange("phone", event.currentTarget.value)}
        />
      </label>
      <label className={styles.field} htmlFor="signup-email">
        E-posta adresi
        <input id="signup-email" type="email" autoComplete="email" placeholder="ornek@eposta.com" value={contact.email} maxLength={254} disabled={busy} required onChange={(event) => onContactChange("email", event.currentTarget.value)} />
      </label>
      <p className={styles.note}>Panel girişi telefonunuza gelen WhatsApp koduyla yapılır. <a href="/gizlilik-politikasi#abonelik-basvurusu">Başvuru bilgilerinizin nasıl işlendiğini öğrenin.</a></p>
      {error && <p className={styles.error} role="alert">{error}</p>}
      <div className={styles.actions}>
        <button type="button" className="button button-outline" disabled={busy} onClick={onBack}>Geri</button>
        <button type="submit" className="button button-orange" disabled={busy}>{busy ? "Gönderiliyor…" : "Başvuruyu gönder"}</button>
      </div>
    </form>
  );
}

function ReceivedStep() {
  return (
    <>
      <p className={styles.note}>Ekibimiz en kısa sürede cep telefonunuzdan size ulaşıp aboneliğinizi başlatacak. Şu anda sizden ödeme alınmadı.</p>
      <div className={styles.actions}>
        <a className="button button-orange" href="/">Ana sayfaya dön</a>
      </div>
    </>
  );
}

export default function SignupFlow() {
  // null: soruluyor. Yanıt gelmezse ödeme kapalı sayılır ve form yalnızca başvuru alır.
  const [payment, setPayment] = useState(null);
  const [details, setDetails] = useState(emptyDetails);
  const [checkoutForm, setCheckoutForm] = useState("");
  const [step, setStep] = useState(0);
  const [planId, setPlanId] = useState("");
  const [contact, setContact] = useState({ phone: "", email: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const titleRef = useRef(null);
  const previousStep = useRef(0);
  const [trialKey, setTrialKey] = useState(null);
  // Sunucunun satmadığı paket gösterilmez.
  const onSale = reportingPlans.filter(({ id }) => id !== "both" || payment?.plans?.includes(serviceKinds.both));
  const plans = trialKey === null ? onSale : reportingPlans.filter(({ id }) => id === "meta").map((item) => ({ ...item, fee: trialFee }));
  const plan = plans.find(({ id }) => id === planId);

  async function saveSignup() {
    if (busy) return;
    setBusy(true);
    setError("");
    const fallback = "Başvurunuz şu anda kaydedilemedi. Lütfen tekrar deneyin.";

    try {
      const response = await fetch("/musteripaneli/api/m/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: contact.phone, email: contact.email, plan: serviceKinds[planId] }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError([400, 429].includes(response.status) && typeof result.message === "string" ? result.message : fallback);
        return;
      }
      if (result.status !== "pending_payment") {
        setError(fallback);
        return;
      }
      setStep(2);
    } catch {
      setError(fallback);
    } finally {
      setBusy(false);
    }
  }

  async function startPayment() {
    if (busy) return;
    setBusy(true);
    setError("");
    const fallback = "Ödeme sayfası şu anda açılamadı. Lütfen tekrar deneyin.";
    const { companyTitle, taxOffice, taxNumber, ...common } = details;

    try {
      const response = await fetch("/musteripaneli/api/m/subscriptions/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...common,
          ...(details.billing === "company" && { companyTitle, taxOffice, taxNumber }),
          plan: serviceKinds[planId],
          shownAmountKurus: plan.fee * 100,
          termsVersion: payment.termsVersion,
          ...(trialKey !== null && { trialKey }),
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.checkoutFormContent) {
        setError(response.status < 500 && typeof result.message === "string" ? result.message : fallback);
        return;
      }
      setCheckoutForm(result.checkoutFormContent);
      setStep(2);
    } catch {
      setError(fallback);
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    let current = true;
    setTrialKey(new URLSearchParams(window.location.search).get("deneme"));
    fetch("/musteripaneli/api/m/subscriptions/config")
      .then((response) => (response.ok ? response.json() : { enabled: false }))
      .catch(() => ({ enabled: false }))
      .then((config) => { if (current) setPayment(config); });
    return () => { current = false; };
  }, []);

  useEffect(() => {
    if (previousStep.current !== step) {
      previousStep.current = step;
      titleRef.current?.focus();
    }
  }, [step]);

  const payable = payment?.enabled === true;
  const flowSteps = payable ? paymentSteps : steps;

  return (
    <div className={styles.flow}>
      <div className={styles.intro}>
        <h1>Hadi Ajans Aboneliği</h1>
        {payment && !payable && <p className={styles.demoNotice}><strong>Abonelik başvurusu</strong> Bilgilerinizi bırakın, ekibimiz size ulaşsın. Bu adımda ödeme alınmaz.</p>}
        {payable && trialKey !== null && <p className={styles.demoNotice}><strong>Deneme bağlantısı</strong> Kartınızdan gerçekten {formatPrice(trialFee)} çekilir. Deneme bitince aboneliği iptal edin.</p>}
        {payable && payment.sandbox && <p className={styles.demoNotice}><strong>Test ortamı</strong> Gerçek ödeme alınmaz. Yalnızca iyzico test kartlarını kullanın.</p>}
      </div>
      <ol className={styles.steps} aria-label="Abonelik adımları">
        {flowSteps.map(({ label }, index) => (
          <li key={label} aria-current={index === step ? "step" : undefined} data-complete={index < step}>
            <span aria-hidden="true">{index + 1}</span>{label}
          </li>
        ))}
      </ol>
      <div className={step === 0 ? undefined : styles.columns}>
        <section className={styles.surface} aria-labelledby="signup-step-title">
          <h2 id="signup-step-title" ref={titleRef} tabIndex={-1} className={styles.stepTitle}>{flowSteps[step].heading}</h2>
          {step === 0 && <PackageStep plans={plans} selectedPlan={planId} ready={payment !== null} onSelect={setPlanId} onContinue={() => setStep(1)} />}
          {payable && step === 1 && (
            <BillingStep
              plan={plan}
              details={details}
              onChange={(field, value) => {
                setDetails((current) => ({ ...current, [field]: value }));
                setError("");
              }}
              onBack={() => { setError(""); setStep(0); }}
              onContinue={startPayment}
              busy={busy}
              error={error}
            />
          )}
          {payable && step === 2 && <PaymentStep content={checkoutForm} onBack={() => setStep(1)} />}
          {!payable && step === 1 && (
            <AccountStep
              contact={contact}
              onContactChange={(field, value) => {
                setContact((current) => ({ ...current, [field]: value }));
                setError("");
              }}
              onBack={() => { setError(""); setStep(0); }}
              onContinue={saveSignup}
              busy={busy}
              error={error}
            />
          )}
          {!payable && step === 2 && <ReceivedStep />}
        </section>
        {step > 0 && (
          <aside className={styles.summary} aria-labelledby="signup-summary-title">
            <h2 id="signup-summary-title">Paket özeti</h2>
            <p><strong>{plan.name}</strong></p>
            <dl>
              <div><dt>Aylık hizmet bedeli · Vergiler dahil</dt><dd>{formatPrice(plan.fee)}</dd></div>
            </dl>
            {(payable || step === 1) && <button type="button" className={styles.edit} disabled={busy} onClick={() => { setError(""); setStep(0); }}>Paketi değiştir</button>}
          </aside>
        )}
      </div>
    </div>
  );
}
