import { isLiveCallbackEnabled } from "../../../lib/callback-mode";
import { interestOptions } from "../../../lib/packages";

const response = (message, status) => Response.json({ message }, { status });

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

  const name = cleanText(fields.name);
  const business = cleanText(fields.business);
  const phone = normalizePhone(fields.phone);
  const interest = cleanText(fields.interest);
  if (
    name.length < 2 || name.length > 100 ||
    business.length < 2 || business.length > 100 ||
    !phone || (interest && !interestOptions.some((option) => option.id === interest))
  ) {
    return response("Adınızı, işletmenizin adını ve geçerli bir telefon numarasını girin.", 422);
  }

  if (!isLiveCallbackEnabled()) return Response.json({ demo: true });

  try {
    const result = await fetch(new URL("/rest/v1/callback_requests", process.env.SUPABASE_URL), {
      method: "POST",
      headers: {
        apikey: process.env.SUPABASE_SECRET_KEY,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({ name, business, phone, interest: interest || null }),
      signal: AbortSignal.timeout(8_000),
    });

    if (result.ok) return Response.json({ demo: false }, { status: 201 });
  } catch {
    return response("Talep kaydedilemedi. Tekrar deneyin.", 503);
  }

  return response("Talep kaydedilemedi. Tekrar deneyin.", 503);
}
