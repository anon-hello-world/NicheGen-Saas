"use client";
import { useState, type FormEvent } from "react";
import {
  tools,
  dashboardUrl,
  type ToolDefinition,
} from "@nichegen/product-config";
import {
  Button,
  Field,
  Input,
  Select,
  Textarea,
  Badge,
  Alert,
  ArrowRight,
  Media,
  LoaderCircle,
} from "@nichegen/ui";
import { engagementRate, earningsEstimate } from "./calculator-fields";
import { PublicHeading } from "../landing/marketing-shell";
export default function ToolDetail({ slug }: { slug: string }) {
  const tool = tools.find((t) => t.slug === slug)!;
  return <ToolForm key={slug} tool={tool} />;
}
function ToolForm({ tool: t }: { tool: ToolDefinition }) {
  const calculator = t.group === "Calculators";
  const earnings = t.slug === "tiktok-earnings-calculator";
  const [values, setValues] = useState<Record<string, string>>({});
  const [denominator, setDenominator] = useState("Views");
  const [result, setResult] = useState<number | string | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setResult(null);
    if (calculator) {
      const relevant = earnings
        ? t.fields
        : [
            ...t.fields.filter((f) => !["Views", "Followers"].includes(f)),
            denominator,
          ];
      if (
        relevant.some(
          (f) =>
            values[f] === undefined ||
            values[f] === "" ||
            !Number.isFinite(Number(values[f])) ||
            Number(values[f]) < 0,
        )
      ) {
        setError(
          "Enter a finite, non-negative number in every relevant field.",
        );
        return;
      }
      if (earnings) {
        const share = Number(values["Eligible share (%)"]);
        if (share > 100) {
          setError("Eligible share must be between 0 and 100%.");
          return;
        }
        setResult(
          earningsEstimate(
            Number(values.Views),
            share,
            Number(values["Rate per 1,000 views (USD)"]),
          ),
        );
      } else {
        const d = Number(values[denominator]);
        if (!d) {
          setError("The selected denominator must be greater than zero.");
          return;
        }
        const total = t.fields
          .filter((f) => !["Views", "Followers"].includes(f))
          .reduce((a, f) => a + Number(values[f]), 0);
        setResult(engagementRate([total], d));
      }
    } else {
      if (t.fields.some((f) => !values[f]?.trim())) {
        setError("Complete each field to create a useful preview.");
        return;
      }
      if (
        t.slug === "warmed-accounts" &&
        (!Number.isInteger(Number(values.Quantity)) ||
          Number(values.Quantity) < 1)
      ) {
        setError("Choose a whole-number quantity of at least one.");
        return;
      }
      setBusy(true);
      setTimeout(() => {
        setResult(
          t.group === "Publishing"
            ? `Review “${values.Caption}” in ${values.Timezone}. Choose an eligible account and approve its individual settings before scheduling.`
            : t.slug === "warmed-accounts"
              ? `${values.Quantity} account(s) · $${Number(values.Quantity) * 60}/month illustrative service + $2 per upload. ${values.Country} / ${values.Niche}. No purchase is made.`
              : t.group === "Accounts"
                ? `For ${values.Niche || values.Platform || "your audience"}, start with useful original posts and authorized accounts. Track what resonates, keep expectations realistic, and avoid buying followers. ${values["Content goal"] || values["Your question"] || ""}`
                : `${values[t.fields[0]]}\n\nOpening: start with the real problem.\nScene 1: ${values[t.fields[1]] || "Show a useful moment."}\nScene 2: make the next step clear.\nClosing: ${values["Call to action"] || "Try one small change today."}`,
        );
        setBusy(false);
      }, 700);
    }
  };
  return (
    <>
      <PublicHeading
        label={t.group}
        title={t.name}
        description={t.description}
      />
      <div className="public-content">
        <div className="split-panel">
          <form className="card stack" onSubmit={submit}>
            <div className="between">
              <h2>Your inputs</h2>
              <Badge tone={calculator ? "green" : "orange"}>
                {calculator ? "Local calculation" : "Simulated preview"}
              </Badge>
            </div>
            {calculator && !earnings && (
              <Field label="Engagement denominator">
                <Select
                  value={denominator}
                  onChange={(e) => setDenominator(e.target.value)}
                  options={["Views", "Followers"]}
                />
              </Field>
            )}
            <div className="form-grid">
              {t.fields
                .filter(
                  (f) =>
                    !calculator ||
                    earnings ||
                    !["Views", "Followers"].includes(f) ||
                    f === denominator,
                )
                .map((f) => (
                  <Field
                    key={f}
                    label={f}
                    hint={
                      f === "Rate per 1,000 views (USD)"
                        ? "Your assumption, not a benchmark or guaranteed payout."
                        : undefined
                    }
                  >
                    {calculator || f === "Quantity" ? (
                      <Input
                        type="number"
                        min={0}
                        step={earnings ? "any" : "1"}
                        required
                        value={values[f] ?? ""}
                        onChange={(e) =>
                          setValues({ ...values, [f]: e.target.value })
                        }
                      />
                    ) : f === "Local date" ? (
                      <Input
                        type="datetime-local"
                        required
                        value={values[f] ?? ""}
                        onChange={(e) =>
                          setValues({ ...values, [f]: e.target.value })
                        }
                      />
                    ) : f === "Script" ||
                      f.includes("notes") ||
                      f.includes("direction") ? (
                      <Textarea
                        required
                        value={values[f] ?? ""}
                        onChange={(e) =>
                          setValues({ ...values, [f]: e.target.value })
                        }
                      />
                    ) : (
                      <Input
                        required
                        value={values[f] ?? ""}
                        placeholder={
                          f === "Timezone" ? "America/Los_Angeles" : f
                        }
                        onChange={(e) =>
                          setValues({ ...values, [f]: e.target.value })
                        }
                      />
                    )}
                  </Field>
                ))}
            </div>
            {error && <Alert tone="error">{error}</Alert>}
            <div className="row">
              <Button type="submit" disabled={busy}>
                {busy ? (
                  <>
                    <LoaderCircle size={15} className="spin" /> Preparing demo…
                  </>
                ) : calculator ? (
                  "Calculate locally"
                ) : t.group === "AI & creation" ? (
                  "Simulate concept"
                ) : (
                  "Preview plan"
                )}
              </Button>
              <Button
                variant="secondary"
                disabled={busy}
                onClick={() => {
                  setValues({});
                  setResult(null);
                  setError("");
                }}
              >
                Reset
              </Button>
            </div>
          </form>
          <section className="tool-result">
            <p className="eyebrow">
              {result === null
                ? "Make the assumptions visible"
                : calculator
                  ? "Your local result"
                  : "Illustrative result — no external action"}
            </p>
            {result === null ? (
              <>
                <h2>
                  {calculator ? "A number, with context." : "A place to begin."}
                </h2>
                <p>
                  {calculator
                    ? "Complete the inputs to see the result and the exact arithmetic. No account metrics are fetched."
                    : "Fill in your brief to explore a local concept. This uses a deterministic text template and bundled illustration; it does not generate or publish media."}
                </p>
                <Media
                  src="/media/concept-2.svg"
                  alt="Original NicheGen idea illustration"
                />
              </>
            ) : typeof result === "number" ? (
              <>
                <strong>
                  {earnings
                    ? new Intl.NumberFormat("en-US", {
                        style: "currency",
                        currency: "USD",
                      }).format(result)
                    : `${result.toFixed(2)}%`}
                </strong>
                <p>
                  {earnings
                    ? "Estimated earnings under your assumptions, not guaranteed income."
                    : "Engagement rate for the interactions you supplied."}
                </p>
              </>
            ) : (
              <>
                <p className="pre-wrap">{result}</p>
                {t.group === "AI & creation" && (
                  <Media
                    src="/media/concept-3.svg"
                    alt="Bundled illustration accompanying a simulated storyboard"
                  />
                )}
              </>
            )}
            <hr className="divider" />
            {calculator ? (
              <p>
                <b>Formula</b>
                <br />
                {earnings
                  ? "Views × (eligible share ÷ 100) × assumed USD per 1,000 eligible views ÷ 1,000."
                  : `(${t.fields.filter((f) => !["Views", "Followers"].includes(f)).join(" + ")}) ÷ ${denominator} × 100. Unknown observations should not be entered as measured zero.`}
              </p>
            ) : (
              <p>
                <b>What happens next</b>
                <br />
                {t.group === "Accounts"
                  ? "Services are planned. The followers guide is educational and has no followers-sales checkout."
                  : "Real generation and publication remain planned. Use your own or licensed assets when making a draft."}
              </p>
            )}
            <a
              className="text-link"
              href={`${dashboardUrl}/app/${t.destination}`}
            >
              Open the relevant workspace demo <ArrowRight size={15} />
            </a>
          </section>
        </div>
      </div>
    </>
  );
}
