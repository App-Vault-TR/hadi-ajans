import Image from "next/image";
import { CallbackForm, PackageLink } from "./callback-form";
import { packages } from "../lib/packages";
import { isLiveCallbackEnabled } from "../lib/callback-mode";

const faqs = [
  {
    question: "Reklam bütçesi fiyata dahil mi?",
    answer: "Yönetim ücretimiz ve reklam bütçesi ayrı. Google için aylık 12.000 TL, Instagram ve Facebook için 9.000 TL yönetim ücreti var. İki pakette de önerdiğimiz reklam bütçesi aylık 5.000–6.000 TL.",
  },
  {
    question: "Kaç kişi beni arar?",
    answer: "Arama sayısı yaptığınız işe, hizmet verdiğiniz bölgeye ve bütçeye göre değişir. Sizi aradığımızda hangi işi daha çok almak istediğinizi konuşuruz.",
  },
  {
    question: "Reklamı takip etmeyi öğrenmem gerekiyor mu?",
    answer: "Reklamı biz kurup her gün kontrol ediyoruz. Yapay zekâ değişiklik önerdiğinde ekibimiz inceliyor. Harcamayı ve ölçülebildiği yerde gelen arama ve mesajları panelinizden görebilirsiniz.",
  },
  {
    question: "Web sitem yok. Yine de başlayabilir miyim?",
    answer: "Sizi aradığımızda işinize uygun yolu konuşuruz. Web sitesi gerekiyorsa telefon ve WhatsApp düğmeleri olan bir site hazırlayabiliriz.",
  },
];

