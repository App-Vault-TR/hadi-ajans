import { SiteFooter, SiteHeader } from "../site-sections";

export default function LegalLayout({ children }) {
  return (
    <>
      <SiteHeader servicePage />
      <main id="icerik" className="shell legal-document">
        <article>{children}</article>
      </main>
      <SiteFooter servicePage callbackHref="/#aranma" />
    </>
  );
}
