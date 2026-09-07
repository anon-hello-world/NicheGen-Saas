import Variant0 from "../../../features/tool-engagement-rate-calculator/screen";
import Variant1 from "../../../features/tool-tiktok-engagement-calculator/screen";
import Variant2 from "../../../features/tool-instagram-engagement-calculator/screen";
import Variant3 from "../../../features/tool-tiktok-earnings-calculator/screen";
import Variant4 from "../../../features/tool-ai-influencer-generator/screen";
import Variant5 from "../../../features/tool-ai-ugc-video-generator/screen";
import Variant6 from "../../../features/tool-ugc-ads/screen";
import Variant7 from "../../../features/tool-tiktok-video-generator/screen";
import Variant8 from "../../../features/tool-slideshow-maker/screen";
import Variant9 from "../../../features/tool-meme-generator/screen";
import Variant10 from "../../../features/tool-hook-generator/screen";
import Variant11 from "../../../features/tool-faceless-video-generator/screen";
import Variant12 from "../../../features/tool-avatar-video-generator/screen";
import Variant13 from "../../../features/tool-instagram-reels-maker/screen";
import Variant14 from "../../../features/tool-tiktok-scheduler/screen";
import Variant15 from "../../../features/tool-social-media-scheduler/screen";
import Variant16 from "../../../features/tool-warmed-accounts/screen";
import Variant17 from "../../../features/tool-aged-accounts-guide/screen";
import Variant18 from "../../../features/tool-followers-guide/screen";
const variants = {
  "engagement-rate-calculator": Variant0,
  "tiktok-engagement-calculator": Variant1,
  "instagram-engagement-calculator": Variant2,
  "tiktok-earnings-calculator": Variant3,
  "ai-influencer-generator": Variant4,
  "ai-ugc-video-generator": Variant5,
  "ugc-ads": Variant6,
  "tiktok-video-generator": Variant7,
  "slideshow-maker": Variant8,
  "meme-generator": Variant9,
  "hook-generator": Variant10,
  "faceless-video-generator": Variant11,
  "avatar-video-generator": Variant12,
  "instagram-reels-maker": Variant13,
  "tiktok-scheduler": Variant14,
  "social-media-scheduler": Variant15,
  "warmed-accounts": Variant16,
  "aged-accounts-guide": Variant17,
  "followers-guide": Variant18,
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
