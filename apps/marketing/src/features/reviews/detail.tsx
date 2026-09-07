import { ArticleFrame, articles } from "../editorial-frame/article-frame";
export default function Detail({ slug }: { slug: string }) {
  return (
    <ArticleFrame article={articles["reviews"].find((a) => a.slug === slug)!} />
  );
}
