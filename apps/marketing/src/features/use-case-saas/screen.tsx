import { useCases, dashboardUrl } from "@nichegen/product-config";
import { ArrowRight, Check, Badge } from "@nichegen/ui";
import { PublicHeading } from "../landing/marketing-shell";
import { ProductPreview } from "../landing/product-preview";
export function UseCasePage({ slug }: { slug: string }) {
  const [, title, description] = useCases.find((x) => x[0] === slug)!;
  const specifics: Record<string, [string, string, string]> = {
    saas: [
      "Show the useful moment",
      "A product demo can focus on a real everyday task. Try a hook + demo format with your own screen recording.",
      "hook-demo",
    ],
    "mobile-apps": [
      "Start with one small feature",
      "Help someone recognize the moment your app is useful. Organize a short walkthrough and an original caption.",
      "hook-demo",
    ],
    "e-commerce": [
      "Bring the product into everyday life",
      "Collect product angles, use your own photos and explain a practical benefit without inventing an endorsement.",
      "slideshow",
    ],
    dropshipping: [
      "Keep product claims grounded",
      "Write down approved facts, choose licensed media and separate illustrative concepts from real customer proof.",
      "wall-text",
    ],
    agencies: [
      "Keep each brand in its own space",
      "Switch workspaces, preserve client voice and show an approved revision before scheduling. A shared billing account can cover several brands.",
      "slideshow",
    ],
    "tiktok-shop": [
      "Give each destination its own review",
      "Plan product stories with account eligibility, privacy and disclosure in sight. TikTok publishing remains planned for Core-2.",
      "hook-demo",
    ],
    "ugc-advertising": [
      "Start with a clear creative brief",
      "Explore scripts, permitted character references and scene order. UGC generation is a simulation, with no output or performance promise.",
      "ugc",
    ],
  };
  const [heading, body, format] = specifics[slug];
  return (
    <>
      <PublicHeading
        label={`NicheGen for ${title}`}
        title={description}
        description={`A considered content workflow for ${title.toLowerCase()}: find a useful reference, shape an original story and plan its next destination.`}
      />
      <div className="public-content">
        <div className="feature-split" style={{ paddingTop: 15 }}>
          <div>
            <Badge>Original {title} workflow</Badge>
            <h2 style={{ marginTop: 20 }}>{heading}</h2>
            <p>{body}</p>
            <ul className="check-list">
              <li>
                <Check size={15} /> Choose niche and approved brand context
              </li>
              <li>
                <Check size={15} /> Use original or licensed media
              </li>
              <li>
                <Check size={15} /> Review a separate post for every account
              </li>
            </ul>
            <a
              className="btn btn-primary"
              href={`${dashboardUrl}/app/content/new?format=${format}`}
            >
              Explore this content preset <ArrowRight size={15} />
            </a>
          </div>
          <img
            style={{ maxHeight: 430, borderRadius: 14, margin: "auto" }}
            src={`/media/concept-${useCases.findIndex((x) => x[0] === slug) + 1}.svg`}
            alt={`Original ${title} editorial illustration`}
          />
        </div>
        <ProductPreview />
      </div>
    </>
  );
}
export default function SaaS() {
  return <UseCasePage slug="saas" />;
}
