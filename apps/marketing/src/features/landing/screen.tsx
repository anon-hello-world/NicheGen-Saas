"use client";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Bookmark,
  CalendarDays,
  Check,
  Sparkles,
  ChartNoAxesCombined,
  Workflow,
  UsersRound,
  Flame,
  Clapperboard,
  Images,
} from "@nichegen/ui";
import { dashboardUrl, useCases } from "@nichegen/product-config";
import { ProductPreview } from "./product-preview";
import { FAQ } from "./marketing-shell";
import { Pricing } from "../pricing/screen";
export default function Landing() {
  return (
    <>
      <section className="hero marketing-container">
        <div className="hero-label">
          <span /> Your next great post starts with a little inspiration{" "}
          <ArrowUpRight size={13} />
        </div>
        <h1>
          Find your spark.
          <br />
          Make it <span>your story.</span>
          <svg viewBox="0 0 360 12" aria-hidden="true">
            <path
              d="M4 9 Q175 -3 354 7"
              fill="none"
              stroke="#ee9a65"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </h1>
        <p>
          Discover content worth learning from. Organize your ideas.
          <br className="desktop-only" /> Turn your original work into a
          thoughtful publishing plan.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href={`${dashboardUrl}/onboarding`}>
            Explore NicheGen <ArrowRight size={16} />
          </a>
          <a className="btn btn-secondary" href={`${dashboardUrl}/app`}>
            Take a look around <ArrowUpRight size={15} />
          </a>
        </div>
        <div className="hero-notes">
          <span>
            <Check size={13} /> No account needed for the demo
          </span>
          <span>
            <Check size={13} /> Your ideas, your original content
          </span>
        </div>
        <div className="hero-decoration deco-left">
          <Sparkles size={25} />
          <span>
            Room for
            <br />a fresh idea.
          </span>
        </div>
        <div className="hero-decoration deco-right">
          <span>
            Made for your
            <br />
            creative flow.
          </span>
          <ArrowRight size={27} />
        </div>
        <ProductPreview />
        <p className="preview-caption">
          A glimpse of your creative workspace · All content and metrics are
          illustrative
        </p>
      </section>
      <section className="audience-strip marketing-container">
        <span>
          MADE FOR PEOPLE
          <br />
          WITH SOMETHING TO SHARE
        </span>
        {[
          "Independent creators",
          "Thoughtful brands",
          "SaaS & app founders",
          "Creative teams",
        ].map((t) => (
          <b key={t}>{t}</b>
        ))}
      </section>
      <section
        className="marketing-section marketing-container"
        id="how-it-works"
      >
        <div className="section-heading">
          <p className="eyebrow">From a spark to a schedule</p>
          <h2>
            A little less scattered.
            <br />A lot more <em>in your flow.</em>
          </h2>
          <p>
            One place to find ideas, make them your own, and plan what comes
            next.
          </p>
        </div>
        <div className="steps-grid">
          {[
            [
              Compass,
              "01",
              "Find your inspiration",
              "Browse patterns, formats and ideas across your niche. Save the ones that make you stop.",
            ],
            [
              Images,
              "02",
              "Make something yours",
              "Bring your own media and brand voice. A reference is a starting point, never permission to repost.",
            ],
            [
              CalendarDays,
              "03",
              "Plan with intention",
              "Review each destination and give your original content a place in the calendar.",
            ],
            [
              ChartNoAxesCombined,
              "04",
              "Learn as you go",
              "Keep an eye on status and explore clearly labeled sample insights.",
            ],
          ].map(([Icon, n, t, d]) => {
            const I = Icon as typeof Compass;
            return (
              <div className="step" key={String(n)}>
                <div className="between">
                  <I size={24} />
                  <span>{String(n)}</span>
                </div>
                <h3>{String(t)}</h3>
                <p>{String(d)}</p>
              </div>
            );
          })}
        </div>
      </section>
      <section className="feature-split marketing-container">
        <div>
          <p className="eyebrow">Inspiration, with a little direction</p>
          <h2>
            Good ideas.
            <br />
            Great starting points.
          </h2>
          <p>
            Find a format that fits. Follow an interesting angle. Save a
            reference for the day it becomes your next original post.
          </p>
          <ul className="check-list">
            <li>
              <Check size={16} /> Filter by niche, platform and format
            </li>
            <li>
              <Check size={16} /> Keep sources and metrics in context
            </li>
            <li>
              <Check size={16} /> Make collections for every creative direction
            </li>
          </ul>
          <a className="text-link" href={`${dashboardUrl}/app/inspiration`}>
            Find your next spark <ArrowRight size={15} />
          </a>
        </div>
        <div className="editorial-collage">
          <img
            src="/media/concept-3.svg"
            alt="Original lavender editorial concept"
          />
          <img
            src="/media/concept-5.svg"
            alt="Original mint daily ritual concept"
          />
          <span className="floating-note">
            <Bookmark size={16} /> Saved for a fresh start <span>✳</span>
          </span>
        </div>
      </section>
      <section className="marketing-section marketing-container">
        <div className="section-heading">
          <p className="eyebrow">A workspace that grows with your ideas</p>
          <h2>Everything has its place.</h2>
          <p>
            Explore the complete frontend. Live integrations will arrive in
            thoughtful stages.
          </p>
        </div>
        <div className="feature-bento">
          {[
            [
              Workflow,
              "Automations",
              "Plan a repeatable content rhythm.",
              "automations",
            ],
            [
              Clapperboard,
              "Content studio",
              "From slideshows to creator-style concepts.",
              "content/new",
            ],
            [
              Sparkles,
              "AI Studio",
              "Explore prompts, settings and simulated outputs.",
              "ai-studio",
            ],
            [
              UsersRound,
              "Influencers",
              "Shape characters and consistent references.",
              "influencers",
            ],
            [
              ChartNoAxesCombined,
              "Analytics",
              "Look at patterns with metrics in context.",
              "analytics",
            ],
            [
              Flame,
              "Managed accounts",
              "Explore a clearly illustrative service offer.",
              "warmed-accounts",
            ],
          ].map(([Icon, t, d, path], i) => {
            const I = Icon as typeof Compass;
            return (
              <a
                href={`${dashboardUrl}/app/${path}`}
                key={String(t)}
                className={`bento-item bento-${i}`}
              >
                <div className="between">
                  <I size={24} />
                  <span className="badge">Planned · demo available</span>
                </div>
                <h3>{String(t)}</h3>
                <p>{String(d)}</p>
                <ArrowUpRight size={18} />
              </a>
            );
          })}
        </div>
      </section>
      <section className="integrations-section marketing-container">
        <p className="eyebrow">Your content. A considered destination.</p>
        <h2>
          One calendar.
          <br />
          Every account in context.
        </h2>
        <p>
          Instagram is the first planned live destination. TikTok and YouTube
          follow with their own permissions and explicit publishing controls.
        </p>
        <div className="integration-chips">
          {["Instagram", "TikTok", "YouTube"].map((x, i) => (
            <a key={x} href={`${dashboardUrl}/app/settings/connections`}>
              <span className={`platform-symbol platform-${i}`}>
                {["◎", "♪", "▷"][i]}
              </span>
              <b>{x}</b>
              <small>Planned · {i ? "Core-2" : "Core-1"}</small>
            </a>
          ))}
        </div>
      </section>
      <section className="marketing-section marketing-container">
        <div className="section-heading">
          <p className="eyebrow">Whatever you’re building</p>
          <h2>There’s a story in it.</h2>
        </div>
        <div className="use-case-grid">
          {useCases.map(([slug, title, description], i) => (
            <a href={`/use-cases/${slug}`} key={slug}>
              <span className="use-case-number">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <ArrowUpRight size={18} />
            </a>
          ))}
        </div>
      </section>
      <section className="marketing-section marketing-container">
        <div className="section-heading">
          <p className="eyebrow">Room to find your rhythm</p>
          <h2>A plan for your next chapter.</h2>
          <p>
            Illustrative plans for this demo. No charges, checkout or live
            subscriptions.
          </p>
        </div>
        <Pricing compact />
      </section>
      <FAQ />
    </>
  );
}
