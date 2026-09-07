import { PublicHeading } from "../landing/marketing-shell";
import { Alert } from "@nichegen/ui";
const policies: Record<
  string,
  { title: string; sections: [string, string][] }
> = {
  privacy: {
    title: "Privacy, with clarity.",
    sections: [
      [
        "About this draft",
        "This is a structured NicheGen privacy draft for frontend review. The legal entity, jurisdiction, contact channel and retention periods are not finalized.",
      ],
      [
        "What the local demo stores",
        "Non-sensitive fictional workspace changes, draft text, bookmarks and preferences can be stored in your browser. Passwords, social tokens, provider secrets and uploaded media bytes are not stored in localStorage.",
      ],
      [
        "Uploaded file previews",
        "Selected files use temporary browser object URLs and stay in the local session. No media is uploaded to a service. A later visit may show an expired preview notice.",
      ],
      [
        "Future production data",
        "Production identity, workspace data, authorized social connections and billing require reviewed policies and configured processors before activation. This draft does not claim that those systems are operating.",
      ],
      [
        "Choices and deletion",
        "Use Reset demo data in the developer controls to restore the local baseline. See the data-deletion draft for the intended production request workflow.",
      ],
    ],
  },
  terms: {
    title: "A clear starting point.",
    sections: [
      [
        "Draft service terms",
        "These terms are an unapproved policy layout, not finalized legal advice or production contract. Entity, jurisdiction and contact details remain to be supplied.",
      ],
      [
        "Local review scope",
        "The frontend is provided as a fictional demo. Simulated connection, generation, payment, provisioning and publication do not complete a real external action.",
      ],
      [
        "Your content and references",
        "Use only original or appropriately licensed assets. A saved source reference does not give permission to download and repost third-party media.",
      ],
      [
        "Plans and availability",
        "All prices and allowances are illustrative. No charge is collected. Planned features remain separate from any future plan entitlement, and no guaranteed virality, income or account immunity is offered.",
      ],
      [
        "Cancellation and service changes",
        "The billing page previews cancellation and paid-through dates. Actual cancellation, refunds, annual allowances and fulfillment terms require approved policies before a live offer.",
      ],
    ],
  },
  "data-deletion": {
    title: "Know what happens to your data.",
    sections: [
      [
        "Draft deletion process",
        "This page is an intended process layout. Identity verification, retention periods, legal exceptions and completion times require owner/legal review before production.",
      ],
      [
        "Reset the local demo",
        "Open developer demo controls and confirm Reset demo data. The canonical fictional baseline replaces saved changes. To remove browser data entirely, clear this site’s local storage in your browser.",
      ],
      [
        "References and owned media",
        "A future deletion request must distinguish personal workspace data, shared source references and owned assets referenced by approved posts. Referenced media must be resolved before removal.",
      ],
      [
        "Connections and billing records",
        "Future account disconnection must revoke authorized credentials where supported. Any required billing or audit retention must be described in a reviewed production policy. No live accounts or payments exist in this demo.",
      ],
      [
        "Request channels",
        "No live deletion inbox or request endpoint is configured. Use the contact page to inspect its form layout; it does not send a request.",
      ],
    ],
  },
};
export function PolicyPage({ kind }: { kind: string }) {
  const p = policies[kind];
  return (
    <>
      <PublicHeading
        label={`${kind.replaceAll("-", " ")} · policy draft`}
        title={p.title}
        description="Structured draft content for review. Approval is required before production data collection."
      />
      <div className="public-content narrow">
        <Alert tone="warning">
          Draft · not approved for production. Updated 6 September 2026.
        </Alert>
        {p.sections.map(([h, b], i) => (
          <section className="card" style={{ marginBottom: 18 }} key={h}>
            <h2>
              {i + 1}. {h}
            </h2>
            <p className="muted">{b}</p>
          </section>
        ))}
        <nav className="row" aria-label="Related policies">
          <a className="text-link" href="/privacy">
            Privacy draft
          </a>
          <a className="text-link" href="/terms">
            Terms draft
          </a>
          <a className="text-link" href="/data-deletion">
            Data deletion
          </a>
          <a className="text-link" href="/contact">
            Contact demo
          </a>
        </nav>
      </div>
    </>
  );
}
export default function Privacy() {
  return <PolicyPage kind="privacy" />;
}
