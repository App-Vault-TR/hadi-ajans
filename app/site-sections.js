import Image from "next/image";
import { CallbackForm } from "./callback-form";
import { PaymentLogos } from "./payment-logos";
import { callbackMode, contactAction, contactPhone, contactPhoneLabel, hasCallback, whatsappUrl } from "../lib/callback-mode";
import { company, legalReady } from "../lib/company";

export function Icon({ name, size = 22 }) {
  const paths = {
    phone: "M19 15.5v3a1.5 1.5 0 0 1-1.7 1.5A16 16 0 0 1 4 6.7 1.5 1.5 0 0 1 5.5 5h3A1.5 1.5 0 0 1 10 6.3l.4 2a1.5 1.5 0 0 1-.4 1.4l-1.3 1.2a12 12 0 0 0 4.4 4.4l1.2-1.3a1.5 1.5 0 0 1 1.4-.4l2 .4a1.5 1.5 0 0 1 1.3 1.5Z",
    search: "M11 17a6 6 0 1 0 0-12 6 6 0 0 0 0 12Zm4.5-1.5L20 20",
    monitor: "M4 5h16v11H4zM8 20h8m-4-4v4",
    message: "M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.4-3a7.5 7.5 0 1 1 13.6-4.5Z",
    arrow: "M6 18 18 6M8 6h10v10",
  };

  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}

function SiteLogo() {
  return (
    <Image
      src="/hadi-ajans.svg"
      alt="Hadi Ajans"
      width={158}
      height={31}
      unoptimized
    />
  );
}

export function SiteHeader({ servicePage = false }) {
  const homeLink = (hash) => servicePage ? `/${hash}` : hash;

  return (
    <>
      <a className="skip-link" href="#icerik">İçeriğe geç</a>
      <header className="site-header">
        <div className="shell header-content">
          <a href="/" className="brand"><SiteLogo /></a>
          <nav aria-label="Ana menü">
            <a href={homeLink("#fiyatlar")}>Fiyatlar</a>
            <a href={homeLink("#nasil")}>Nasıl başlarım?</a>
            <a href={homeLink("#ornek-panel")}>Örnek panel</a>
          </nav>
          <div className="header-actions">
            <a className="button button-outline header-cta" href="/musteripaneli">Panele Giriş</a>
            <a className="button button-orange header-cta" href="/kayıtol">Hizmet Al</a>
          </div>
        </div>
      </header>

    </>
  );
}

export function SiteFooter({ servicePage = false, callbackHref = "#aranma" }) {
  return (
    <footer className="shell footer">
      <a href="/" className="brand"><SiteLogo /></a>
      <a href={servicePage ? "/#fiyatlar" : "#fiyatlar"}>Fiyatlar</a>
      <a href="/hadi-konsol">Hadi Konsol</a>
      {contactPhone ? (
        <a className="footer-phone" href={`tel:${contactPhone}`} aria-label={`Bizi arayın: ${contactPhoneLabel}`}>
          {contactPhoneLabel}
        </a>
      ) : contactAction && <a href={callbackHref}>{contactAction.label}</a>}
      {whatsappUrl && <a href={whatsappUrl}>WhatsApp’tan yazın</a>}
      <nav className="footer-legal" aria-label="Yasal bilgiler">
        <a href="/kullanim-kosullari">Kullanım Koşulları</a>
        <a href="/gizlilik-politikasi">Gizlilik Politikası</a>
        <a href="/iade-politikasi">İptal ve İade</a>
        {legalReady && <a href="/mesafeli-satis-sozlesmesi">Mesafeli Satış Sözleşmesi</a>}
      </nav>
      <div className="footer-bottom">
        <PaymentLogos />
        <a className="footer-credit" href="https://sellfmedia.com/">by sellfmedia.com</a>
      </div>
      {/* WhatsApp görünen adı için: markanın hangi şirkete ait olduğu her sayfada yazılı metin olarak görünmeli. */}
      <p className="footer-company">© 2026 Hadi Ajans. Hadi Ajans markası {company.title} tarafından işletilir.</p>
    </footer>
  );
}

export function ContactButtons() {
  return (
    <>
      {whatsappUrl && (
        <a href={whatsappUrl} className="button button-orange">
          WhatsApp’tan yazın <Icon name="message" size={19} />
        </a>
      )}
      {contactAction && (
        <a href={contactAction.href} className={whatsappUrl ? "button button-outline" : "button button-orange"}>
          {contactAction.label} <Icon name="phone" size={19} />
        </a>
      )}
    </>
  );
}

export function CallbackSection({ interest, description }) {
  if (!hasCallback) return null;

  return (
    <section className="shell contact" id="aranma">
      <div className="contact-grid">
        <div className="contact-copy">
          <span className="contact-icon"><Icon name="phone" size={24} /></span>
          <h2>Sizi arayalım.</h2>
          <p>{description}</p>
          {contactPhone && <p><a className="text-link" href={`tel:${contactPhone}`}>Bizi arayın · {contactPhoneLabel}</a></p>}
        </div>
        <CallbackForm demo={callbackMode === "demo"} initialInterest={interest} />
      </div>
    </section>
  );
}

export function Faq({ faqs }) {
  return (
    <section className="section shell faq">
      <h2>Aklınıza takılanlar</h2>
      <div>
        {faqs.map(({ question, answer }) => (
          <details key={question}>
            <summary>{question}<span aria-hidden="true">+</span></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
