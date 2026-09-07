"use client";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  initialState,
  readDemo,
  serializeDemo,
  STORAGE_KEY,
  type DemoState,
} from "./index";
interface Store {
  data: DemoState;
  ready: boolean;
  act: (message: string, fn: (draft: DemoState) => void) => boolean;
  reset: () => void;
  toast: string;
  notify: (message: string) => void;
  dismiss: () => void;
}
const Context = createContext<Store | null>(null);
export function DemoProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<DemoState>(initialState);
  const ref = useRef(data);
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState("");
  useEffect(() => {
    let loaded = initialState();
    try {
      loaded = readDemo(localStorage.getItem(STORAGE_KEY));
    } catch {
      /* Continue with the in-memory demo when storage is unavailable. */
    }
    ref.current = loaded;
    setData(loaded);
    setReady(true);
    const sync = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        const d = readDemo(e.newValue);
        ref.current = d;
        setData(d);
      }
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  const notify = useCallback((message: string) => setToast(message), []);
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 5500);
    return () => clearTimeout(timer);
  }, [toast]);
  const commit = useCallback((d: DemoState) => {
    ref.current = d;
    setData(d);
    try {
      localStorage.setItem(STORAGE_KEY, serializeDemo(d));
    } catch {
      setToast(
        "Browser storage is full or unavailable. Changes remain in this tab; reset to recover.",
      );
    }
  }, []);
  const act = useCallback(
    (message: string, fn: (draft: DemoState) => void) => {
      try {
        const d = structuredClone(ref.current);
        fn(d);
        commit(d);
        if (message) notify(message);
        return true;
      } catch (e) {
        notify(
          e instanceof Error
            ? e.message
            : "That demo change could not be saved.",
        );
        return false;
      }
    },
    [commit, notify],
  );
  const reset = useCallback(() => {
    ref.current.assets.forEach((a) => {
      if (a.sessionOnly && a.src) URL.revokeObjectURL(a.src);
    });
    commit(initialState());
    notify("Demo reset. The original fictional workspace is restored.");
  }, [commit, notify]);
  return (
    <Context.Provider
      value={{
        data,
        ready,
        act,
        reset,
        toast,
        notify,
        dismiss: () => setToast(""),
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function useDemo() {
  const c = useContext(Context);
  if (!c) throw Error("DemoProvider is required.");
  return c;
}
export function useWorkspace() {
  const { data } = useDemo();
  return (
    data.workspaces.find((w) => w.id === data.workspaceId) ?? data.workspaces[0]
  );
}
export function canEdit(data: DemoState) {
  return (
    data.preferences.maintenance !== "read-only preview" &&
    data.workspaces.find((w) => w.id === data.workspaceId)?.status ===
      "active" &&
    data.role !== "viewer" &&
    data.members.find(
      (u) => u.workspaceId === data.workspaceId && u.role === "owner",
    )?.status !== "suspended"
  );
}
export function canManage(data: DemoState) {
  return canEdit(data) && ["owner", "admin"].includes(data.role);
}

export function canPublish(data: DemoState) {
  return canEdit(data) && (data.role !== "editor" || data.publishingPermission);
}
