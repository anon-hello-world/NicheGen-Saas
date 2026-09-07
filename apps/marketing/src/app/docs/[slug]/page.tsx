import Detail from "../../../features/documentation/detail";
import { articles } from "../../../features/editorial-frame/article-frame";
export function generateStaticParams() {
  return articles["docs"].map((a) => ({ slug: a.slug }));
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <Detail slug={slug} />;
}
