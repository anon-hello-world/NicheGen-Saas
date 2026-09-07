"use client";
import type {
  CSSProperties,
  ButtonHTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import { useState, useRef } from "react";
import * as RD from "@radix-ui/react-dialog";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  LoaderCircle,
  Search,
  X,
  ImageOff,
  ArrowUpRight,
  Plus,
  ExternalLink,
  TriangleAlert,
  SlidersHorizontal,
  Menu,
  ChevronDown,
  House,
  Zap,
  Compass,
  Workflow,
  Sparkles,
  UsersRound,
  Clapperboard,
  Images,
  CalendarDays,
  ChartNoAxesCombined,
  Flame,
  Gem,
  Gift,
  Palette,
  BookOpen,
  MessageSquare,
  MessagesSquare,
  Settings,
  PanelLeftClose,
  Bell,
  Upload,
  Bookmark,
  MoreHorizontal,
  ShieldCheck,
  LogOut,
  Folder,
  Copy,
  Trash2,
  CheckCircle2,
  Link as LinkIcon,
} from "lucide-react";
export {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  LoaderCircle,
  Search,
  X,
  ArrowUpRight,
  Plus,
  ExternalLink,
  TriangleAlert,
  SlidersHorizontal,
  Menu,
  ChevronDown,
  House,
  Zap,
  Compass,
  Workflow,
  Sparkles,
  UsersRound,
  Clapperboard,
  Images,
  CalendarDays,
  ChartNoAxesCombined,
  Flame,
  Gem,
  Gift,
  Palette,
  BookOpen,
  MessageSquare,
  MessagesSquare,
  Settings,
  PanelLeftClose,
  Bell,
  Upload,
  Bookmark,
  MoreHorizontal,
  ShieldCheck,
  LogOut,
  Folder,
  Copy,
  Trash2,
  CheckCircle2,
  LinkIcon,
};
export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="logo">
      <span className="logo-mark">
        <Sparkles size={19} strokeWidth={2.1} />
      </span>
      {!compact && (
        <>
          niche<span className="logo-light">gen</span>
          <span className="logo-dot">.</span>
        </>
      )}
    </span>
  );
}
export function Button({
  variant = "primary",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger" | "orange";
}) {
  return (
    <button
      type="button"
      className={`btn btn-${variant} ${className}`}
      {...props}
    />
  );
}
export function IconButton({
  label,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) {
  return (
    <Button
      variant="ghost"
      className="icon-button"
      aria-label={label}
      title={label}
      {...props}
    >
      {children}
    </Button>
  );
}
export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input className="input" {...props} />;
}
export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className="input textarea" {...props} />;
}
export function Select({
  options,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & {
  options: (string | { value: string; label: string })[];
}) {
  return (
    <select className="input select" {...props}>
      {options.map((o) => (
        <option
          key={typeof o === "string" ? o : o.value}
          value={typeof o === "string" ? o : o.value}
        >
          {typeof o === "string" ? o : o.label}
        </option>
      ))}
    </select>
  );
}
export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
      {hint && <small>{hint}</small>}
    </label>
  );
}
export function Badge({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: string;
}) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}
export function Status({ value }: { value: string }) {
  const tone =
    /^(published|succeeded|ready|active|connected|approved|enabled|operational)$/i.test(
      value.trim(),
    )
      ? "green"
      : /failed|error|suspended|uncertain|expired/.test(value)
        ? "red"
        : /pending|planned|preparing|scheduled|queued/.test(value)
          ? "orange"
          : "neutral";
  return <Badge tone={tone}>{value}</Badge>;
}
export function PageHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <header className="page-header">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {description && <p className="muted">{description}</p>}
      </div>
      {action && <div className="page-actions">{action}</div>}
    </header>
  );
}
export function EmptyState({
  title = "Nothing here yet",
  description = "Add your first item to get started.",
  action,
}: {
  title?: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <section className="empty-state">
      <span className="empty-icon">
        <Folder size={26} />
      </span>
      <h3>{title}</h3>
      <p>{description}</p>
      {action}
    </section>
  );
}
export function Alert({
  children,
  tone = "info",
}: {
  children: ReactNode;
  tone?: string;
}) {
  return (
    <div
      className={`alert alert-${tone}`}
      role={tone === "error" ? "alert" : "status"}
    >
      <TriangleAlert size={17} />
      <div>{children}</div>
    </div>
  );
}
export function Tabs<T extends string>({
  value,
  onChange,
  items,
}: {
  value: T;
  onChange: (v: T) => void;
  items: readonly T[];
}) {
  return (
    <div className="tabs" role="group" aria-label="View selection">
      {items.map((item) => (
        <button
          type="button"
          key={item}
          aria-pressed={item === value}
          onClick={() => onChange(item)}
          className={item === value ? "active" : ""}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
export function Dialog({
  open,
  onClose,
  title,
  description = "Review and update this local demo record.",
  children,
  wide = false,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  wide?: boolean;
}) {
  const returnFocus = useRef<HTMLElement | null>(null);
  return (
    <RD.Root
      open={open}
      onOpenChange={(v) => {
        if (!v) onClose();
      }}
    >
      <RD.Portal>
        <RD.Overlay className="dialog-overlay" />
        <RD.Content
          className={`dialog ${wide ? "dialog-wide" : ""}`}
          onOpenAutoFocus={() => {
            returnFocus.current = document.activeElement as HTMLElement;
          }}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            returnFocus.current?.focus();
          }}
        >
          <div className="dialog-heading">
            <div>
              <RD.Title>{title}</RD.Title>
              <RD.Description>{description}</RD.Description>
            </div>
            <RD.Close asChild>
              <IconButton label="Close dialog">
                <X size={19} />
              </IconButton>
            </RD.Close>
          </div>
          {children}
        </RD.Content>
      </RD.Portal>
    </RD.Root>
  );
}
export function Confirm({
  title = "Confirm this change",
  message,
  children,
  onConfirm,
}: {
  title?: string;
  message: string;
  children: ReactNode;
  onConfirm: () => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <span onClick={() => setOpen(true)}>{children}</span>
      <Dialog open={open} onClose={() => setOpen(false)} title={title}>
        <p>{message}</p>
        <div className="dialog-actions">
          <Button variant="secondary" onClick={() => setOpen(false)}>
            Keep it
          </Button>
          <Button
            variant="danger"
            onClick={() => {
              onConfirm();
              setOpen(false);
            }}
          >
            Confirm
          </Button>
        </div>
      </Dialog>
    </>
  );
}
export function SearchInput({
  value,
  onChange,
  placeholder = "Search…",
}: {
  value: string;
  onChange: (s: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="search-input">
      <Search size={17} />
      <input
        aria-label={placeholder}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => onChange("")}
        >
          <X size={15} />
        </button>
      )}
    </label>
  );
}
export function StatCard({
  label,
  value,
  detail,
}: {
  label: string;
  value: ReactNode;
  detail?: string;
}) {
  return (
    <div className="stat-card">
      <span>{label}</span>
      <strong>{value}</strong>
      {detail && <small>{detail}</small>}
    </div>
  );
}
export function Pagination({
  page,
  total,
  pageSize,
  onChange,
}: {
  page: number;
  total: number;
  pageSize: number;
  onChange: (p: number) => void;
}) {
  const count = Math.max(1, Math.ceil(total / pageSize));
  return (
    <div className="pagination">
      <small>
        {total
          ? `${(page - 1) * pageSize + 1}–${Math.min(page * pageSize, total)} of ${total}`
          : "0 results"}
      </small>
      <div className="row">
        <IconButton
          label="Previous page"
          disabled={page <= 1}
          onClick={() => onChange(page - 1)}
        >
          <ChevronLeft size={17} />
        </IconButton>
        <span>
          {page} / {count}
        </span>
        <IconButton
          label="Next page"
          disabled={page >= count}
          onClick={() => onChange(page + 1)}
        >
          <ChevronRight size={17} />
        </IconButton>
      </div>
    </div>
  );
}
export function Media({
  src,
  alt,
  className = "",
  style,
}: {
  src: string | null | undefined;
  alt: string;
  className?: string;
  style?: CSSProperties;
}) {
  return src ? (
    <img
      style={style}
      className={`media ${className}`}
      src={src}
      alt={alt}
      loading="lazy"
    />
  ) : (
    <div className={`media media-fallback ${className}`}>
      <ImageOff />
      <span>Preview unavailable</span>
    </div>
  );
}
export function Skeleton() {
  return (
    <div
      className="skeleton-wrap"
      aria-label="Loading demo records"
      role="status"
    >
      {[1, 2, 3].map((i) => (
        <div className="skeleton" key={i} />
      ))}
    </div>
  );
}
export function DataTable<T extends { id: string }>({
  rows,
  columns,
  onRow,
}: {
  rows: T[];
  columns: { label: string; render: (row: T) => ReactNode }[];
  onRow?: (r: T) => void;
}) {
  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.label}>{c.label}</th>
            ))}
            {onRow && (
              <th>
                <span className="sr-only">Details</span>
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              {columns.map((c, i) => (
                <td key={c.label}>
                  {i === 0 && onRow ? (
                    <button className="table-link" onClick={() => onRow(r)}>
                      {c.render(r)}
                    </button>
                  ) : (
                    c.render(r)
                  )}
                </td>
              ))}
              {onRow && (
                <td>
                  <IconButton label="Open record" onClick={() => onRow(r)}>
                    <ArrowUpRight size={16} />
                  </IconButton>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length === 0 && (
        <EmptyState
          title="No matching records"
          description="Try clearing your filters or create a new record."
        />
      )}
    </div>
  );
}
export function Chart({
  values = [22, 38, 32, 51, 42, 63, 76],
  label = "Synthetic activity over seven days",
}: {
  values?: number[];
  label?: string;
}) {
  const max = Math.max(...values, 1);
  return (
    <div className="chart" role="img" aria-label={label}>
      {values.map((v, i) => (
        <div key={i} className="chart-column">
          <div
            style={{ height: `${Math.max(2, (v / max) * 100)}%` }}
            title={String(v)}
          />
          <small>{["M", "T", "W", "T", "F", "S", "S"][i % 7]}</small>
        </div>
      ))}
    </div>
  );
}
export async function copyText(text: string, notify: (m: string) => void) {
  try {
    await navigator.clipboard.writeText(text);
    notify("Copied to clipboard.");
  } catch {
    notify("Clipboard unavailable. Select and copy the visible text.");
  }
}
export function downloadText(
  filename: string,
  text: string,
  mime = "text/plain",
) {
  const url = URL.createObjectURL(new Blob([text], { type: mime }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export { PlanComparison } from "./plan-comparison";
