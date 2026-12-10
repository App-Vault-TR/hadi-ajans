import "@fontsource-variable/manrope";
import "./globals.css";

import { isIndexable, siteUrl } from "../lib/seo";

export const metadata = {
  ...(siteUrl && { metadataBase: new URL(siteUrl) }),
  robots: { index: isIndexable, follow: isIndexable },
  other: { "facebook-domain-verification": "2t2apc3dtu6zks3myhta16oes5kl46" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
