import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useDemo, useWorkspace } from "@nichegen/demo-data/react";
import { scheduleContent } from "@nichegen/demo-data";
import {
  Dialog,
  Field,
  Input,
  Select,
  Button,
  Badge,
  Alert,
  Media,
  Check,
} from "@nichegen/ui";
export default function PublishingReview({
  contentId,
  open,
  onClose,
}: {
  contentId: string;
  open: boolean;
  onClose: () => void;
}) {
  const { data, act } = useDemo();
  const w = useWorkspace();
  const [params] = useSearchParams();
  const [ids, setIds] = useState<string[]>([]);
  const [time, setTime] = useState(
    `${params.get("date") ?? "2026-09-08"}T09:00`,
  );
  const [timezone, setTimezone] = useState(w.timezone);
  const [settings, setSettings] = useState<Record<string, string>>({
    placement: "Reel",
    tiktokPrivacy: "public",
    youtubePrivacy: "private",
    audience: "Not made for kids",
    comments: "off",
    title: "",
    disclosure: "Original content",
    consent: "",
  });
  const [approved, setApproved] = useState(false);
  const c = data.content.find(
    (c) => c.id === contentId && c.workspaceId === w.id,
  );
  const connections = data.connections.filter((a) => a.workspaceId === w.id);
  const selected = connections.filter((a) => ids.includes(a.id));
  const set = (k: string, v: string) => {
    setSettings({ ...settings, [k]: v });
    setApproved(false);
  };
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Give your content a thoughtful review."
      description="Local scheduling preview. No publishing worker, OAuth or social API is connected."
      wide
    >
      {!c ? (
        <Alert tone="error">
          Save your draft first, then review its exact revision.
        </Alert>
      ) : (
        <div className="split-panel">
          <div>
            <Media
              src={data.assets.find((a) => a.id === c.assetIds[0])?.poster}
              alt={c.title}
              className="detail-image"
            />
            <div className="card" style={{ marginTop: 16 }}>
              <Badge>Revision {c.revision}</Badge>
              <h3 style={{ marginTop: 12 }}>{c.title}</h3>
              <p className="pre-wrap">{c.caption || "No caption entered."}</p>
              <small>
                {c.assetIds.length} original/licensed asset references
              </small>
            </div>
          </div>
          <div className="stack">
            <h3>Choose each destination</h3>
            {connections.map((a) => (
              <label
                className="checkbox card"
                style={{ padding: 13 }}
                key={a.id}
              >
                <input
                  type="checkbox"
                  disabled={a.status !== "connected" || !a.eligible}
                  checked={ids.includes(a.id)}
                  onChange={() => {
                    setIds(
                      ids.includes(a.id)
                        ? ids.filter((id) => id !== a.id)
                        : [...ids, a.id],
                    );
                    setApproved(false);
                  }}
                />
                <span>
                  <b>{a.platform}</b> {a.name}
                  <small style={{ display: "block" }}>
                    Demo {a.status} ·{" "}
                    {a.eligible
                      ? "eligible preview"
                      : "connection review required"}
                  </small>
                </span>
              </label>
            ))}
            <Link
              to="/app/settings/connections"
              className="text-link"
              onClick={onClose}
            >
              Review account eligibility and scopes →
            </Link>
            {selected.some((a) => a.platform === "Instagram") && (
              <Field label="Instagram placement">
                <Select
                  value={settings.placement}
                  options={["Reel", "Feed", "Carousel"]}
                  onChange={(e) => set("placement", e.target.value)}
                />
              </Field>
            )}
            {selected.some((a) => a.platform === "TikTok") && (
              <>
                <Field label="TikTok privacy preview">
                  <Select
                    value={settings.tiktokPrivacy}
                    options={["public", "friends", "private"]}
                    onChange={(e) => set("tiktokPrivacy", e.target.value)}
                  />
                </Field>
                <Field label="TikTok disclosure">
                  <Select
                    value={settings.disclosure}
                    options={[
                      "Original content",
                      "Brand promotion",
                      "AI-generated content disclosure",
                    ]}
                    onChange={(e) => set("disclosure", e.target.value)}
                  />
                </Field>
                <label className="checkbox">
                  <input
                    type="checkbox"
                    checked={settings.comments === "on"}
                    onChange={(e) =>
                      set("comments", e.target.checked ? "on" : "off")
                    }
                  />
                  Allow comments (preview)
                </label>
              </>
            )}
            {selected.some((a) => a.platform === "YouTube") && (
              <>
                <Field label="YouTube title">
                  <Input
                    required
                    maxLength={100}
                    value={settings.title}
                    onChange={(e) => set("title", e.target.value)}
                  />
                </Field>
                <Field label="YouTube visibility">
                  <Select
                    value={settings.youtubePrivacy}
                    options={["private", "unlisted", "public"]}
                    onChange={(e) => set("youtubePrivacy", e.target.value)}
                  />
                </Field>
                <Field label="Audience declaration">
                  <Select
                    value={settings.audience ?? "Not made for kids"}
                    options={["Not made for kids", "Made for kids"]}
                    onChange={(e) => set("audience", e.target.value)}
                  />
                </Field>
              </>
            )}
            <div className="form-grid">
              <Field label="Local date and time">
                <Input
                  type="datetime-local"
                  value={time}
                  onChange={(e) => {
                    setTime(e.target.value);
                    setApproved(false);
                  }}
                />
              </Field>
              <Field label="Timezone">
                <Select
                  value={timezone}
                  options={[
                    "America/Los_Angeles",
                    "America/New_York",
                    "Europe/London",
                    "Asia/Dhaka",
                    "Asia/Tokyo",
                    "Australia/Sydney",
                    "UTC",
                  ]}
                  onChange={(e) => {
                    setTimezone(e.target.value);
                    setApproved(false);
                  }}
                />
              </Field>
            </div>
            <label className="checkbox">
              <input
                type="checkbox"
                checked={approved}
                onChange={(e) => setApproved(e.target.checked)}
              />
              I approve revision {c.revision}, its original/licensed media, and
              the settings for each selected demo destination.
            </label>
            <p className="note">
              UTC is stored with this IANA timezone. Past, conflicting and
              ambiguous/skipped daylight-saving times are rejected. Platform
              field examples are illustrative and require current documentation
              for live integration.
            </p>
            <div className="row">
              <Button
                disabled={!approved}
                onClick={() => {
                  if (
                    selected.some((a) => a.platform === "YouTube") &&
                    !settings.title.trim()
                  ) {
                    act("", () => {
                      throw Error("Add a YouTube title.");
                    });
                    return;
                  }
                  if (
                    act(
                      "Added to Calendar, Content and Home locally. Nothing was published.",
                      (s) =>
                        scheduleContent(s, c.id, ids, time, timezone, {
                          ...settings,
                          consent: "approved",
                        }),
                    )
                  )
                    onClose();
                }}
              >
                <Check size={15} /> Preview schedule
              </Button>
              <Button
                variant="secondary"
                disabled
                title="No live publishing integration is configured"
              >
                Publish live unavailable
              </Button>
            </div>
          </div>
        </div>
      )}
    </Dialog>
  );
}
