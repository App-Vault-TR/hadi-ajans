import { SiteFooter, SiteHeader } from "../site-sections";

export const metadata = { robots: { index: false, follow: true } };

export default function AccountLayout({ children }) {
  return (
    <>
      <SiteHeader servicePage />
      <main id="icerik" className="hero">
        <div className="shell section hero-copy">{children}</div>
      </main>
      <SiteFooter servicePage callbackHref="/#aranma" />
    </>
  );
}
