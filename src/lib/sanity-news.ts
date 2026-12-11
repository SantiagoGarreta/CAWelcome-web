import { newsArticles, newsCategories, type NewsArticle } from "@/data/news";

type SanityArticle = Omit<NewsArticle, "image"> & {
  image: string;
  publishedAt?: string;
};

type QueryResult = { result?: SanityArticle[] };

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;

export async function getNewsArticles(): Promise<NewsArticle[]> {
  if (!projectId || !dataset) return newsArticles;

  const query = `*[_type == "newsArticle" && defined(slug.current) && defined(image.asset) && !(_id in path("drafts.**"))] | order(publishedAt desc) {
    "slug": slug.current, category, title, excerpt, "image": image.asset->url,
    imageAlt, imagePosition, sections[]{heading, paragraphs}, publishedAt
  }`;

  try {
    const url = `https://${projectId}.api.sanity.io/v2025-02-19/data/query/${dataset}?query=${encodeURIComponent(query)}`;
    const response = await fetch(url, process.env.NODE_ENV === "development"
      ? { cache: "no-store" }
      : { next: { revalidate: 60 } });
    if (!response.ok) throw new Error(`Sanity respondió ${response.status}`);
    const data: QueryResult = await response.json();
    const remote = (data.result ?? []).filter((article) =>
      article.slug && article.title && article.excerpt && article.image &&
      newsCategories.includes(article.category) && Array.isArray(article.sections)
    );
    const remoteSlugs = new Set(remote.map((article) => article.slug));
    return [...remote, ...newsArticles.filter((article) => !remoteSlugs.has(article.slug))];
  } catch (error) {
    console.error("No se pudieron cargar las noticias de Sanity:", error);
    return newsArticles;
  }
}

export async function getNewsArticle(slug: string) {
  return (await getNewsArticles()).find((article) => article.slug === slug);
}
