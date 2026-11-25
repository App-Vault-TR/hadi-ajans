import { notFound } from "next/navigation";
import { CallbackForm } from "../callback-form";
import { Faq, Icon, SiteFooter, SiteHeader } from "../site-sections";
import { isLiveCallbackEnabled } from "../../lib/callback-mode";
import { estimatedTotal, formatPrice, mediaBudget } from "../../lib/packages";
import { pageMetadata } from "../../lib/seo";
import { servicePages } from "../../lib/service-pages";

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map(({ slug }) => ({ service: slug }));
}

export async function generateMetadata({ params }) {
  const { service } = await params;
  const page = servicePages.find(({ slug }) => slug === service);
  if (!page) notFound();

  return pageMetadata({
    title: page.title,
    description: page.metaDescription,
    path: `/${page.slug}`,
  });
}

export default async function ServicePage({ params }) {
  const { service } = await params;
  const page = servicePages.find(({ slug }) => slug === service);
  if (!page) notFound();

  const isAdService = page.id !== "website";

  return (
    <>
      <SiteHeader servicePage />
      <main id="icerik">
        <section className="hero">
          <div className="shell hero-grid service-hero">
            <div className="hero-copy">
              <h1>{page.heading}</h1>
              <p>{page.intro}</p>
              <div className="hero-actions">
                <a href="#aranma" className="button button-orange">Beni arayın <Icon name="phone" size={19} /></a>
              </div>
            </div>
            <article className="price-card service-price" aria-label="Hizmet fiyatı">
              <p>{isAdService ? "Yönetim ücreti" : "Tek sayfalık web sitesi kurulumu"}</p>
              <div className="price-total">
                <span className="price-amount">{formatPrice(page.fee)}</span>
                <span className="price-period">{isAdService ? "/ ay" : "· Proje bedeli"}</span>
              </div>
              {isAdService && (
                <dl>
                  <div><dt>Önerilen reklam bütçesi / ay</dt><dd>{mediaBudget}</dd></div>
                  <div><dt>Tahmini toplam / ay</dt><dd>{estimatedTotal(page.fee)} TL</dd></div>
                </dl>
              )}
            </article>
          </div>
        </section>

        <section className="section shell service-details">
          <h2>Hizmet nasıl işliyor?</h2>
          <div className="service-detail-grid">
            {page.details.map(({ heading, body }) => (
              <article key={heading}><h3>{heading}</h3><p>{body}</p></article>
            ))}
          </div>
        </section>

        <section className="shell contact" id="aranma">
          <div className="contact-grid">
            <div className="contact-copy">
              <span className="contact-icon"><Icon name="phone" size={24} /></span>
              <h2>Sizi arayalım.</h2>
              <p>Telefonunuzu bırakın. Bu hizmetin işletmenize nasıl uyacağını görüşelim.</p>
            </div>
            <CallbackForm demo={!isLiveCallbackEnabled()} initialInterest={page.id} />
          </div>
        </section>

        <Faq faqs={page.faqs} />
      </main>
      <SiteFooter servicePage />
    </>
  );
}
