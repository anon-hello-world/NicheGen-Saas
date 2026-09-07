"use client";
import { useState } from "react";
import { SearchInput, Badge, ArrowUpRight, EmptyState } from "@nichegen/ui";
import { articles } from "../editorial-frame/article-frame";
import { PublicHeading } from "../landing/marketing-shell";
export default function Resources({ family }: { family?: string }) {
  const [query, setQuery] = useState("");
  const rows = Object.entries(articles)
    .filter(([key]) => !family || key === family)
    .flatMap(([key, items]) =>
      items.map((a) => ({ ...a, path: `/${key}/${a.slug}` })),
    )
    .filter((a) =>
      `${a.title} ${a.summary}`.toLowerCase().includes(query.toLowerCase()),
    );
  return (
    <>
      <PublicHeading
        label="A little knowledge goes a long way"
        title={
          family === "blog"
            ? "Notes for your creative practice."
            : family === "docs"
              ? "A clear path through NicheGen."
              : "Find a useful next step."
        }
        description="Original guides, thoughtful workflow comparisons and clear explanations of what the local demo can do."
      />
      <div className="public-content">
        <div className="toolbar">
          <SearchInput
            value={query}
            onChange={setQuery}
            placeholder="Search guides and resources…"
          />
        </div>
        <div className="grid-3">
          {rows.map((a) => (
            <a className="tool-card" key={a.path} href={a.path}>
              <Badge>{a.category}</Badge>
              <h3>{a.title}</h3>
              <p>{a.summary}</p>
              <span className="text-link">
                Read the guide <ArrowUpRight size={14} />
              </span>
            </a>
          ))}
        </div>
        {!rows.length && (
          <EmptyState
            title="No guides match"
            description="Try a shorter search or clear the field."
          />
        )}
      </div>
    </>
  );
}
