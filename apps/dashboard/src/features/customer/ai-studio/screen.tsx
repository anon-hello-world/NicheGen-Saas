import { useState } from "react";
import { useDemo, canEdit } from "@nichegen/demo-data/react";
import { nextId } from "@nichegen/demo-data";
import {
  PageHeader,
  Tabs,
  Field,
  Textarea,
  Input,
  Select,
  Button,
  Media,
  Badge,
  Status,
  Alert,
  DataTable,
  Dialog,
} from "@nichegen/ui";
import AssetPicker from "../editor-controls/asset-picker";
import { reserveJob, finishJob } from "../../../shared/ai-jobs/job-contract";
export default function AIStudio() {
  const { data, act } = useDemo();
  const [tab, setTab] = useState("Image");
  const [prompt, setPrompt] = useState(
    "A calm, editorial workspace with room for a fresh idea.",
  );
  const [refs, setRefs] = useState<string[]>([]);
  const [model, setModel] = useState("Studio preview");
  const [ratio, setRatio] = useState("9:16");
  const [duration, setDuration] = useState("5");
  const [outcome, setOutcome] = useState("success");
  const [selected, setSelected] = useState("");
  const [strength, setStrength] = useState("50");
  const quote =
    tab === "Image" ? 12 : tab === "Edit" ? 8 : Number(duration) * 4;
  const jobs = data.jobs.filter(
    (j) => j.workspaceId === data.workspaceId && j.kind === "generation",
  );
  const job = data.jobs.find((j) => j.id === selected);
  const simulate = () => {
    let id = "";
    if (!prompt.trim()) {
      act("", () => {
        throw Error("Write a prompt first.");
      });
      return;
    }
    if (tab !== "Image" && !refs.length) {
      act("", () => {
        throw Error("Choose a permitted reference for editing or animation.");
      });
      return;
    }
    if (
      act("Quote reserved. This is a local job simulation.", (s) => {
        id = reserveJob(s, {
          title: `${tab} · ${prompt.slice(0, 35)}`,
          kind: "generation",
          prompt: `${prompt}\nReferences: ${refs.join(", ")}\nRatio: ${ratio}; strength: ${strength}`,
          model,
          quote,
        });
      })
    ) {
      setSelected(id);
      setTimeout(
        () =>
          act("", (s) => {
            const j = s.jobs.find((j) => j.id === id);
            if (j && j.status === "queued") j.status = "running";
          }),
        350,
      );
      setTimeout(
        () =>
          act("Simulation finished. No media provider was contacted.", (s) =>
            finishJob(s, id, outcome === "success" ? "success" : "failure"),
          ),
        1000,
      );
    }
  };
  return (
    <>
      <PageHeader
        eyebrow="AI STUDIO · EXPLORE WHAT’S POSSIBLE"
        title="A little imagination. A clear direction."
        description="Try prompts, references and settings. Every output is a bundled illustration or a simulated state."
      />
      <Tabs
        value={tab}
        onChange={setTab}
        items={["Image", "Animation", "Edit"]}
      />
      <div className="editor-layout" style={{ marginTop: 24 }}>
        <section className="card stack">
          <Field
            label={
              tab === "Edit"
                ? "Describe your edit"
                : tab === "Animation"
                  ? "Describe the motion"
                  : "Your image prompt"
            }
          >
            <Textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
          </Field>
          <AssetPicker
            selected={refs}
            onChange={setRefs}
            label={
              tab === "Image"
                ? "Optional permitted references"
                : "Required source reference"
            }
          />
          <div className="form-grid">
            <Field label="Model (not integrated)">
              <Select
                value={model}
                options={[
                  "Studio preview",
                  "Editorial preview",
                  "Motion preview",
                ]}
                onChange={(e) => setModel(e.target.value)}
              />
            </Field>
            <Field label="Aspect ratio">
              <Select
                value={ratio}
                options={["9:16", "1:1", "16:9"]}
                onChange={(e) => setRatio(e.target.value)}
              />
            </Field>
            {tab === "Animation" && (
              <Field label="Duration in seconds">
                <Select
                  value={duration}
                  options={["5", "10", "15"]}
                  onChange={(e) => setDuration(e.target.value)}
                />
              </Field>
            )}
            {tab === "Edit" && (
              <Field label="Edit strength (%)">
                <Input
                  type="range"
                  min={0}
                  max={100}
                  value={strength}
                  onChange={(e) => setStrength(e.target.value)}
                />
                <small>{strength}%</small>
              </Field>
            )}
            <Field label="Demo outcome">
              <Select
                value={outcome}
                options={["success", "failure"]}
                onChange={(e) => setOutcome(e.target.value)}
              />
            </Field>
          </div>
          <div className="between">
            <div>
              <small>Illustrative quote</small>
              <h3>{quote} credits</h3>
            </div>
            <Button onClick={simulate} disabled={!canEdit(data)}>
              Simulate {tab.toLowerCase()}
            </Button>
          </div>
          <Alert>
            Quotes reserve demo credits. Failure or cancellation releases the
            reservation; a successful preview settles it once.
          </Alert>
        </section>
        <section className="card">
          <div className="between">
            <h3>
              {tab === "Edit" ? "Before / after preview" : "Output preview"}
            </h3>
            <Badge tone="orange">Simulation</Badge>
          </div>
          {tab === "Edit" && refs[0] && (
            <>
              <small>Before · selected reference</small>
              <Media
                src={data.assets.find((a) => a.id === refs[0])?.poster}
                alt="Source reference before edit"
                className="detail-image"
              />
            </>
          )}
          <Media
            src={
              job?.status === "succeeded" ? job.output : "/media/concept-4.svg"
            }
            alt="Bundled illustration used for the simulated output"
            className="detail-image"
          />
          <p className="note">
            {tab === "Animation"
              ? "Illustrated motion concept, not a rendered or downloadable video."
              : "Original bundled sample artwork, not generated by a provider."}
          </p>
          {job && <Status value={job.status} />}
        </section>
      </div>
      <div className="section-title">
        <h2>Your job history</h2>
        <span className="note">All records are local simulations</span>
      </div>
      <DataTable
        rows={jobs}
        onRow={(j) => setSelected(j.id)}
        columns={[
          { label: "Job", render: (j) => j.title },
          { label: "Model", render: (j) => j.model },
          {
            label: "Quote / cost",
            render: (j) => `${j.quote} / ${j.cost} credits`,
          },
          { label: "Status", render: (j) => <Status value={j.status} /> },
        ]}
      />
      <Dialog
        open={Boolean(job)}
        onClose={() => setSelected("")}
        title={job?.title ?? "Job details"}
      >
        {job && (
          <div className="stack">
            <Status value={job.status} />
            <p className="pre-wrap">{job.prompt}</p>
            <p className="note">
              Quote {job.quote} · cost {job.cost} · {job.attempts} attempt(s)
              <br />
              Provider cost is preserved independently from credit release.
            </p>
            {job.error && <Alert tone="error">{job.error}</Alert>}
            {job.status === "succeeded" && (
              <>
                <Media
                  src={job.output}
                  alt="Original illustration used for this simulated output"
                  className="detail-image"
                />
                <Button
                  disabled={!canEdit(data)}
                  onClick={() =>
                    act("Bundled demo output saved to your Library.", (s) => {
                      if (s.assets.some((a) => a.tags === `job:${job.id}`))
                        throw Error("This output is already in your Library.");
                      s.assets.unshift({
                        id: nextId(s, "asset"),
                        workspaceId: job.workspaceId,
                        title: job.title,
                        kind: "image",
                        origin: "generated",
                        src: job.output,
                        poster: job.output,
                        mime: "image/svg+xml",
                        bytes: 4200,
                        width: 600,
                        height: 780,
                        duration: null,
                        license:
                          "Original bundled demo illustration · not AI-generated",
                        tags: `job:${job.id}`,
                        status: "ready",
                      });
                    })
                  }
                >
                  Save demo output to Library
                </Button>
              </>
            )}
            {["queued", "running"].includes(job.status) && (
              <Button
                variant="secondary"
                disabled={!canEdit(data)}
                onClick={() =>
                  act("Job canceled; reservation released locally.", (s) =>
                    finishJob(s, job.id, "canceled"),
                  )
                }
              >
                Cancel simulation
              </Button>
            )}
          </div>
        )}
      </Dialog>
    </>
  );
}
