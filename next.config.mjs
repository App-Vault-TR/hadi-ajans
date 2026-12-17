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
    return konsolPaths.flatMap((path) => [
      { source: path, headers: noCache },
      { source: `${path}/:path*`, headers: noCache },
    ]);
  },
};
