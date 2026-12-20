export const siteUrl = process.env.SITE_URL
  ? new URL(process.env.SITE_URL).origin
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : null;

export const isIndexable = Boolean(
  siteUrl && process.env.VERCEL_ENV === "production"
);

// Bağlantı WhatsApp, Instagram ve diğer yerlerde paylaşılınca görünen görsel (public/og.png, 1200×630).
export const shareImage = { url: "/og.png", width: 1200, height: 630, alt: "Hadi Ajans: küçük işletmeler için Google ve Meta reklamları" };

export function pageMetadata({ title, description, path }) {
  return {
    title,
    description,
    ...(siteUrl && { alternates: { canonical: new URL(path, siteUrl).href } }),
    openGraph: {
      siteName: "Hadi Ajans",
      locale: "tr_TR",
      type: "website",
      title,
      description,
      ...(siteUrl && { url: new URL(path, siteUrl).href }),
      images: [shareImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [shareImage.url] },
  };
}
