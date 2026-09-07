import { Component, useEffect, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  useRoutes,
  Navigate,
  useLocation,
} from "react-router-dom";
import { DemoProvider, useDemo } from "@nichegen/demo-data/react";
import { publicProjection } from "@nichegen/demo-data";
import { marketingUrl } from "@nichegen/product-config";
import { Button, Alert, Skeleton } from "@nichegen/ui";
import CustomerLayout from "./layouts/customer-layout";
import AdminLayout from "./layouts/admin-layout";
import NotFound from "./not-found";
import { customerRoutes } from "./routes/customer-routes";
import { adminRoutes } from "./routes/admin-routes";
import { authRoutes } from "./routes/auth-routes";
import "@nichegen/ui/styles.css";
import "./dashboard.css";
function PublicBridge() {
  const { data, ready } = useDemo();
  useEffect(() => {
    if (!ready || window.parent === window) return;
    const send = () =>
      window.parent.postMessage(
        { type: "nichegen-public-preview", records: publicProjection(data) },
        marketingUrl,
      );
    const receive = (event: MessageEvent) => {
      if (
        event.origin === marketingUrl &&
        event.source === window.parent &&
        event.data?.type === "nichegen-public-request"
      )
        send();
    };
    window.addEventListener("message", receive);
    send();
    return () => window.removeEventListener("message", receive);
  }, [data, ready]);
  return null;
}
class ErrorBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <div className="empty-state">
        <h1>This view could not be loaded.</h1>
        <Alert tone="error">
          Reload the local demo to recover. Your saved records remain in this
          browser.
        </Alert>
        <Button onClick={() => window.location.reload()}>Reload demo</Button>
      </div>
    ) : (
      this.props.children
    );
  }
}
function Routes() {
  const location = useLocation();
  const { ready } = useDemo();
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `${location.pathname.startsWith("/admin") ? "Admin" : "Workspace"} · NicheGen demo`;
  }, [location.pathname]);
  const routes = useRoutes([
    { path: "/", element: <Navigate to="/app" replace /> },
    ...authRoutes,
    { path: "demo-bridge", element: <PublicBridge /> },
    {
      path: "app",
      element: <CustomerLayout />,
      children: [...customerRoutes, { path: "*", element: <NotFound /> }],
    },
    {
      path: "admin",
      element: <AdminLayout />,
      children: [...adminRoutes, { path: "*", element: <NotFound /> }],
    },
    { path: "*", element: <NotFound /> },
  ]);
  return ready ? routes : <Skeleton />;
}
createRoot(document.getElementById("root")!).render(
  <ErrorBoundary>
    <DemoProvider>
      <BrowserRouter>
        <Routes />
      </BrowserRouter>
    </DemoProvider>
  </ErrorBoundary>,
);
