"use client";

import { useEffect, useState } from "react";
import { interestOptions } from "../lib/packages";

const selectionEvent = "hadi:interest";

export function PackageLink({ interest, className, children }) {
  return (
    <a
      href="#aranma"
      className={className}
      onClick={() => {
        window.dispatchEvent(new CustomEvent(selectionEvent, { detail: interest }));
      }}
    >
      {children}
    </a>
  );
}

export function CallbackForm({ demo, initialInterest = "" }) {
  const [interest, setInterest] = useState(initialInterest);
  const [status, setStatus] = useState({ state: "idle", message: "" });
  const busy = status.state === "pending";

  useEffect(() => {
    function selectInterest(event) {
      setInterest(event.detail);
    }

    window.addEventListener(selectionEvent, selectInterest);
    return () => window.removeEventListener(selectionEvent, selectInterest);
  }, []);

  async function submit(event) {
    event.preventDefault();
    if (busy) return;

    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    setStatus({ state: "pending", message: "" });

    try {
      const response = await fetch("/api/aranma", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      const result = await response.json();

      if (!response.ok) {
        setStatus({ state: "error", message: result.message });
        return;
      }

      if (result.demo === false) {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: "generate_lead",
          lead_service: fields.interest || "undecided",
          landing_path: window.location.pathname,
        });
      }

      form.reset();
      setInterest(initialInterest);
      setStatus({
        state: "success",
        message: result.demo
          ? "Test tamamlandı. Bilgiler kaydedilmedi."
          : "Talebiniz ulaştı. Sizi bu numaradan arayacağız.",
      });
    } catch {
      setStatus({ state: "error", message: "Talep gönderilemedi. Tekrar deneyin." });
    }
  }

  return (
    <form onSubmit={submit} className="callback-form">
      <label>
        Adınız
        <input name="name" autoComplete="name" maxLength={100} placeholder="Adınız ve soyadınız" required />
      </label>
      <label>
        İşletmenizin adı
        <input name="business" autoComplete="organization" maxLength={100} placeholder="İşletmenizin adı" required />
      </label>
      <label>
        Telefonunuz
        <input
          name="phone"
          type="tel"
          autoComplete="tel"
          maxLength={26}
          placeholder="05XX XXX XX XX"
          required
        />
      </label>
      <label>
        Hangi hizmeti düşünüyorsunuz?
        <select name="interest" value={interest} onChange={(event) => setInterest(event.target.value)}>
          <option value="">Henüz karar vermedim</option>
          {interestOptions.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
        </select>
      </label>
      <div hidden>
        <label>Bu alanı boş bırakın<input name="companyWebsite" tabIndex={-1} autoComplete="off" /></label>
      </div>
      {demo ? (
        <p className="form-note">Önizleme formu. Denemek için örnek bilgiler kullanın.</p>
      ) : (
        <p className="form-note">
          Bilgilerinizi bu aranma talebiyle ilgili size ulaşmak için kullanırız. <a href="/gizlilik-politikasi#aranma-talebi">Kişisel verileriniz hakkında bilgi alın.</a>
        </p>
      )}
      <button className="button button-orange" disabled={busy}>
        {busy ? "Gönderiliyor…" : demo ? "Test talebi gönder" : "Beni arayın"}
        <span aria-hidden="true">↗</span>
      </button>
      <p className="form-status" data-state={status.state} role="status">{status.message}</p>
    </form>
  );
}
