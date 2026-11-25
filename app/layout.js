import "@fontsource-variable/manrope";
import "./globals.css";

import { isIndexable, siteUrl } from "../lib/seo";

export const metadata = {
  ...(siteUrl && { metadataBase: new URL(siteUrl) }),
  robots: { index: isIndexable, follow: isIndexable },
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
