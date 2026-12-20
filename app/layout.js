import "@fontsource-variable/manrope";
import "./globals.css";

import { isIndexable, shareImage, siteUrl } from "../lib/seo";

export const metadata = {
  ...(siteUrl && { metadataBase: new URL(siteUrl) }),
  robots: { index: isIndexable, follow: isIndexable },
  // Kendi meta bilgisi olmayan sayfalar (kayıt, sözleşmeler) paylaşılınca da görsel çıksın.
  openGraph: { siteName: "Hadi Ajans", locale: "tr_TR", type: "website", images: [shareImage] },
  other: { "facebook-domain-verification": "2t2apc3dtu6zks3myhta16oes5kl46" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
