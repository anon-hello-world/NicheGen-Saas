"use client";
import { useState } from "react";
import {
  Logo,
  Compass,
  Bookmark,
  CalendarDays,
  Images,
  Sparkles,
  Search,
  ArrowUpRight,
} from "@nichegen/ui";
import { dashboardUrl } from "@nichegen/product-config";
export function ProductPreview() {
  const [tab, setTab] = useState("Discover");
  return (
    <div className="product-preview">
      <aside>
        <Logo />
        <div className="preview-workspace">
          <span className="avatar">SS</span>
          <div>
            Sunday Studio<small>Creative workspace</small>
          </div>
        </div>
        {[
          [Compass, "Discover"],
          [Bookmark, "Organize"],
          [CalendarDays, "Schedule"],
        ].map(([Icon, label]) => {
          const I = Icon as typeof Compass;
          return (
            <button
              key={String(label)}
              className={tab === label ? "selected" : ""}
              onClick={() => setTab(String(label))}
            >
              <I size={15} />
              {String(label)}
            </button>
          );
        })}
        <div className="preview-sidebar-bottom">
          <Sparkles size={15} /> Your next idea starts here
        </div>
      </aside>
      <div className="preview-main">
        <div className="preview-top">
          <span>
            Workspace <span className="muted">/ {tab}</span>
          </span>
          <span className="badge">Demo preview</span>
        </div>
        <div className="between">
          <div>
            <p className="eyebrow">A little spark for your next post</p>
            <h3>
              {tab === "Discover"
                ? "Good ideas are everywhere."
                : tab === "Organize"
                  ? "Your ideas, in good company."
                  : "Give your ideas a place to land."}
            </h3>
          </div>
          <a
            className="btn btn-primary"
            href={`${dashboardUrl}/app/inspiration`}
          >
            Explore library <ArrowUpRight size={13} />
          </a>
        </div>
        <div className="preview-toolbar">
          <span>
            <Search size={13} /> Find your next idea…
          </span>
          <b>All niches ⌄</b>
          <b>All formats ⌄</b>
        </div>
        {tab !== "Schedule" ? (
          <div className="preview-media">
            {[0, 1, 2, 3].map((n) => (
              <a href={`${dashboardUrl}/app/inspiration`} key={n}>
                <div>
                  <img
                    src={`/media/concept-${n + 1}.svg`}
                    alt={`Original NicheGen content concept ${n + 1}`}
                  />
                  <span className="preview-platform">
                    {n % 2 ? "Instagram" : "TikTok"}
                  </span>
                  <span className="preview-bookmark">
                    <Bookmark size={12} />
                  </span>
                </div>
                <p>
                  {
                    [
                      "A calmer kind of productive",
                      "Make space for your next idea",
                      "Small steps, fresh perspectives",
                      "A little care goes a long way",
                    ][n]
                  }
                </p>
                <small>
                  {tab === "Organize" ? (
                    <>
                      <Images size={11} /> Saved to September ideas
                    </>
                  ) : (
                    <>
                      ◉ {["24.8k", "18.2k", "31.6k", "12.4k"][n]}{" "}
                      <span>
                        ♡ {["1.2k", "840", "2.1k", "624"][n]} · sample
                      </span>
                    </>
                  )}
                </small>
              </a>
            ))}
          </div>
        ) : (
          <div className="preview-calendar">
            {Array.from({ length: 14 }, (_, i) => (
              <a href={`${dashboardUrl}/app/calendar`} key={i}>
                <small>{i + 7}</small>
                {i % 3 !== 1 && (
                  <span>
                    {
                      ["A calmer week", "Small rituals", "A fresh perspective"][
                        i % 3
                      ]
                    }
                    <small>09:00 · demo</small>
                  </span>
                )}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
