"use client";

import { useEffect, useRef } from "react";
import { formatPrice } from "../../../lib/packages";
import { PaymentLogos } from "../../payment-logos";
import styles from "./signup.module.css";

export const emptyDetails = {
  businessName: "", firstName: "", lastName: "", phone: "", email: "", identityNumber: "",
  billing: "individual", companyTitle: "", taxOffice: "", taxNumber: "",
  address: "", city: "", preInfoAccepted: false, contractAccepted: false,
};

function Field({ id, label, hint, ...input }) {
  return (
    <label className={styles.field} htmlFor={id}>
      {label}
      <input id={id} required aria-describedby={hint ? `${id}-hint` : undefined} {...input} />
      {hint && <span id={`${id}-hint`} className={styles.hint}>{hint}</span>}
    </label>
  );
}

export function BillingStep({ plan, details, onChange, onBack, onContinue, busy, error }) {
  const text = (name) => ({
    id: `signup-${name}`,
    value: details[name],
    disabled: busy,
    onChange: (event) => onChange(name, event.currentTarget.value),
  });
  const consent = (name) => ({
    type: "checkbox",
    required: true,
    checked: details[name],
    disabled: busy,
    onChange: (event) => onChange(name, event.currentTarget.checked),
  });

  function submit(event) {
    event.preventDefault();
    onContinue();
  }

  return (
    <form className={styles.form} aria-busy={busy} onSubmit={submit}>
      <Field label="İşletme adı" autoComplete="organization" maxLength={120} minLength={2} {...text("businessName")} />
      <div className={styles.pair}>
        <Field label="Ad" autoComplete="given-name" maxLength={60} minLength={2} {...text("firstName")} />
        <Field label="Soyad" autoComplete="family-name" maxLength={60} minLength={2} {...text("lastName")} />
      </div>
      <div className={styles.pair}>
        <Field label="Cep telefonu numarası" type="tel" autoComplete="tel" placeholder="05XX XXX XX XX" maxLength={26} hint="Panele bu numaraya gelen WhatsApp koduyla girersiniz." {...text("phone")} />
        <Field label="E-posta adresi" type="email" autoComplete="email" placeholder="ornek@eposta.com" maxLength={254} {...text("email")} />
      </div>
      <Field label="T.C. kimlik numarası" inputMode="numeric" autoComplete="off" pattern="[0-9]{11}" maxLength={11} hint="T.C. kimlik numarası, ödeme kuruluşu tarafından istenmektedir." {...text("identityNumber")} />

      <fieldset className={styles.billing} disabled={busy}>
        <legend>Fatura türü</legend>
        {[["individual", "Bireysel"], ["company", "Şirket"]].map(([value, label]) => (
          <label key={value}>
            <input type="radio" name="signup-billing" value={value} checked={details.billing === value} onChange={() => onChange("billing", value)} />
            {label}
          </label>
        ))}
      </fieldset>
      {details.billing === "company" && (
        <>
          <Field label="Şirket unvanı" maxLength={200} minLength={2} {...text("companyTitle")} />
          <div className={styles.pair}>
            <Field label="Vergi dairesi" maxLength={80} minLength={2} {...text("taxOffice")} />
            <Field label="Vergi numarası" inputMode="numeric" autoComplete="off" pattern="[0-9]{10,11}" maxLength={11} {...text("taxNumber")} />
          </div>
        </>
      )}
      <Field label="Fatura adresi" autoComplete="street-address" maxLength={300} minLength={10} {...text("address")} />
      <Field label="Şehir" autoComplete="address-level1" maxLength={60} minLength={2} {...text("city")} />

      <label className={styles.consent}>
        <input {...consent("preInfoAccepted")} />
        <span><a href="/on-bilgilendirme-formu" target="_blank" rel="noopener">Ön bilgilendirme formunu</a> okudum ve onaylıyorum.</span>
      </label>
      <label className={styles.consent}>
        <input {...consent("contractAccepted")} />
        <span><a href="/mesafeli-satis-sozlesmesi" target="_blank" rel="noopener">Mesafeli satış sözleşmesini</a> okudum ve onaylıyorum.</span>
      </label>
      <p className={styles.note}>
        Kartınızdan her ay {formatPrice(plan.fee)} hizmet bedeli otomatik alınır. Reklam bütçesi ayrıdır. Panel erişiminiz ödemeden sonra en geç 1 iş günü içinde açılır. Aboneliğinizi müşteri panelinden istediğiniz zaman iptal edebilirsiniz.{" "}
        <a href="/gizlilik-politikasi#abonelik-basvurusu">Bilgilerinizin nasıl işlendiğini öğrenin.</a>
      </p>
      {error && <p className={styles.error} role="alert">{error}</p>}
      <div className={styles.actions}>
        <button type="button" className="button button-outline" disabled={busy} onClick={onBack}>Geri</button>
        <button type="submit" className="button button-orange" disabled={busy}>{busy ? "Ödeme sayfası açılıyor…" : `Ödemeye geç: ${formatPrice(plan.fee)} / ay`}</button>
      </div>
    </form>
  );
}

/** iyzico'nun ödeme formu. Kart bilgisi doğrudan iyzico'ya gider; bu sayfa ve Hadi Konsol görmez. */
export function PaymentStep({ content, onBack, backLabel = "Bilgilere dön" }) {
  const holder = useRef(null);

  useEffect(() => {
    const template = document.createElement("template");
    template.innerHTML = content;
    // innerHTML ile eklenen betikler çalışmaz; aynıları yeniden oluşturulur.
    const scripts = [...template.content.querySelectorAll("script")].map((source) => {
      const script = document.createElement("script");
      for (const { name, value } of source.attributes) script.setAttribute(name, value);
      script.textContent = source.textContent;
      source.remove();
      return script;
    });
    const node = holder.current;
    node.replaceChildren(template.content, ...scripts);
    return () => node.replaceChildren();
  }, [content]);

  return (
    <>
      <p className={styles.note}>Kart bilgileriniz doğrudan iyzico’ya iletilir. Hadi Ajans kart bilgilerinizi görmez ve saklamaz.</p>
      <div className={styles.logos}><PaymentLogos /></div>
      <div id="iyzipay-checkout-form" className="responsive" />
      <div ref={holder} />
      <div className={styles.actions}>
        <button type="button" className="button button-outline" onClick={onBack}>{backLabel}</button>
      </div>
    </>
  );
}
