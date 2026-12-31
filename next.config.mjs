// Hadi Konsol (müşteri ve personel paneli) ayrı Vercel projesinde çalışır.
// /admin (personel) ve /musteripaneli (müşteri) yolları olduğu gibi oraya aktarılır.
// Yerelde denemek için: KONSOL_ORIGIN=http://localhost:5174
const konsol = process.env.KONSOL_ORIGIN || "https://hadi-konsol.vercel.app";
const konsolPaths = ["/admin", "/musteripaneli"];

export default {
  async rewrites() {
    return {
      // Sitedeki sayfalardan önce çalışır: bu yollar her zaman panele gider.
      beforeFiles: konsolPaths.flatMap((path) => [
        { source: path, destination: `${konsol}${path}` },
        { source: `${path}/`, destination: `${konsol}${path}/` },
        { source: `${path}/:path*`, destination: `${konsol}${path}/:path*` },
      ]),
      afterFiles: [
        // Keep the Turkish URL while using a route segment Next.js can prerender.
        { source: "/kay%C4%B1tol", destination: "/kayitol" },
      ],
    };
  },
  async headers() {
    // Panel yanıtları (müşteri verisi) Vercel'de önbelleğe alınmasın.
    const noCache = [{ key: "x-vercel-enable-rewrite-caching", value: "0" }];
    // Sitenin güvenlik başlıkları. Panel yolları dışarıda: onların başlıklarını Hadi Konsol kendisi gönderir.
    // CSP yalnızca gömülmeyi ve tehlikeli eski özellikleri kapatır; Next.js'in kendi betikleri etkilenmez.
    const security = [
      { key: "X-Frame-Options", value: "DENY" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'" },
      // Betik kısıtlaması önce yalnızca raporlar (hiçbir şeyi engellemez): ödeme adımında tarayıcı konsolunda uyarı çıkmazsa
      // "Content-Security-Policy" olarak zorunlu yapılır. Site ile panel aynı adreste olduğu için dışarıdan gelen her betik
      // giriş yapmış personel adına istek atabilir; izinli kaynaklar yalnızca site ve iyzico'dur.
      { key: "Content-Security-Policy-Report-Only", value: [
        "default-src 'self'",
        "script-src 'self' 'unsafe-inline' https://*.iyzipay.com https://*.iyzico.com",
        "style-src 'self' 'unsafe-inline' https://*.iyzipay.com https://*.iyzico.com",
        "img-src 'self' data: blob: https:",
        "font-src 'self' data: https://*.iyzipay.com https://*.iyzico.com",
        "connect-src 'self' https://*.iyzipay.com https://*.iyzico.com",
        "frame-src https:",
        "form-action 'self' https:",
        "frame-ancestors 'none'",
        "base-uri 'self'",
        "object-src 'none'",
      ].join("; ") },
    ];
    return [
      { source: "/((?!admin(?:/|$)|musteripaneli(?:/|$)).*)", headers: security },
      ...konsolPaths.flatMap((path) => [
        { source: path, headers: noCache },
        { source: `${path}/:path*`, headers: noCache },
      ]),
    ];
  },
};
