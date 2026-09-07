import { useState } from "react";
import { useDemo, canEdit } from "@nichegen/demo-data/react";
import { nextId } from "@nichegen/demo-data";
import {
  Dialog,
  Button,
  Field,
  Input,
  Confirm,
  EmptyState,
  Badge,
} from "@nichegen/ui";
export default function Collections({
  open,
  onClose,
  trendId,
}: {
  open: boolean;
  onClose: () => void;
  trendId?: string;
}) {
  const { data, act } = useDemo();
  const [title, setTitle] = useState("");
  const rows = data.collections.filter(
    (c) => c.workspaceId === data.workspaceId,
  );
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={trendId ? "Save to a collection" : "Your collections"}
      description="Workspace-private ideas and notes; source references stay separate from owned media."
    >
      <div className="stack">
        <form
          className="row"
          onSubmit={(e) => {
            e.preventDefault();
            if (
              act("Collection created.", (s) => {
                s.collections.push({
                  id: nextId(s, "collection"),
                  workspaceId: s.workspaceId,
                  title: title.trim(),
                  trendIds: trendId ? [trendId] : [],
                });
                if (
                  trendId &&
                  !s.bookmarks.some(
                    (b) =>
                      b.workspaceId === s.workspaceId && b.trendId === trendId,
                  )
                )
                  s.bookmarks.push({ workspaceId: s.workspaceId, trendId });
              })
            )
              setTitle("");
          }}
        >
          <Field label="New collection name">
            <Input
              required
              maxLength={80}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </Field>
          <Button type="submit" disabled={!canEdit(data)}>
            Create collection
          </Button>
        </form>
        {rows.map((c) => (
          <div className="card stack" key={c.id}>
            <div className="between">
              <Field label="Collection name">
                <Input
                  defaultValue={c.title}
                  disabled={!canEdit(data)}
                  onBlur={(e) => {
                    const value = e.target.value.trim();
                    if (value && value !== c.title)
                      act("Collection renamed.", (s) => {
                        s.collections.find((x) => x.id === c.id)!.title = value;
                      });
                    else if (!value) e.target.value = c.title;
                  }}
                />
              </Field>
              <Badge>{c.trendIds.length} saved</Badge>
            </div>
            <div className="row">
              {trendId && (
                <Button
                  variant="secondary"
                  disabled={!canEdit(data)}
                  onClick={() =>
                    act("Collection updated.", (s) => {
                      const x = s.collections.find((x) => x.id === c.id)!;
                      x.trendIds = x.trendIds.includes(trendId)
                        ? x.trendIds.filter((id) => id !== trendId)
                        : [...x.trendIds, trendId];
                      if (
                        !s.bookmarks.some(
                          (b) =>
                            b.workspaceId === s.workspaceId &&
                            b.trendId === trendId,
                        )
                      )
                        s.bookmarks.push({
                          workspaceId: s.workspaceId,
                          trendId,
                        });
                    })
                  }
                >
                  {c.trendIds.includes(trendId)
                    ? "Remove reference"
                    : "Add reference"}
                </Button>
              )}
              <Confirm
                title="Delete collection?"
                message="This removes the collection only. Saved references and original source records are preserved."
                onConfirm={() =>
                  act("Collection deleted.", (s) => {
                    s.collections = s.collections.filter((x) => x.id !== c.id);
                  })
                }
              >
                <Button variant="ghost" disabled={!canEdit(data)}>
                  Delete collection
                </Button>
              </Confirm>
            </div>
            {!trendId &&
              c.trendIds.map((id) => (
                <div className="between" key={id}>
                  <small>
                    {data.trends.find((t) => t.id === id)?.title ??
                      "Source unavailable"}
                  </small>
                  <Button
                    variant="ghost"
                    disabled={!canEdit(data)}
                    onClick={() =>
                      act("Reference removed from collection.", (s) => {
                        const row = s.collections.find((x) => x.id === c.id)!;
                        row.trendIds = row.trendIds.filter((t) => t !== id);
                      })
                    }
                  >
                    Remove
                  </Button>
                </div>
              ))}
          </div>
        ))}
        {!rows.length && (
          <EmptyState
            title="Your ideas can have a home"
            description="Create a collection for a theme, campaign or fresh direction."
          />
        )}
      </div>
    </Dialog>
  );
}
