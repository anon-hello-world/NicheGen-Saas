import { useState } from "react";
import { useDemo, useWorkspace, canManage } from "@nichegen/demo-data/react";
import {
  PageHeader,
  Field,
  Input,
  Textarea,
  Select,
  Button,
  Alert,
} from "@nichegen/ui";
export default function Brand() {
  const { data, act, notify } = useDemo();
  const w = useWorkspace();
  const [draft, setDraft] = useState({ ...w.brand });
  const [language, setLanguage] = useState(w.language);
  return (
    <>
      <PageHeader
        eyebrow="BRAND WORKSPACE"
        title="A voice that feels like you."
        description="Give every idea a clear starting point. These approved facts also inform your Blitz suggestions."
      />
      <form
        className="stack"
        onSubmit={(e) => {
          e.preventDefault();
          act("Brand context saved.", (s) => {
            const x = s.workspaces.find((x) => x.id === w.id)!;
            x.brand = draft;
            x.language = language;
          });
        }}
      >
        <fieldset disabled={!canManage(data)}>
          <div className="grid-2">
            <section className="card stack">
              <h2>The essentials</h2>
              {[
                ["products", "Products and services"],
                ["audience", "Audience"],
                ["tone", "Tone of voice"],
                ["claims", "Approved claims"],
              ].map(([key, label]) => (
                <Field key={key} label={label}>
                  <Textarea
                    required
                    value={draft[key]}
                    onChange={(e) =>
                      setDraft({ ...draft, [key]: e.target.value })
                    }
                  />
                </Field>
              ))}
            </section>
            <section className="card stack">
              <h2>Your creative direction</h2>
              <Field label="Language">
                <Select
                  value={language}
                  options={["English", "Spanish", "French"]}
                  onChange={(e) => setLanguage(e.target.value)}
                />
              </Field>
              <Field label="Brand accent color">
                <Input
                  type="color"
                  value={draft.colors}
                  onChange={(e) =>
                    setDraft({ ...draft, colors: e.target.value })
                  }
                />
              </Field>
              <Field label="Logo asset">
                <Select
                  options={[
                    { value: "", label: "No logo" },
                    ...data.assets
                      .filter(
                        (a) => a.workspaceId === w.id && a.kind === "image",
                      )
                      .map((a) => ({ value: a.id, label: a.title })),
                  ]}
                  value={draft.logo}
                  onChange={(e) => setDraft({ ...draft, logo: e.target.value })}
                />
              </Field>
              <Field label="Claims and topics to exclude">
                <Textarea
                  value={draft.exclusions}
                  onChange={(e) =>
                    setDraft({ ...draft, exclusions: e.target.value })
                  }
                />
              </Field>
              <Field label="Content angles">
                <Textarea
                  value={draft.angles}
                  onChange={(e) =>
                    setDraft({ ...draft, angles: e.target.value })
                  }
                />
              </Field>
              <p className="note">
                Niche: {w.niche} · Goal: {w.goal}. Edit workspace facts in
                Settings.
              </p>
            </section>
          </div>
          <div className="row" style={{ marginTop: 20 }}>
            <Button type="submit">Save brand context</Button>
            <Button
              variant="secondary"
              onClick={() => {
                setDraft({ ...w.brand });
                setLanguage(w.language);
                notify("Restored the last saved brand context.");
              }}
            >
              Revert changes
            </Button>
          </div>
        </fieldset>
      </form>
      <Alert>
        Website extraction is planned. Manually review every fact and claim; a
        website URL does not grant permission to reuse its content.
      </Alert>
    </>
  );
}
