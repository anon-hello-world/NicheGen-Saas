"use client";
import { useState } from "react";
import {
  plans,
  money,
  dashboardUrl,
  type Interval,
} from "@nichegen/product-config";
import { Tabs, PlanComparison, ArrowRight } from "@nichegen/ui";
import { PublicHeading, FAQ } from "../landing/marketing-shell";
export function Pricing({ compact = false }: { compact?: boolean }) {
  const [interval, setInterval] = useState<Interval>("monthly");
  return (
    <>
      <div className="pricing-toggle">
        <Tabs
          value={interval}
          onChange={setInterval}
          items={["monthly", "annual"]}
        />
      </div>
      <PlanComparison
        items={plans.map((p) => ({
          id: p.id,
          description: p.description,
          amount: money(interval === "annual" ? p.annual / 12 : p.monthly),
          total:
            interval === "annual"
              ? `${money(p.annual)} annual total`
              : "Billed monthly · illustrative USD",
          details: [
            `${p.workspaces} workspace${p.workspaces > 1 ? "s" : ""}`,
            `${p.accounts} connected accounts`,
            `${p.saved.toLocaleString()} saved references`,
            `${p.posts} posts / month`,
            `${p.storage} GB storage`,
            `${p.credits} optional AI credits`,
            p.support,
          ],
          action: (
            <a
              className={`btn btn-${p.id === "Growth" ? "primary" : "secondary"}`}
              href={`${dashboardUrl}/app/upgrade?plan=${p.id}&interval=${interval}`}
            >
              Explore {p.id} <ArrowRight size={13} />
            </a>
          ),
        }))}
      />
      <p className="pricing-note">
        Illustrative pricing only. AI, managed accounts and other planned
        features are previews. No checkout or charge.
        {compact && (
          <>
            {" "}
            <a className="text-link" href="/pricing">
              See plan details →
            </a>
          </>
        )}
      </p>
    </>
  );
}
export default function PricingPage() {
  return (
    <>
      <PublicHeading
        label="A thoughtful place to start"
        title="Find a little room to grow."
        description="Compare illustrative plans and allowances. Every frontend workflow is open for local review; live billing remains pending."
      />
      <div className="public-content">
        <Pricing />
      </div>
      <FAQ />
    </>
  );
}
