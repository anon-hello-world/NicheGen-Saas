"use client";
import { useState } from "react";
import { tools } from "@nichegen/product-config";
import {
  SearchInput,
  Tabs,
  Badge,
  ArrowUpRight,
  Compass,
  EmptyState,
} from "@nichegen/ui";
import { PublicHeading } from "../landing/marketing-shell";
export default function ToolDirectory() {
  const [q, setQ] = useState("");
  const [group, setGroup] = useState("All tools");
  const filtered = tools.filter(
    (t) =>
      (group === "All tools" || t.group === group) &&
      `${t.name} ${t.description}`.toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <>
      <PublicHeading
        label="A few useful starting points"
        title="Small tools. Fresh possibilities."
        description="Calculate, explore a creative direction, or see how a thoughtful content schedule comes together."
      />
      <div className="public-content">
        <div className="toolbar">
          <SearchInput value={q} onChange={setQ} placeholder="Find a tool…" />
          <Tabs
            value={group}
            onChange={setGroup}
            items={[
              "All tools",
              "Calculators",
              "AI & creation",
              "Publishing",
              "Accounts",
            ]}
          />
        </div>
        <p className="note">
          {filtered.length} of 19 tools · Calculations run locally. Creative
          results are explicit simulations.
        </p>
        <div className="grid-3">
          {filtered.map((t) => (
            <a href={`/tools/${t.slug}`} key={t.slug} className="tool-card">
              <Compass size={23} />
              <Badge>{t.group}</Badge>
              <h3>{t.name}</h3>
              <p>{t.description}</p>
              <span className="text-link">
                Explore tool <ArrowUpRight size={14} />
              </span>
            </a>
          ))}
        </div>
        {!filtered.length && (
          <EmptyState
            title="No tools match that search"
            description="Try a different phrase or clear your filters."
          />
        )}
      </div>
    </>
  );
}
