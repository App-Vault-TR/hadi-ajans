export default {
  rewrites() {
    return [
      // Keep the Turkish URL while using a route segment Next.js can prerender.
      { source: "/kay%C4%B1tol", destination: "/kayitol" },
      { source: "/musteri/api/m/signup", destination: "https://hadi-konsol.vercel.app/musteri/api/m/signup" },
    ];
  },
};
