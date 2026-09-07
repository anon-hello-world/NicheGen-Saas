import Variant0 from "../../../features/use-case-mobile-apps/screen";
import Variant1 from "../../../features/use-case-saas/screen";
import Variant2 from "../../../features/use-case-e-commerce/screen";
import Variant3 from "../../../features/use-case-dropshipping/screen";
import Variant4 from "../../../features/use-case-agencies/screen";
import Variant5 from "../../../features/use-case-tiktok-shop/screen";
import Variant6 from "../../../features/use-case-ugc-advertising/screen";
const variants = {
  "mobile-apps": Variant0,
  saas: Variant1,
  "e-commerce": Variant2,
  dropshipping: Variant3,
  agencies: Variant4,
  "tiktok-shop": Variant5,
  "ugc-advertising": Variant6,
};
export function generateStaticParams() {
  return Object.keys(variants).map((slug) => ({ slug }));
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const Component = variants[slug as keyof typeof variants];
  return <Component />;
}
