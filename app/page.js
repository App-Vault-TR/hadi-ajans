import Image from "next/image";
import { CallbackForm, PackageLink } from "./callback-form";
import { Faq, Icon, SiteFooter, SiteHeader } from "./site-sections";
import { estimatedTotal, formatPrice, mediaBudget, packages, projectServices } from "../lib/packages";
import { isLiveCallbackEnabled } from "../lib/callback-mode";
import { pageMetadata, siteUrl } from "../lib/seo";

export const metadata = pageMetadata({
  title: "Küçük İşletmeler İçin Google ve Meta Reklam Ajansı | Hadi Ajans",
  description: "Servis, atölye ve küçük işletmeler için Google Ads, Instagram ve Facebook reklam yönetimi. Ücretleri görün, telefon ve WhatsApp talepleri için görüşelim.",
  path: "/",
});

const organization = siteUrl && {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Hadi Ajans",
  url: new URL("/", siteUrl).href,
  logo: new URL("/hadi-ajans.svg", siteUrl).href,
};

const faqs = [
  {
    question: "Reklam bütçesi fiyata dahil mi?",
    answer: `Yönetim ücretimiz ve reklam bütçesi ayrı. Her kanal için örnek bütçe aylık ${mediaBudget}. Kendi bütçenizi hizmet bölgenize ve iş hedefinize göre birlikte belirleriz.`,
  },
  {
    question: "Küçük işletmem için Google reklamı mı, Instagram reklamı mı?",
    answer: "Müşterileriniz tamir, bakım veya montaj gibi bir hizmeti ihtiyaç anında arıyorsa Google Arama ile başlayabiliriz. Hizmetinizi görsellerle anlatabiliyor ve bölgenizde WhatsApp üzerinden mesaj almak istiyorsanız Instagram ve Facebook reklamlarını değerlendirebiliriz.",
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
        <span className="price-amount">{estimatedTotal(plan.fee)} <small>TL</small></span>
        <span className="price-period">/ ay · Tahmini toplam</span>
      </div>
      <dl>
        <div><dt>Hadi Ajans yönetim ücreti</dt><dd>{formatPrice(plan.fee)}</dd></div>
        <div><dt>Önerilen reklam bütçesi</dt><dd>{mediaBudget}</dd></div>
      </dl>
      <div className="price-actions">
        <PackageLink interest={plan.id} className="button button-outline package-cta">
          Bu paket için beni arayın <Icon name="arrow" size={17} />
        </PackageLink>
        <a href={`/${plan.slug}`} className="text-link">{plan.heading} <Icon name="arrow" size={15} /></a>
      </div>
    </article>
  );
}

export default function Home() {
  const demo = !isLiveCallbackEnabled();

  return (
    <>
      {organization && (
        <script type="application/ld+json">
          {JSON.stringify(organization).replace(/</g, "\\u003c")}
        </script>
      )}
      <SiteHeader />

      <main id="icerik">
        <section className="hero">
          <div className="shell hero-grid">
            <div className="hero-copy">
              <h1><span>Telefonunuz çalsın.</span> <em>İş gelsin.</em></h1>
              <p>
                Küçük işletmeler için <a href={`/${packages[0].slug}`}>Google reklamlarını</a> ve{" "}
                <a href={`/${packages[1].slug}`}>Instagram ve Facebook reklamlarını</a> biz kuralım, her gün takip edelim.
                Müşteriler sizi arasın, WhatsApp’tan yazsın.
              </p>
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
            <h2>Reklam yönetimi fiyatları</h2>
            <p>Yönetim ücreti ve önerilen reklam bütçesi toplamını aşağıda görebilirsiniz.</p>
          </div>
          <div className="price-grid">
            {packages.map((plan) => <PriceCard plan={plan} key={plan.id} />)}
          </div>
          <div className="additional-services">
            <h3>Diğer hizmetler</h3>
            <ul>
              {projectServices.map(({ id, slug, name, description, fee }) => (
                <li key={id}>
                  <div>
                    {slug ? <a href={`/${slug}`} className="service-name">{name}</a> : <strong>{name}</strong>}
                    <p>{description}</p>
                  </div>
                  <div className="service-quote">
                    <strong>{fee ? formatPrice(fee) : "Teklif ile"}</strong>
                    {id === "website" && <small>Proje bedeli</small>}
                    {id === "social" && <small>Kapsamı görüşelim</small>}
                  </div>
                  <PackageLink interest={id} className="text-link">
                    <span className="visually-hidden">{name} için </span>Beni arayın <Icon name="arrow" size={15} />
                  </PackageLink>
                </li>
              ))}
            </ul>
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

        <Faq faqs={faqs} />

        <section className="shell contact" id="aranma">
          <div className="contact-grid">
            <div className="contact-copy">
              <span className="contact-icon"><Icon name="phone" size={24} /></span>
              <h2>Sizi arayalım.</h2>
              <p>Telefonunuzu bırakın. Hedefinizi ve işletmenize uygun hizmeti konuşalım.</p>
            </div>
            <CallbackForm demo={demo} />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
