import Detail from "../../../features/pricing-guides/detail";
import { articles } from "../../../features/editorial-frame/article-frame";
export function generateStaticParams() {
  return articles["pricing-guides"].map((a) => ({ slug: a.slug }));
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <Detail slug={slug} />;
}
