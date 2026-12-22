const isProduction = process.env.VERCEL_ENV === "production";
const emailConfigured = Boolean(
  process.env.RESEND_API_KEY?.trim() &&
  process.env.CALLBACK_EMAIL_FROM?.trim() &&
  process.env.CALLBACK_EMAIL_TO?.trim()
);

export const callbackMode = isProduction
  ? (emailConfigured ? "live" : "unavailable")
  : "demo";

export const hasCallback = callbackMode !== "unavailable";

const phone = process.env.CONTACT_PHONE?.trim();
export const contactPhone = phone && /^\+[1-9]\d{7,14}$/.test(phone) ? phone : null;

export const contactPhoneLabel = contactPhone?.replace(
  /^(\+90)(\d{3})(\d{3})(\d{2})(\d{2})$/,
  "$1 $2 $3 $4 $5"
);

// Bu hat yalnızca panel giriş kodu gönderir; WhatsApp'tan yazılan mesajlar okunmaz. Telefonla aranabilir ama WhatsApp bağlantısı verilmez.
const codeOnlyNumber = "+905303594034";
const whatsapp = process.env.CONTACT_WHATSAPP?.trim() || contactPhone;

export const whatsappUrl = whatsapp && whatsapp !== codeOnlyNumber && /^\+[1-9]\d{7,14}$/.test(whatsapp)
  ? `https://wa.me/${whatsapp.slice(1)}`
  : null;

export const contactAction = contactPhone
  ? { href: `tel:${contactPhone}`, label: "Bizi arayın" }
  : hasCallback
    ? { href: "#aranma", label: "Beni arayın" }
    : null;
