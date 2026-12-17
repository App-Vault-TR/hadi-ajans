import Image from "next/image";

// iyzico'nun resmî WooCommerce eklentisindeki dosyalar. iyzico, sitede bu üç logonun bulunmasını şart koşar.
const paymentLogos = [
  { src: "/odeme/iyzico-ile-ode.png", alt: "iyzico ile Öde", width: 200, height: 29 },
  { src: "/odeme/mastercard.png", alt: "Mastercard", width: 92, height: 57 },
  { src: "/odeme/visa.png", alt: "Visa", width: 141, height: 45 },
];

export function PaymentLogos() {
  return (
    <div className="payment-logos">
      {paymentLogos.map((logo) => <Image key={logo.src} {...logo} unoptimized />)}
    </div>
  );
}
