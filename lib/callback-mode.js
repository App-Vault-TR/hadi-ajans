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

export const contactAction = hasCallback
  ? { href: "#aranma", label: "Beni arayın" }
  : contactPhone
    ? { href: `tel:${contactPhone}`, label: "Bizi arayın" }
    : null;
