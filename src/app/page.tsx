import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { HomePage } from "@/components/home/homepage";
import { getNewsArticles } from "@/lib/sanity-news";

export default async function Page() { const newsArticles = await getNewsArticles(); return <><Header /><HomePage newsArticles={newsArticles} /><Footer /></>; }
