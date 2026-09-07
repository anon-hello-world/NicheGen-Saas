import {
  customerNav,
  dashboardUrl,
  plannedModules,
} from "@nichegen/product-config";
import { ArrowUpRight, Badge } from "@nichegen/ui";
import { PublicHeading } from "../landing/marketing-shell";
import { ProductPreview } from "../landing/product-preview";
export default function Features() {
  return (
    <>
      <PublicHeading
        label="Your creative workspace"
        title="A home for the whole process."
        description="Discover a reference, shape an original idea, review a destination and follow its status. Explore every module in the local demo."
      />
      <div className="public-content">
        <ProductPreview />
        <div className="marketing-section grid-3">
          {customerNav
            .filter(([n]) => !["Home", "Settings", "Community"].includes(n))
            .map(([name, path], i) => (
              <a
                className="tool-card"
                key={path}
                href={`${dashboardUrl}${path}`}
              >
                <Badge tone="orange">
                  {plannedModules.has(path.split("/").pop()!)
                    ? "Expansion · planned"
                    : "Core workflow · demo"}
                </Badge>
                <h3>{name}</h3>
                <p>
                  {
                    [
                      "Discover and organize your next original idea.",
                      "Review the details with your workspace context in sight.",
                      "Build a consistent, considered creative practice.",
                    ][i % 3]
                  }
                </p>
                <ArrowUpRight size={18} />
              </a>
            ))}
        </div>
      </div>
    </>
  );
}
