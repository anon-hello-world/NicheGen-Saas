"use client";
import { useEffect, useState, useRef } from "react";
import {
  initialState,
  publicProjection,
  type RecordItem,
} from "@nichegen/demo-data";
import { Status, Badge, EmptyState } from "@nichegen/ui";
import { dashboardUrl } from "@nichegen/product-config";
import { PublicHeading } from "../landing/marketing-shell";
export function PublicUpdates({ kind }: { kind: string }) {
  const [items, setItems] = useState(publicProjection(initialState()));
  const frame = useRef<HTMLIFrameElement>(null);
  const request = () =>
    frame.current?.contentWindow?.postMessage(
      { type: "nichegen-public-request" },
      dashboardUrl,
    );
  useEffect(() => {
    const receive = (event: MessageEvent) => {
      if (
        event.origin !== new URL(dashboardUrl).origin ||
        event.source !== frame.current?.contentWindow ||
        event.data?.type !== "nichegen-public-preview" ||
        !Array.isArray(event.data.records)
      )
        return;
      setItems(event.data.records as RecordItem[]);
    };
    window.addEventListener("message", receive);
    request();
    return () => window.removeEventListener("message", receive);
  }, []);
  const rows = items.filter(
    (r) =>
      r.details.kind === kind &&
      ["published", "planned", "in progress", "resolved"].includes(r.status) &&
      r.details.audience === "Public",
  );
  return (
    <>
      <PublicHeading
        label="From the NicheGen workspace"
        title={
          kind === "roadmap"
            ? "A thoughtful path ahead."
            : kind === "status"
              ? "A clear view of the system."
              : "Small improvements. A clearer workflow."
        }
        description="Fictional public records for frontend review. No live release dates or provider status are implied."
      />
      <div className="public-content narrow">
        <Badge>Demo records · shared with admin content operations</Badge>
        <div className="public-status-list">
          {rows.map((r) => (
            <article key={r.id}>
              <small>{r.details.date}</small>
              <h2>{r.title}</h2>
              <Status value={r.status} />
              <p style={{ marginTop: 15 }}>{r.details.body}</p>
              {r.details.incident && (
                <details>
                  <summary>Incident timeline</summary>
                  <p>{r.details.incident}</p>
                  <ul>
                    {r.history.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </details>
              )}
            </article>
          ))}
        </div>
        {!rows.length && (
          <EmptyState
            title="No published updates"
            description="Draft records are not shown on the public page."
          />
        )}
        <iframe
          ref={frame}
          onLoad={request}
          title="Local public demo synchronization"
          src={`${dashboardUrl}/demo-bridge`}
          hidden
        />
      </div>
    </>
  );
}
export default function Changelog() {
  return <PublicUpdates kind="changelog" />;
}
