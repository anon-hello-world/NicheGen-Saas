import WorkspaceSwitcher from "./workspace-switcher";
import { Fragment, useState } from "react";
import { NavLink, Outlet, useLocation, Link } from "react-router-dom";
import { useDemo, useWorkspace } from "@nichegen/demo-data/react";
import {
  type Role,
  type ViewState,
  type PostStatus,
  setPostStatus,
} from "@nichegen/demo-data";
import {
  customerNav,
  adminNav,
  plans,
  marketingUrl,
  plannedModules,
} from "@nichegen/product-config";
import {
  Logo,
  Button,
  IconButton,
  Dialog,
  Select,
  Field,
  Confirm,
  Badge,
  ArrowUpRight,
  Menu,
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
  ShieldCheck,
  X,
  Skeleton,
  EmptyState,
  Alert,
} from "@nichegen/ui";
const iconMap = {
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
};
export default function Shell({ admin = false }: { admin?: boolean }) {
  const { data, act, toast, dismiss } = useDemo();
  const workspace = useWorkspace();
  const location = useLocation();
  const [mobile, setMobile] = useState(false);
  const [controls, setControls] = useState(false);
  const collapsed = data.preferences.sidebar === "collapsed";
  const subscription = data.subscriptions.find(
    (s) => s.billingId === workspace.billingId,
  )!;
  const plan = plans.find((p) => p.id === subscription.plan)!;
  const count = data.posts.filter(
    (p) => p.workspaceId === workspace.id && p.status !== "canceled",
  ).length;
  const title =
    (admin ? adminNav : customerNav).find(
      ([, p]) => p === location.pathname,
    )?.[0] ??
    (location.pathname.includes("/content/")
      ? "Content studio"
      : (location.pathname.split("/").pop()?.replaceAll("-", " ") ??
        "Workspace"));
  const nav = (
    <>
      <div className="sidebar-logo">
        <Link to={admin ? "/admin" : "/app"} onClick={() => setMobile(false)}>
          <Logo compact={collapsed && !mobile} />
        </Link>
        {(!collapsed || mobile) && (
          <IconButton
            label="Collapse sidebar"
            className="desktop-only"
            onClick={() =>
              act("", (s) => {
                s.preferences.sidebar = "collapsed";
              })
            }
          >
            <PanelLeftClose size={16} />
          </IconButton>
        )}
      </div>
      <div className="workspace-control">
        {!collapsed || mobile ? (
          <>
            <span className="avatar">
              {admin
                ? "NG"
                : workspace.name
                    .split(" ")
                    .map((x) => x[0])
                    .join("")
                    .slice(0, 2)}
            </span>
            <div>
              {admin ? (
                <>
                  <strong>Operations</strong>
                  <small>Platform admin demo</small>
                </>
              ) : (
                <>
                  <WorkspaceSwitcher mobile={mobile} />
                  <small>Creative workspace</small>
                </>
              )}
            </div>
          </>
        ) : (
          <IconButton
            label="Expand sidebar"
            onClick={() =>
              act("", (s) => {
                s.preferences.sidebar = "expanded";
              })
            }
          >
            <Menu size={18} />
          </IconButton>
        )}
      </div>
      <div className="nav-section-label">
        {(!collapsed || mobile) &&
          (admin ? "PLATFORM OPERATIONS" : "YOUR WORKSPACE")}
      </div>
      <nav
        className="sidebar-nav"
        aria-label={admin ? "Admin modules" : "Workspace navigation"}
      >
        {(admin ? adminNav : customerNav).map(([name, path, icon], i) => {
          const Icon = admin
            ? [
                ChartNoAxesCombined,
                UsersRound,
                House,
                Gem,
                Gift,
                Workflow,
                Compass,
                Clapperboard,
                Images,
                ChartNoAxesCombined,
                ChartNoAxesCombined,
                Workflow,
                CalendarDays,
                Settings,
                UsersRound,
                BookOpen,
                MessageSquare,
                Flame,
                MessageSquare,
                Gift,
                BookOpen,
                Workflow,
                ShieldCheck,
                Settings,
              ][i]
            : iconMap[icon as keyof typeof iconMap];
          return (
            <Fragment key={path}>
              {admin &&
                (!collapsed || mobile) &&
                (
                  {
                    1: "CUSTOMERS & BILLING",
                    5: "CONTENT & MEDIA",
                    11: "JOBS & PROVIDERS",
                    17: "BUSINESS OPERATIONS",
                    20: "PLATFORM",
                  } as Record<number, string>
                )[i] && (
                  <div className="admin-nav-group">
                    {
                      (
                        {
                          1: "CUSTOMERS & BILLING",
                          5: "CONTENT & MEDIA",
                          11: "JOBS & PROVIDERS",
                          17: "BUSINESS OPERATIONS",
                          20: "PLATFORM",
                        } as Record<number, string>
                      )[i]
                    }
                  </div>
                )}
              <NavLink
                key={path}
                to={path}
                end={
                  path === "/app" ||
                  path === "/admin" ||
                  path === "/app/settings"
                }
                title={collapsed ? name : undefined}
                onClick={() => setMobile(false)}
                className={({ isActive }) =>
                  `nav-item ${isActive ? "active" : ""}`
                }
              >
                <Icon size={17} />
                {(!collapsed || mobile) && (
                  <>
                    <span>{name}</span>
                    {["Blitz", "AI Studio"].includes(name) && (
                      <span className="nav-new">✦</span>
                    )}
                  </>
                )}
              </NavLink>
            </Fragment>
          );
        })}
      </nav>
      <div className="sidebar-foot">
        {(!collapsed || mobile) && (
          <>
            {admin ? (
              <Link to="/app" className="text-link">
                ← Back to workspace
              </Link>
            ) : (
              <>
                <div className="between">
                  <strong>{plan.id} plan</strong>
                  <Badge>Demo</Badge>
                </div>
                <div className="progress">
                  <span
                    style={{
                      width: `${Math.min(100, (count / plan.posts) * 100)}%`,
                    }}
                  />
                </div>
                <small>
                  {count} / {plan.posts} posts this period
                </small>
                <Link to="/app/upgrade">
                  Explore your plan <ArrowUpRight size={12} />
                </Link>
              </>
            )}
            <div className="sidebar-profile">
              <span className="avatar">MC</span>
              <div>
                <strong>Maya Chen</strong>
                <small>
                  {admin ? "Demo operator" : data.role + " · demo role"}
                </small>
              </div>
              <Link to="/app/settings" aria-label="Profile settings">
                <Settings size={15} />
              </Link>
            </div>
          </>
        )}
      </div>
    </>
  );
  return (
    <div
      className={`dashboard ${collapsed ? "sidebar-collapsed" : ""} ${admin ? "admin-dashboard" : ""}`}
    >
      <a href="#workspace-main" className="skip-link">
        Skip to workspace content
      </a>
      <aside className="sidebar">{nav}</aside>
      <Dialog
        open={mobile}
        onClose={() => setMobile(false)}
        title={admin ? "Admin navigation" : "Your workspace"}
        description="All workspace destinations are available here."
      >
        <div className="mobile-sidebar">{nav}</div>
      </Dialog>
      <div className="dashboard-main">
        <header className="topbar">
          <div className="row">
            <IconButton
              className="mobile-only"
              label="Open workspace navigation"
              onClick={() => setMobile(true)}
            >
              <Menu size={20} />
            </IconButton>
            <span className="breadcrumbs">
              {admin ? "Admin" : workspace.name}
              <span>/</span>
              <strong>{title}</strong>
            </span>
          </div>
          <div className="row">
            <Badge tone="green">● Demo mode</Badge>
            <Link
              className="btn btn-ghost icon-button"
              to="/app/notifications"
              aria-label="Notifications"
            >
              <Bell size={17} />
              {data.notices.some(
                (n) => n.workspaceId === workspace.id && !n.read,
              ) && <span className="notification-dot" />}
            </Link>
            <span className="avatar desktop-only">MC</span>
          </div>
        </header>
        {!admin && (
          <div className="demo-strip">
            <span>
              {data.planState === "trial"
                ? "Trial state preview · no live deadline"
                : data.planState === "expired"
                  ? "Expired plan preview · review your access states"
                  : data.planState === "near-limit"
                    ? "Near-limit state preview · your next allowance needs attention"
                    : `${plan.id} workspace preview`}
              <span className="desktop-only">
                {" "}
                · All external actions are simulated.
              </span>
            </span>
            <Link to="/app/upgrade">
              Explore plans <ArrowRightSmall />
            </Link>
          </div>
        )}
        <main
          id="workspace-main"
          className="workspace-main"
          key={location.pathname + location.search + workspace.id}
        >
          {!admin &&
            plannedModules.has(location.pathname.split("/").pop()!) && (
              <div className="planned-note">
                <Sparkles size={13} /> Future capability · fully previewable
                here, planned for a later live release
              </div>
            )}
          {!admin &&
          data.members.some(
            (u) =>
              u.workspaceId === workspace.id &&
              u.role === "owner" &&
              u.status === "suspended",
          ) ? (
            <Alert tone="error">
              This workspace owner is suspended in the demo. Reactivate the user
              through admin demo controls or reset the demo to restore customer
              access.
            </Alert>
          ) : (
            <ViewGate>
              {!admin && data.preferences.applicationNotice && (
                <Alert>{data.preferences.applicationNotice}</Alert>
              )}
              {!admin && workspace.status !== "active" ? (
                <Alert tone="error">
                  This workspace is {workspace.status} in the demo. Review its
                  state in Admin → Workspaces.
                </Alert>
              ) : (
                <Outlet />
              )}
            </ViewGate>
          )}
        </main>
        <footer className="workspace-footer">
          <span>NicheGen · A little space for your next idea.</span>
          <a href={marketingUrl}>
            Visit website <ArrowUpRight size={11} />
          </a>
        </footer>
      </div>
      <button
        className="demo-controls-button"
        onClick={() => setControls(true)}
        aria-label="Open developer demo controls"
      >
        <SlidersIcon /> Demo controls
      </button>
      <DemoControls open={controls} onClose={() => setControls(false)} />
      {toast && (
        <div className="toast" role="status">
          <span>{toast}</span>
          <IconButton label="Dismiss notification" onClick={dismiss}>
            <X size={15} />
          </IconButton>
        </div>
      )}
    </div>
  );
}
function ArrowRightSmall() {
  return <ArrowUpRight size={12} />;
}
function SlidersIcon() {
  return <Settings size={13} />;
}
function ViewGate({ children }: { children: React.ReactNode }) {
  const { data, act } = useDemo();
  const restore = (
    <Button
      onClick={() =>
        act("", (s) => {
          s.view = "populated";
        })
      }
    >
      Return to populated demo
    </Button>
  );
  if (data.view === "loading")
    return (
      <div className="stack">
        <Skeleton />
        {restore}
      </div>
    );
  if (data.view === "empty")
    return (
      <EmptyState
        title="A fresh start"
        description="Empty state preview. Your existing data is preserved; return to the populated view when ready."
        action={restore}
      />
    );
  if (data.view === "error")
    return (
      <div className="stack">
        <Alert tone="error">
          The demo data could not be loaded. This is a simulated error; no
          provider failed.
        </Alert>
        {restore}
      </div>
    );
  if (["locked", "connection-required", "unavailable"].includes(data.view))
    return (
      <div className="card stack">
        <h1>
          {data.view === "locked"
            ? "Upgrade required · state preview"
            : data.view === "connection-required"
              ? "Connection required · state preview"
              : "Temporarily unavailable · state preview"}
        </h1>
        <p className="muted">
          This review control demonstrates a released capability’s access state.
          Planned capabilities are never sold as an upgrade unlock. No live
          service is configured in this demo.
        </p>
        {restore}
        <Link to="/app/settings/connections" className="text-link">
          Inspect account connections
        </Link>
      </div>
    );
  return children;
}
export function DemoControls({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { data, act, reset } = useDemo();
  const [post, setPost] = useState("");
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Developer demo controls"
      description="Fictional navigation and state simulation, never production authorization."
    >
      <div className="stack">
        <div className="row">
          <Link className="btn btn-secondary" to="/app" onClick={onClose}>
            Customer demo
          </Link>
          <Link className="btn btn-primary" to="/admin" onClick={onClose}>
            <ShieldCheck size={15} /> Admin demo
          </Link>
        </div>
        <div className="form-grid">
          <Field label="Page review state">
            <Select
              value={data.view}
              options={[
                "populated",
                "loading",
                "empty",
                "error",
                "locked",
                "connection-required",
                "unavailable",
              ]}
              onChange={(e) =>
                act("", (s) => {
                  s.view = e.target.value as ViewState;
                })
              }
            />
          </Field>
          <Field label="Demo workspace role">
            <Select
              value={data.role}
              options={["owner", "admin", "editor", "viewer"]}
              onChange={(e) =>
                act("", (s) => {
                  s.role = e.target.value as Role;
                })
              }
            />
          </Field>
          <Field label="Plan strip state">
            <Select
              value={data.planState}
              options={["paid", "free", "trial", "expired", "near-limit"]}
              onChange={(e) =>
                act("", (s) => {
                  s.planState = e.target.value;
                  if (e.target.value === "free")
                    s.subscriptions[0].plan = "Free";
                })
              }
            />
          </Field>
          <Field label="Editor may schedule">
            <Select
              value={data.publishingPermission ? "yes" : "no"}
              options={["yes", "no"]}
              onChange={(e) =>
                act("", (s) => {
                  s.publishingPermission = e.target.value === "yes";
                })
              }
            />
          </Field>
        </div>
        <p className="note">
          Fixed demo clock: 6 September 2026, 12:00 UTC. Schedule after this
          time. Synthetic metrics remain anchored to this date.
        </p>
        <Field label="Destination to simulate">
          <Select
            value={post}
            onChange={(e) => setPost(e.target.value)}
            options={[
              { value: "", label: "Select a post" },
              ...data.posts
                .filter((p) => p.workspaceId === data.workspaceId)
                .map((p) => ({
                  value: p.id,
                  label: `${data.content.find((c) => c.id === p.contentId)?.title} · ${p.status}`,
                })),
            ]}
          />
        </Field>
        {post && (
          <Field label="Simulated destination status">
            <Select
              value={
                data.posts.find((p) => p.id === post)?.status ?? "scheduled"
              }
              options={[
                "scheduled",
                "validating",
                "submitting",
                "processing",
                "published",
                "canceled",
                "retryable failure",
                "reconnect required",
                "uncertain",
              ]}
              onChange={(e) =>
                act(
                  "Destination status simulated. No external action occurred.",
                  (s) => setPostStatus(s, post, e.target.value as PostStatus),
                )
              }
            />
          </Field>
        )}
        <Confirm
          title="Reset all demo data?"
          message="This replaces saved demo changes with the fictional baseline. Temporary upload previews will be released."
          onConfirm={() => {
            reset();
            onClose();
          }}
        >
          <Button variant="danger">Reset demo data</Button>
        </Confirm>
      </div>
    </Dialog>
  );
}
