export default {
  rewrites() {
    return [
      // Keep the Turkish URL while using a route segment Next.js can prerender.
      { source: "/kay%C4%B1tol", destination: "/kayitol" },
    ];
  },
};
