import { company, info, legalReady, termsDate, termsVersion } from "../../lib/company";
import { formatPrice, reportingPlans } from "../../lib/packages";

export function VersionNote() {
  return <p className="legal-updated">Sürüm <time dateTime={termsVersion}>{termsDate}</time></p>;
}

export function SellerDetails() {
  return (
    <ul>
      <li>Unvan: {company.title} (Hadi Ajans)</li>
      <li>Adres: {company.address}</li>
      <li>Telefon: {info("phone", "telefon")}</li>
      <li>E-posta: <a href={`mailto:${company.email}`}>{company.email}</a></li>
      <li>Vergi dairesi ve numarası: {info("taxOffice", "vergi dairesi")}, {info("taxNumber", "vergi numarası")}</li>
      {(company.mersis || !legalReady) && <li>MERSİS numarası: {info("mersis", "MERSİS numarası")}</li>}
      {(company.kep || !legalReady) && <li>KEP adresi: {info("kep", "KEP adresi")}</li>}
    </ul>
  );
}

export function PlanPrices() {
  return (
    <ul>
      {reportingPlans.map((plan) => (
        <li key={plan.id}>{plan.name} raporlama: her ay <strong>{formatPrice(plan.fee)}</strong>, vergiler dahil. Seçilen platformda reklam kurulumu, günlük yönetim ve Hadi Konsol erişimi dahildir.</li>
      ))}
    </ul>
  );
}

export const openingTime = () => `en geç ${info("openingDays", "gün sayısı")} iş günü`;
