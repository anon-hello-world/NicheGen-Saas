import Detail from "../../../features/model-explainers/detail";
import { articles } from "../../../features/editorial-frame/article-frame";
export function generateStaticParams() {
  return articles["models"].map((a) => ({ slug: a.slug }));
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <Detail slug={slug} />;
}
