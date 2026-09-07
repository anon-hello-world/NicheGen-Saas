"use client";
import type { ReactNode } from "react";
import { Check } from "lucide-react";
export function PlanComparison({
  items,
}: {
  items: {
    id: string;
    amount: string;
    total: string;
    description: string;
    details: string[];
    action: ReactNode;
    current?: boolean;
  }[];
}) {
  return (
    <div className="price-grid">
      {items.map((p) => (
        <article
          className={`price-card ${p.id === "Growth" ? "featured" : ""}`}
          key={p.id}
        >
          {p.current && <span className="popular">Current demo plan</span>}
          <h3>{p.id}</h3>
          <p className="plan-desc">{p.description}</p>
          <div className="price-amount">
            <strong>{p.amount}</strong>
            <span>/ month</span>
          </div>
          <p className="annual-total">{p.total}</p>
          <ul>
            {p.details.map((d) => (
              <li key={d}>
                <Check size={12} />
                {d}
              </li>
            ))}
          </ul>
          {p.action}
        </article>
      ))}
    </div>
  );
}
