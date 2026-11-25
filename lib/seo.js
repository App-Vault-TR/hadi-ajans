import { isLiveCallbackEnabled } from "./callback-mode";

export const siteUrl = process.env.SITE_URL
  ? new URL(process.env.SITE_URL).origin
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : null;

export const isIndexable = Boolean(
  siteUrl && process.env.VERCEL_ENV === "production" && isLiveCallbackEnabled()
);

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
    },
  };
}
