import "@fontsource-variable/manrope";
import "./globals.css";

export const metadata = {
  title: "Hadi Ajans | Telefonunuz çalsın. İş gelsin.",
  description:
    "Küçük işletmeler için Google, Instagram ve Facebook reklamları. Aylık fiyatı görün, telefonunuzu bırakın, sizi arayalım.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
