"use client";
import { useState } from "react";
import { PublicHeading } from "../landing/marketing-shell";
import {
  Button,
  Field,
  Input,
  Textarea,
  Alert,
  ArrowRight,
} from "@nichegen/ui";
import { dashboardUrl } from "@nichegen/product-config";
export function CompanyPage({
  kind,
}: {
  kind: "contact" | "affiliates" | "careers";
}) {
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const title =
    kind === "contact"
      ? "Let’s make room for a conversation."
      : kind === "affiliates"
        ? "Good things are worth sharing."
        : "Thoughtful work starts with people.";
  return (
    <>
      <PublicHeading
        label={
          kind === "contact"
            ? "Contact NicheGen"
            : kind === "affiliates"
              ? "Affiliate program · planned"
              : "Careers"
        }
        title={title}
        description={
          kind === "contact"
            ? "Try the local inquiry form or explore the guides. This demo does not send a message."
            : kind === "affiliates"
              ? "Explore a future referral program with transparent reward previews. No live program, rewards or payout terms are promised."
              : "There are no published vacancies in this demo. We will only list genuine, approved roles."
        }
      />
      <div className="public-content narrow">
        {kind === "careers" ? (
          <div className="card">
            <h2>No open roles to share yet.</h2>
            <p className="muted">
              Thanks for taking an interest in what we are building. This page
              is a working informational layout, not an invitation to submit
              personal data for an invented position.
            </p>
            <a className="text-link" href="/contact">
              Explore the contact demo <ArrowRight size={14} />
            </a>
          </div>
        ) : (
          <form
            className="card stack"
            onSubmit={(e) => {
              e.preventDefault();
              setBusy(true);
              setTimeout(() => {
                setBusy(false);
                setDone(true);
              }, 450);
            }}
          >
            <Field label="Name (optional)">
              <Input name="name" autoComplete="name" />
            </Field>
            <Field label="Reply email">
              <Input required type="email" name="email" autoComplete="email" />
            </Field>
            <Field
              label={
                kind === "affiliates"
                  ? "Tell us about your audience"
                  : "Your message"
              }
            >
              <Textarea
                required
                minLength={10}
                maxLength={3000}
                name="message"
              />
            </Field>
            <label className="checkbox">
              <input required type="checkbox" />I understand this is a local
              form preview and no message is sent.
            </label>
            <div className="row">
              <Button type="submit" disabled={busy}>
                {busy ? "Preparing preview…" : "Preview inquiry"}
              </Button>
              <Button
                type="reset"
                variant="secondary"
                onClick={() => setDone(false)}
              >
                Reset
              </Button>
            </div>
            {done && (
              <Alert>
                Your inquiry passed local validation. Nothing was sent or stored
                with a provider.
              </Alert>
            )}
            <p className="note">
              Read the{" "}
              <a href="/privacy" className="text-link">
                privacy draft
              </a>
              . Live contact details and program terms are not configured.
            </p>
            {kind === "affiliates" && (
              <a className="text-link" href={`${dashboardUrl}/app/referrals`}>
                View the referral demo <ArrowRight size={14} />
              </a>
            )}
          </form>
        )}
      </div>
    </>
  );
}
export default function Contact() {
  return <CompanyPage kind="contact" />;
}
