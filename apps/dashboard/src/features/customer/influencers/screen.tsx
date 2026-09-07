import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useDemo, canEdit } from "@nichegen/demo-data/react";
import { nextId, type Influencer } from "@nichegen/demo-data";
import {
  PageHeader,
  Button,
  Plus,
  SearchInput,
  Select,
  Media,
  Status,
  Badge,
  Dialog,
  Field,
  Input,
  Textarea,
  Confirm,
  EmptyState,
} from "@nichegen/ui";
export default function Influencers() {
  const { data, act } = useDemo();
  const { id } = useParams();
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("All states");
  const [form, setForm] = useState<Influencer | null>(null);
  const [variation, setVariation] = useState(0);
  const selected = data.influencers.find(
    (i) => i.id === id && i.workspaceId === data.workspaceId,
  );
  const rows = data.influencers.filter(
    (i) =>
      i.workspaceId === data.workspaceId &&
      !i.archived &&
      i.title.toLowerCase().includes(q.toLowerCase()) &&
      (status === "All states" || i.status === status),
  );
  const create = () =>
    setForm({
      id: "",
      workspaceId: data.workspaceId,
      title: "",
      appearance: "",
      reference: "/media/concept-5.svg",
      status: "preparing",
      variations: ["/media/concept-5.svg", "/media/concept-6.svg"],
      angles: "",
      accountIds: [],
      contentIds: [],
      archived: false,
    });
  return (
    <>
      <PageHeader
        eyebrow="INFLUENCERS · CONSISTENT CREATIVE REFERENCES"
        title={
          selected ? selected.title : "Give your brand a familiar presence."
        }
        description="Explore fictional character concepts and permitted consistency references. No real likeness or media is generated."
        action={
          <Button onClick={create} disabled={!canEdit(data)}>
            <Plus size={14} /> Create character
          </Button>
        }
      />
      {selected ? (
        <>
          <Link to="/app/influencers" className="text-link">
            ← All characters
          </Link>
          <div className="split-panel" style={{ marginTop: 20 }}>
            <div>
              <Media
                src={
                  selected.variations[variation % selected.variations.length] ||
                  selected.reference
                }
                alt={`${selected.title} abstract character reference`}
                className="detail-image"
              />
              <div className="row" style={{ marginTop: 12 }}>
                {selected.variations.map((_, i) => (
                  <Button
                    variant="secondary"
                    key={i}
                    onClick={() => setVariation(i)}
                  >
                    Variation {i + 1}
                  </Button>
                ))}
              </div>
            </div>
            <div className="card stack">
              <Status value={selected.status} />
              <p>{selected.appearance}</p>
              <h3>Consistency references</h3>
              <p className="note">
                Abstract bundled illustrations, approved for demo use. Real
                portrait generation and permitted reference policies remain
                pending.
              </p>
              <h3>Content angles</h3>
              <p>
                {selected.angles || "Add an angle when editing this character."}
              </p>
              <div className="row">
                <Button
                  disabled={!canEdit(data)}
                  onClick={() => setForm(structuredClone(selected))}
                >
                  Edit character
                </Button>
                <Button
                  variant="secondary"
                  disabled={!canEdit(data)}
                  onClick={() =>
                    act("Character preparation simulated.", (s) => {
                      s.influencers.find((i) => i.id === selected.id)!.status =
                        "ready";
                    })
                  }
                >
                  Simulate preparation
                </Button>
                <Confirm
                  title="Archive this character?"
                  message="The character is hidden from new selection. Existing content references are preserved."
                  onConfirm={() => {
                    if (
                      act("Character archived.", (s) => {
                        s.influencers.find(
                          (i) => i.id === selected.id,
                        )!.archived = true;
                      })
                    )
                      navigate("/app/influencers");
                  }}
                >
                  <Button variant="ghost" disabled={!canEdit(data)}>
                    Archive
                  </Button>
                </Confirm>
              </div>
              <h3>Linked content</h3>
              {selected.contentIds.map((id) => (
                <Link key={id} to={`/app/content/${id}`} className="text-link">
                  {data.content.find((c) => c.id === id)?.title ??
                    "Content unavailable"}{" "}
                  →
                </Link>
              ))}
              <h3>Related accounts</h3>
              {selected.accountIds.map((id) => (
                <Link
                  key={id}
                  to="/app/settings/connections"
                  className="text-link"
                >
                  {data.connections.find((a) => a.id === id)?.platform} · demo
                  connection →
                </Link>
              ))}
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="toolbar">
            <SearchInput
              value={q}
              onChange={setQ}
              placeholder="Search characters…"
            />
            <Select
              aria-label="Character state"
              options={["All states", "preparing", "ready", "failed"]}
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            />
          </div>
          <div className="media-grid">
            {rows.map((i) => (
              <Link
                to={`/app/influencers/${i.id}`}
                key={i.id}
                className="media-card influencer-card"
              >
                <Media
                  src={i.reference}
                  alt={`${i.title} original abstract reference`}
                />
                <div className="media-card-body">
                  <Status value={i.status} />
                  <h3>{i.title}</h3>
                  <small>{i.appearance}</small>
                </div>
              </Link>
            ))}
          </div>
          {!rows.length && (
            <EmptyState
              title="Your first character starts with a brief"
              description="Add a permitted reference and appearance direction, or clear filters."
            />
          )}
        </>
      )}
      <Dialog
        open={Boolean(form)}
        onClose={() => setForm(null)}
        title={form?.id ? "Edit character" : "Create a character concept"}
      >
        {form && (
          <form
            className="stack"
            onSubmit={(e) => {
              e.preventDefault();
              act("Character concept saved locally.", (s) => {
                const row = { ...form, id: form.id || nextId(s, "influencer") };
                const i = s.influencers.findIndex((x) => x.id === row.id);
                if (i < 0) s.influencers.push(row);
                else s.influencers[i] = row;
                setForm(null);
                navigate(`/app/influencers/${row.id}`);
              });
            }}
          >
            <Field label="Character name">
              <Input
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </Field>
            <Field label="Appearance direction">
              <Textarea
                required
                value={form.appearance}
                onChange={(e) =>
                  setForm({ ...form, appearance: e.target.value })
                }
              />
            </Field>
            <Field label="Permitted base reference">
              <Select
                value={form.reference}
                options={data.records["base-characters"]
                  .filter((r) => r.status === "visible")
                  .map((r) => ({
                    value: r.image!,
                    label: r.title + " · original illustration",
                  }))}
                onChange={(e) =>
                  setForm({
                    ...form,
                    reference: e.target.value,
                    variations: [e.target.value, "/media/concept-6.svg"],
                  })
                }
              />
            </Field>
            <Field label="Content angles">
              <Textarea
                value={form.angles}
                onChange={(e) => setForm({ ...form, angles: e.target.value })}
              />
            </Field>
            <Field label="Preparation state preview">
              <Select
                value={form.status}
                options={["preparing", "ready", "failed"]}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
              />
            </Field>
            <h3>Related accounts</h3>
            {data.connections
              .filter((a) => a.workspaceId === data.workspaceId)
              .map((a) => (
                <label key={a.id} className="checkbox">
                  <input
                    type="checkbox"
                    checked={form.accountIds.includes(a.id)}
                    onChange={() =>
                      setForm({
                        ...form,
                        accountIds: form.accountIds.includes(a.id)
                          ? form.accountIds.filter((id) => id !== a.id)
                          : [...form.accountIds, a.id],
                      })
                    }
                  />
                  {a.platform}
                </label>
              ))}
            <Badge tone="orange">Concept only · no generated likeness</Badge>
            <Button type="submit" disabled={!canEdit(data)}>
              Save character concept
            </Button>
          </form>
        )}
      </Dialog>
    </>
  );
}
