import { ArticleFrame, articles } from "../editorial-frame/article-frame";
export default function Detail({ slug }: { slug: string }) {
  return (
    <ArticleFrame article={articles["blog"].find((a) => a.slug === slug)!} />
  );
}
