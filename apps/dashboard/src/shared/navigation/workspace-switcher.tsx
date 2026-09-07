import { useDemo } from "@nichegen/demo-data/react";
export default function WorkspaceSwitcher({
  mobile = false,
}: {
  mobile?: boolean;
}) {
  const { data, act } = useDemo();
  const id = mobile ? "mobile-workspace" : "workspace";
  return (
    <>
      <label className="sr-only" htmlFor={id}>
        Switch workspace
      </label>
      <select
        id={id}
        value={data.workspaceId}
        onChange={(e) =>
          act("Workspace changed.", (s) => {
            s.workspaceId = e.target.value;
          })
        }
      >
        {data.workspaces.map((w) => (
          <option key={w.id} value={w.id}>
            {w.name}
          </option>
        ))}
      </select>
    </>
  );
}
