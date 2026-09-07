import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDemo, useWorkspace } from "@nichegen/demo-data/react";
import {
  Logo,
  Button,
  Input,
  Field,
  Select,
  Textarea,
  Alert,
  ArrowRight,
  Check,
} from "@nichegen/ui";
import { niches } from "@nichegen/product-config";
export default function Onboarding() {
  const { act } = useDemo();
  const current = useWorkspace();
  const [form, setForm] = useState({ ...current });
  const [step, setStep] = useState(0);
  const [scan, setScan] = useState("");
  const navigate = useNavigate();
  const set = (key: string, value: string) =>
    setForm({ ...form, [key]: value });
  return (
    <main className="onboarding">
      <Link to="/app">
        <Logo />
      </Link>
      <p className="eyebrow">Your creative space · step {step + 1} of 3</p>
      <h1>
        {
          [
            "Let’s make it feel like you.",
            "A little context goes a long way.",
            "Your first chapter is ready.",
          ][step]
        }
      </h1>
      <p className="muted">
        A few thoughtful details help you explore a more relevant demo.
      </p>
      <div className="onboarding-progress">
        {[0, 1, 2].map((i) => (
          <span key={i} className={i <= step ? "active" : ""} />
        ))}
      </div>
      <form
        className="card stack"
        onSubmit={(e) => {
          e.preventDefault();
          if (step < 2) setStep(step + 1);
          else if (
            act("Workspace setup saved locally.", (s) => {
              const i = s.workspaces.findIndex((w) => w.id === form.id);
              s.workspaces[i] = form;
            })
          )
            navigate("/app");
        }}
      >
        {step === 0 ? (
          <div className="form-grid">
            <Field label="Workspace name">
              <Input
                value={form.name}
                required
                maxLength={80}
                onChange={(e) => set("name", e.target.value)}
              />
            </Field>
            <Field label="Choose a niche">
              <Select
                value={form.niche}
                options={niches}
                onChange={(e) => set("niche", e.target.value)}
              />
            </Field>
            <Field label="Country">
              <Select
                value={form.country}
                options={[
                  "United States",
                  "United Kingdom",
                  "Canada",
                  "Australia",
                  "Bangladesh",
                  "Other",
                ]}
                onChange={(e) => set("country", e.target.value)}
              />
            </Field>
            <Field label="Timezone">
              <Select
                value={form.timezone}
                options={[
                  "America/Los_Angeles",
                  "America/New_York",
                  "Europe/London",
                  "Asia/Dhaka",
                  "Asia/Tokyo",
                  "Australia/Sydney",
                  "UTC",
                ]}
                onChange={(e) => set("timezone", e.target.value)}
              />
            </Field>
            <Field label="Language">
              <Select
                value={form.language}
                options={["English", "Spanish", "French", "Bengali"]}
                onChange={(e) => set("language", e.target.value)}
              />
            </Field>
            <Field label="Your content goal">
              <Input
                value={form.goal}
                required
                onChange={(e) => set("goal", e.target.value)}
              />
            </Field>
          </div>
        ) : step === 1 ? (
          <>
            <Field label="Website (optional)">
              <Input
                type="url"
                value={form.website}
                placeholder="https://example.com"
                onChange={(e) => set("website", e.target.value)}
              />
            </Field>
            <Button
              variant="secondary"
              onClick={() => {
                setScan("Preparing website scan preview…");
                setTimeout(
                  () =>
                    setScan(
                      "Website scan is not connected. Use manual brand details below; your progress is preserved.",
                    ),
                  600,
                );
              }}
            >
              Preview website scan
            </Button>
            {scan && <Alert>{scan}</Alert>}
            <Field label="Describe your product or service">
              <Textarea
                required
                value={form.brand.products}
                onChange={(e) =>
                  setForm({
                    ...form,
                    brand: { ...form.brand, products: e.target.value },
                  })
                }
              />
            </Field>
            <Field label="Who is it for?">
              <Textarea
                required
                value={form.brand.audience}
                onChange={(e) =>
                  setForm({
                    ...form,
                    brand: { ...form.brand, audience: e.target.value },
                  })
                }
              />
            </Field>
          </>
        ) : (
          <>
            <div className="row">
              <span className="avatar">✓</span>
              <h2 style={{ margin: 0 }}>{form.name}</h2>
            </div>
            <p className="muted">
              {form.niche} · {form.country} · {form.timezone} · {form.language}
            </p>
            <p>{form.brand.products}</p>
            <ul className="check-list">
              <li>
                <Check size={15} /> Your original brand context stays in this
                browser.
              </li>
              <li>
                <Check size={15} /> Inspiration and owned assets remain
                separate.
              </li>
              <li>
                <Check size={15} /> Every external action is a simulation.
              </li>
            </ul>
          </>
        )}
        <div className="dialog-actions">
          {step > 0 && (
            <Button variant="secondary" onClick={() => setStep(step - 1)}>
              Back
            </Button>
          )}
          <Button type="submit">
            {step === 2 ? "Enter your workspace" : "Continue"}
            <ArrowRight size={15} />
          </Button>
        </div>
      </form>
    </main>
  );
}
