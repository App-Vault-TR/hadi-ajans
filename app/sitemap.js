import { servicePages } from "../lib/service-pages";
import { isIndexable, siteUrl } from "../lib/seo";

export default function sitemap() {
  if (!isIndexable) return [];

  const paths = ["/", ...servicePages.map(({ slug }) => `/${slug}`), "/hadi-konsol", "/kullanim-kosullari", "/gizlilik-politikasi", "/iade-politikasi"];
  return paths.map((path) => ({ url: new URL(path, siteUrl).href }));
}
