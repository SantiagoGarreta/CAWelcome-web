import type { MetadataRoute } from "next";
import { getNewsArticles } from "@/lib/sanity-news";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const newsArticles = await getNewsArticles();
  const routes = ["", "basquet", "basquet/mayores", "basquet/femenino", "basquet/formativas", "historia", "socios", "noticias", "club", "contacto", ...newsArticles.map(({ slug }) => `noticias/${slug}`)];
  return routes.map((route) => ({ url: `https://cawelcome.com.uy/${route}`, lastModified: new Date() }));
}