function Icon({ name, size = 22 }) {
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

function PriceCard({ plan }) {
  return (
    <article className="price-card">
      <div className="price-card-top">
        <span className="platform-icon"><Icon name={plan.id === "google" ? "search" : "message"} /></span>
        <h3>{plan.name}</h3>
      </div>
      <p>{plan.description}</p>
      <p className="price-example">{plan.example}</p>
      <div className="price-total">
        <span className="price-amount">{plan.total} <small>TL</small></span>
        <span className="price-period">/ ay</span>
      </div>
      <dl>
        <div><dt>Hadi Ajans yönetim ücreti</dt><dd>{plan.fee}</dd></div>
        <div><dt>Önerilen reklam bütçesi</dt><dd>5.000–6.000 TL</dd></div>
      </dl>
      <PackageLink interest={plan.id} className="button button-outline package-cta">
        Bu paket için beni arayın <Icon name="arrow" size={17} />
      </PackageLink>
    </article>
  );
}

export default function Home() {
  const demo = !isLiveCallbackEnabled();

  return (
    <>
      <a className="skip-link" href="#icerik">İçeriğe geç</a>
      <header className="site-header">
        <div className="shell header-content">
          <a href="/" className="brand"><SiteLogo /></a>
          <nav aria-label="Ana menü">
            <a href="#fiyatlar">Fiyatlar</a>
            <a href="#nasil">Nasıl başlarım?</a>
            <a href="#ornek-panel">Örnek panel</a>
          </nav>
          <a className="button button-orange header-cta" href="#aranma">Beni arayın <Icon name="phone" size={17} /></a>
        </div>
      </header>

      <main id="icerik">
        <section className="hero">
          <div className="shell hero-grid">
            <div className="hero-copy">
              <h1><span>Telefonunuz çalsın.</span> <em>İş gelsin.</em></h1>
              <p>Google ve Instagram reklamlarınızı biz kurup takip edelim. Müşteriler sizi arasın, WhatsApp’tan yazsın.</p>
              <div className="hero-actions">
                <a href="#aranma" className="button button-orange">Beni arayın <Icon name="phone" size={19} /></a>
                <a href="#fiyatlar" className="text-link">Fiyatları görün <Icon name="arrow" size={17} /></a>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-photo">
                <Image
                  src="/usta-telefon.webp"
                  alt="Atölyesinde gelen aramayı cevaplayan bir oto tamircisi"
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 760px) 100vw, 45vw"
                />
              </div>
              <div className="call-preview">
                <span className="call-icon"><Icon name="phone" size={21} /></span>
                <div><strong>Gelen arama</strong><small>Google reklamı · Örnek</small></div>
              </div>
            </div>
          </div>
        </section>

        <section className="example-band" aria-label="Reklamdan aramaya örnek">
          <div className="shell example-grid">
            <div><Icon name="search" /><p>Bornova’da biri <strong>“şanzıman tamiri”</strong> arıyor.</p></div>
            <div><Icon name="monitor" /><p>Google’da <strong>reklamınızı görüyor.</strong></p></div>
            <div><Icon name="phone" /><p>Telefon düğmesine basıp <strong>sizi arıyor.</strong></p></div>
          </div>
        </section>

        <section className="section shell" id="fiyatlar">
          <div className="section-heading">
            <h2>Ayda ne kadar öderim?</h2>
            <p>Yönetim ücreti ve önerilen reklam bütçesi toplamını aşağıda görebilirsiniz.</p>
          </div>
          <div className="price-grid">
            {packages.map((plan) => <PriceCard plan={plan} key={plan.id} />)}
          </div>
        </section>

        <section className="steps-section" id="nasil">
          <div className="shell section">
            <div className="section-heading"><h2>Nasıl başlarım?</h2></div>
            <ol className="step-grid">
              <li><h3>Telefonunuzu bırakın.</h3><p>Sizi arayıp hangi işi daha çok almak istediğinizi soralım.</p></li>
              <li><h3>Reklamınızı kuralım.</h3><p>Birlikte bütçenizi belirleyelim. Reklamınızı hazırlayıp açalım.</p></li>
              <li><h3>Gelen işleri takip edin.</h3><p>Reklamınızı her gün kontrol edelim. Siz harcamayı ve gelen talepleri telefonunuzdan görün.</p></li>
            </ol>
          </div>
        </section>

        <section className="section shell panel-section" id="ornek-panel">
          <div className="panel-copy">
            <h2>Verdiğim paraya değdi mi?</h2>
            <p>Ne harcadığınızı ve reklamdan gelen ölçülebilen talepleri aynı ekranda görün.</p>
            <p>Yapay zekâ reklamı her gün kontrol eder. Bir değişiklik önerirse ekibimiz inceler.</p>
          </div>
          <article className="panel-sample" aria-label="Örnek müşteri paneli">
            <div className="sample-header">
              <div><strong>Reklamlarım</strong><p>Örnek ekran · Bu ay</p></div>
              <span className="sample-status">Reklam yayında</span>
            </div>
            <dl className="sample-metrics">
              <div><dt>Reklam harcaması</dt><dd>5.240 TL</dd></div>
              <div><dt><Icon name="phone" size={16} /> Telefon tıklamaları</dt><dd>18</dd></div>
              <div><dt><Icon name="message" size={16} /> Mesaj talepleri</dt><dd>7</dd></div>
            </dl>
          </article>
        </section>

        <section className="website-section">
          <div className="shell website-card">
            <span className="website-icon"><Icon name="monitor" size={32} /></span>
            <div>
              <h2>Web siteniz de olsun.</h2>
              <p>Hizmetleriniz, adresiniz, telefonunuz ve WhatsApp düğmeniz tek sayfada. Müşteriler sizi telefondan kolayca bulsun.</p>
            </div>
            <PackageLink interest="website" className="button button-outline">
              Web sitesini konuşalım <Icon name="arrow" size={17} />
            </PackageLink>
          </div>
        </section>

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

        <section className="shell contact" id="aranma">
          <div className="contact-grid">
            <div className="contact-copy">
              <span className="contact-icon"><Icon name="phone" size={24} /></span>
              <h2>Sizi arayalım.</h2>
              <p>Telefonunuzu bırakın. Hangi işi daha çok almak istediğinizi ve size uygun reklamı konuşalım.</p>
            </div>
            <CallbackForm demo={demo} />
          </div>
        </section>
      </main>
      <footer className="shell footer">
        <a href="/" className="brand"><SiteLogo /></a>
        <a href="#fiyatlar">Fiyatlar</a>
        <a href="#aranma">Beni arayın</a>
      </footer>
    </>
  );
}
