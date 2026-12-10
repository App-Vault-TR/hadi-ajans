"use client";

import { useEffect, useRef, useState } from "react";
import { formatPrice, mediaBudget, packages } from "../../../lib/packages";
import styles from "./signup.module.css";

const steps = [
  { label: "Paket", heading: "Paketinizi seçin" },
  { label: "Hesap bilgileri", heading: "Hesap bilgilerinizi girin" },
  { label: "Kart kaydı", heading: "Kredi kartınızı kaydedin" },
];

function PackageStep({ selectedPlan, onSelect, onContinue }) {
  return (
    <fieldset className={styles.packageFieldset}>
      <legend className="visually-hidden">Aylık reklam yönetimi paketleri</legend>
      <div className={styles.packages}>
        {packages.map((plan) => (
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
            <span className={styles.packageFee}>
              <strong>{formatPrice(plan.fee)}</strong><span>/ ay</span>
            </span>
          </label>
        ))}
      </div>
      <p className={styles.note}>Fiyatlar aylık yönetim ücretidir. Kanal başına önerilen reklam bütçesi ayrıca {mediaBudget} / ay.</p>
      <div className={styles.actions}>
        <button type="button" className="button button-orange" disabled={!selectedPlan} onClick={onContinue}>Hesap bilgilerine geç</button>
      </div>
    </fieldset>
  );
}

function AccountStep({ contact, onContactChange, onBack, onContinue }) {
  const [showPassword, setShowPassword] = useState(false);

  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const phoneField = form.elements.namedItem("signup-phone");
    const phone = phoneField.value.trim();
    const digits = phone.replace(/\D/g, "");

    if (!/^\+?[0-9 ().-]+$/.test(phone) || digits.length < 10 || digits.length > 15) {
      phoneField.setCustomValidity("Alan koduyla birlikte geçerli bir telefon numarası girin.");
      phoneField.reportValidity();
      return;
    }

    form.elements.namedItem("signup-password").value = "";
    onContinue();
  }

  return (
    <form className={styles.form} autoComplete="off" onSubmit={submit}>
      <label className={styles.field} htmlFor="signup-phone">
        Telefon numarası
        <input
          id="signup-phone"
          type="tel"
          placeholder="05XX XXX XX XX"
          value={contact.phone}
          maxLength={26}
          required
          onChange={(event) => {
            event.currentTarget.setCustomValidity("");
            onContactChange("phone", event.currentTarget.value);
          }}
        />
      </label>
      <label className={styles.field} htmlFor="signup-email">
        E-posta adresi
        <input id="signup-email" type="email" placeholder="ornek@eposta.com" value={contact.email} maxLength={254} required onChange={(event) => onContactChange("email", event.currentTarget.value)} />
      </label>
      <div className={styles.field}>
        <label htmlFor="signup-password">Şifre</label>
        <div className={styles.password}>
          <input id="signup-password" type={showPassword ? "text" : "password"} autoComplete="new-password" aria-describedby="signup-password-hint" minLength={8} maxLength={128} required />
          <button type="button" onClick={() => setShowPassword(!showPassword)} aria-controls="signup-password" aria-label={showPassword ? "Şifreyi gizle" : "Şifreyi göster"}>
            {showPassword ? "Gizle" : "Göster"}
          </button>
        </div>
        <small id="signup-password-hint">En az 8 karakter kullanın.</small>
      </div>
      <div className={styles.actions}>
        <button type="button" className="button button-outline" onClick={onBack}>Geri</button>
        <button type="submit" className="button button-orange">Kart kaydına geç</button>
      </div>
    </form>
  );
}

function CardStep({ plan, onBack }) {
  return (
    <>
      <p className={styles.note}>Kart kaydı adımını aşağıdaki örnek kartla tamamlayabilirsiniz.</p>
      <div className={styles.demoCard}>
        <span className={styles.cardChip} aria-hidden="true" />
        <strong>Örnek kredi kartı</strong>
        <span>•••• 4242</span>
      </div>
      <div className={styles.actions}>
        <button type="button" className="button button-outline" onClick={onBack}>Geri</button>
        <a className="button button-orange" href={`/musteripaneli?deneme=${plan.id}`}>Deneme paneline geç</a>
      </div>
    </>
  );
}

export default function SignupFlow() {
  const [step, setStep] = useState(0);
  const [planId, setPlanId] = useState("");
  const [contact, setContact] = useState({ phone: "", email: "" });
  const titleRef = useRef(null);
  const previousStep = useRef(0);
  const plan = packages.find(({ id }) => id === planId);

  useEffect(() => {
    if (previousStep.current !== step) {
      previousStep.current = step;
      titleRef.current?.focus();
    }
  }, [step]);

  return (
    <div className={styles.flow}>
      <div className={styles.intro}>
        <h1>Hizmet Al</h1>
        <p className={styles.demoNotice}><strong>Deneme akışı</strong> Kayıt ve kart adımlarını örnek bilgilerle deneyin.</p>
      </div>
      <ol className={styles.steps} aria-label="Abonelik adımları">
        {steps.map(({ label }, index) => (
          <li key={label} aria-current={index === step ? "step" : undefined} data-complete={index < step}>
            <span aria-hidden="true">{index + 1}</span>{label}
          </li>
        ))}
      </ol>
      <div className={step === 0 ? undefined : styles.columns}>
        <section className={styles.surface} aria-labelledby="signup-step-title">
          <h2 id="signup-step-title" ref={titleRef} tabIndex={-1} className={styles.stepTitle}>{steps[step].heading}</h2>
          {step === 0 && <PackageStep selectedPlan={planId} onSelect={setPlanId} onContinue={() => setStep(1)} />}
          {step === 1 && (
            <AccountStep
              contact={contact}
              onContactChange={(field, value) => setContact((current) => ({ ...current, [field]: value }))}
              onBack={() => setStep(0)}
              onContinue={() => setStep(2)}
            />
          )}
          {step === 2 && <CardStep plan={plan} onBack={() => setStep(1)} />}
        </section>
        {step > 0 && (
          <aside className={styles.summary} aria-labelledby="signup-summary-title">
            <h2 id="signup-summary-title">Paket özeti</h2>
            <p><strong>{plan.name}</strong></p>
            <dl>
              <div><dt>Aylık yönetim ücreti</dt><dd>{formatPrice(plan.fee)}</dd></div>
              <div><dt>Önerilen reklam bütçesi</dt><dd>{mediaBudget} / ay</dd></div>
            </dl>
            <button type="button" className={styles.edit} onClick={() => setStep(0)}>Paketi değiştir</button>
          </aside>
        )}
      </div>
    </div>
  );
}
