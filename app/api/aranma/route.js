import { callbackMode } from "../../../lib/callback-mode";
import { interestOptions } from "../../../lib/packages";

const response = (message, status) => Response.json({ message }, { status });

// Aynı adresten saatte en fazla 5 talep. Sınır sunucu örneği başınadır (Vercel birden çok örnek açabilir);
// kesin sınır Vercel Firewall'daki hız kuralıdır. Bu, tek kaynaktan yağan talepleri ve e-posta kotasının tükenmesini yavaşlatır.
const LIMIT = 5;
const WINDOW_MS = 60 * 60 * 1000;
const recent = new Map();

function allowed(ip) {
  const now = Date.now();
  const times = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (times.length >= LIMIT) {
    recent.set(ip, times);
    return false;
  }
  times.push(now);
  recent.set(ip, times);
  if (recent.size > 5000) recent.clear();
  return true;
}

function clientIp(request) {
  return request.headers.get("x-real-ip") || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "bilinmiyor";
}

function cleanText(value) {
  return typeof value === "string" ? value.trim() : "";
}

function normalizePhone(value) {
  const input = cleanText(value);
  if (input.length > 26 || !/^\+?[\d\s().-]+$/.test(input)) return null;

  const digits = input.replace(/\D/g, "");
  const localNumber = digits.length === 12 && digits.startsWith("90")
    ? digits.slice(2)
    : digits.length === 11 && digits.startsWith("0")
      ? digits.slice(1)
      : digits;

  return /^[2-9]\d{9}$/.test(localNumber) ? `+90${localNumber}` : null;
}

export async function POST(request) {
  if (callbackMode === "unavailable") {
    return response("Aranma formu henüz açık değil.", 503);
  }

  const origin = request.headers.get("origin");
  const requestOrigin = new URL(request.url);
  const host = request.headers.get("host");
  if (host) requestOrigin.host = host;

  if (origin && origin !== requestOrigin.origin) {
    return response("Talep bu adresten gönderilemez.", 403);
  }

  if (!request.headers.get("content-type")?.includes("application/json")) {
    return response("Talep okunamadı. Tekrar deneyin.", 415);
  }

  let fields;
  try {
    const body = await request.text();
    if (body.length > 2048) return response("Talep çok uzun.", 413);
    fields = JSON.parse(body);
  } catch {
    return response("Talep okunamadı. Tekrar deneyin.", 400);
  }

  if (!fields || typeof fields !== "object" || Array.isArray(fields)) {
    return response("Talep okunamadı. Tekrar deneyin.", 400);
  }

  if (fields.companyWebsite) return response("Talep gönderilemedi.", 400);

  if (!allowed(clientIp(request))) {
    return response("Kısa sürede çok fazla talep gönderildi. Bir saat sonra yeniden deneyin ya da bizi arayın.", 429);
  }

  const name = cleanText(fields.name);
  const business = cleanText(fields.business);
  const phone = normalizePhone(fields.phone);
  const interest = cleanText(fields.interest);
  const service = interestOptions.find((option) => option.id === interest);
  if (
    name.length < 2 || name.length > 100 ||
    business.length < 2 || business.length > 100 ||
    !phone || (interest && !service)
  ) {
    return response("Adınızı, işletmenizin adını ve geçerli bir telefon numarasını girin.", 422);
  }

  if (callbackMode === "demo") return Response.json({ demo: true });

  const text = [
    "Hadi Ajans web sitesinden yeni aranma talebi",
    "",
    `Ad: ${name}`,
    `İşletme: ${business}`,
    `Telefon: ${phone}`,
    `Hizmet: ${service?.name ?? "Henüz karar vermedi"}`,
  ].join("\n");

  try {
    const result = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CALLBACK_EMAIL_FROM,
        to: [process.env.CALLBACK_EMAIL_TO],
        subject: "Hadi Ajans | Yeni aranma talebi",
        text,
      }),
      signal: AbortSignal.timeout(8_000),
    });

    if (result.ok) return Response.json({ demo: false }, { status: 201 });
  } catch {
    return response("Talep iletilemedi. Tekrar deneyin.", 503);
  }

  return response("Talep iletilemedi. Tekrar deneyin.", 503);
}
