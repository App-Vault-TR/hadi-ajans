"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./panel-login.module.css";

function normalizePhone(input) {
  const phone = input.replace(/[\s().-]/g, "");
  if (phone.startsWith("+") && !phone.startsWith("+90")) {
    return /^\+[1-9]\d{6,14}$/.test(phone) ? phone : null;
  }

  const match = /^(?:\+?90|0)?([2-9]\d{9})$/.exec(phone);
  return match ? `+90${match[1]}` : null;
}

function createDemoCode(previousCode) {
  const number = crypto.getRandomValues(new Uint32Array(1))[0] % 1000000;
  const code = String(number).padStart(6, "0");
  return code === previousCode ? String((number + 1) % 1000000).padStart(6, "0") : code;
}

export default function PanelLogin() {
  const [phone, setPhone] = useState("");
  const [challenge, setChallenge] = useState(null);
  const [enteredCode, setEnteredCode] = useState("");
  const [error, setError] = useState("");
  const codeStep = challenge !== null;
  const wasOnCodeStep = useRef(false);
  const activeField = useRef(null);

  useEffect(() => {
    if (codeStep || wasOnCodeStep.current) activeField.current?.focus();
    wasOnCodeStep.current = codeStep;
  }, [codeStep]);

  function requestCode(event) {
    event.preventDefault();
    const normalizedPhone = normalizePhone(phone);
    if (!normalizedPhone) {
      setError("Ülke koduyla birlikte geçerli bir telefon numarası girin.");
      return;
    }

    // This challenge exists only for the browser demo.
    setChallenge({ phone: normalizedPhone, code: createDemoCode() });
    setEnteredCode("");
    setError("");
  }

  function verifyCode(event) {
    event.preventDefault();
    if (enteredCode !== challenge.code) {
      setError("Kod eşleşmedi. Ekrandaki deneme kodunu tekrar girin.");
      return;
    }

    window.location.assign("/musteripaneli?deneme=giris");
  }

  function resendCode() {
    setChallenge({ ...challenge, code: createDemoCode(challenge.code) });
    setEnteredCode("");
    setError("");
    activeField.current?.focus();
  }

  function changePhone() {
    setChallenge(null);
    setEnteredCode("");
    setError("");
  }

  return (
    <div className={styles.shell}>
      <div className={styles.card}>
        <h1>Panele Giriş</h1>
        {codeStep ? (
          <>
            <p className={styles.lead}>WhatsApp doğrulaması için <strong>{challenge.phone}</strong> numarasına ait altı haneli kodu girin.</p>
            <p role="status" className={styles.demoCode} id="panel-demo-code">
              <span>Ekrandaki deneme kodu</span>
              <strong>{challenge.code}</strong>
            </p>
            <form className={styles.form} onSubmit={verifyCode}>
              <label htmlFor="panel-login-code">Doğrulama kodu</label>
              <input
                id="panel-login-code"
                className={styles.codeInput}
                ref={activeField}
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                pattern="[0-9]{6}"
                required
                aria-describedby={error ? "panel-demo-code panel-login-error" : "panel-demo-code"}
                aria-invalid={Boolean(error)}
                value={enteredCode}
                onChange={(event) => {
                  setEnteredCode(event.target.value.replace(/\D/g, "").slice(0, 6));
                  setError("");
                }}
              />
              {error && <p id="panel-login-error" className={styles.error} role="alert">{error}</p>}
              <button type="submit" className="button button-orange">Doğrula ve panele gir</button>
              <div className={styles.actions}>
                <button type="button" onClick={changePhone}>Numarayı değiştir</button>
                <button type="button" onClick={resendCode}>Yeni kod al</button>
              </div>
            </form>
          </>
        ) : (
          <>
            <p className={styles.lead}>WhatsApp doğrulamasıyla giriş yapmak için telefon numaranızı girin.</p>
            <form className={styles.form} onSubmit={requestCode} autoComplete="off">
              <label htmlFor="panel-login-phone">Telefon numarası</label>
              <input
                id="panel-login-phone"
                ref={activeField}
                type="tel"
                placeholder="05XX XXX XX XX"
                maxLength={26}
                required
                aria-describedby={error ? "panel-demo-note panel-login-error" : "panel-demo-note"}
                aria-invalid={Boolean(error)}
                value={phone}
                onChange={(event) => {
                  setPhone(event.target.value);
                  setError("");
                }}
              />
              {error && <p id="panel-login-error" className={styles.error} role="alert">{error}</p>}
              <button type="submit" className="button button-orange">WhatsApp kodu al</button>
              <p id="panel-demo-note" className={styles.note}>Deneme girişi için örnek bir numara kullanın. Kod ekranda gösterilir.</p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
