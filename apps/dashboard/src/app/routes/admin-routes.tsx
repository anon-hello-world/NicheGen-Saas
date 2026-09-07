import type { RouteObject } from "react-router-dom";
import Audit from "../../features/admin/audit/screen";
import BaseCharacters from "../../features/admin/base-characters/screen";
import ContentOps from "../../features/admin/content-ops/screen";
import Copilot from "../../features/admin/copilot/screen";
import Credits from "../../features/admin/credits/screen";
import Feedback from "../../features/admin/feedback/screen";
import Ingestion from "../../features/admin/ingestion/screen";
import Jobs from "../../features/admin/jobs/screen";
import Knowledge from "../../features/admin/knowledge/screen";
import Media from "../../features/admin/media/screen";
import MediaUsage from "../../features/admin/media-usage/screen";
import Overview from "../../features/admin/overview/screen";
import Providers from "../../features/admin/providers/screen";
import Publishing from "../../features/admin/publishing/screen";
import Referrals from "../../features/admin/referrals/screen";
import ReleaseOps from "../../features/admin/release-ops/screen";
import Settings from "../../features/admin/settings/screen";
import Subscriptions from "../../features/admin/subscriptions/screen";
import Templates from "../../features/admin/templates/screen";
import TrendingContent from "../../features/admin/trending-content/screen";
import Users from "../../features/admin/users/screen";
import WarmedAccounts from "../../features/admin/warmed-accounts/screen";
import Workspaces from "../../features/admin/workspaces/screen";
import ZeroViewMedia from "../../features/admin/zero-view-media/screen";
export const adminRoutes: RouteObject[] = [
  { index: true, element: <Overview /> },
  { path: "users", element: <Users /> },
  { path: "workspaces", element: <Workspaces /> },
  { path: "subscriptions", element: <Subscriptions /> },
  { path: "credits", element: <Credits /> },
  { path: "ingestion", element: <Ingestion /> },
  { path: "trending-content", element: <TrendingContent /> },
  { path: "templates", element: <Templates /> },
  { path: "media", element: <Media /> },
  { path: "media-usage", element: <MediaUsage /> },
  { path: "zero-view-media", element: <ZeroViewMedia /> },
  { path: "jobs", element: <Jobs /> },
  { path: "publishing", element: <Publishing /> },
  { path: "providers", element: <Providers /> },
  { path: "base-characters", element: <BaseCharacters /> },
  { path: "knowledge", element: <Knowledge /> },
  { path: "copilot", element: <Copilot /> },
  { path: "warmed-accounts", element: <WarmedAccounts /> },
  { path: "feedback", element: <Feedback /> },
  { path: "referrals", element: <Referrals /> },
  { path: "content-ops", element: <ContentOps /> },
  { path: "release-ops", element: <ReleaseOps /> },
  { path: "audit", element: <Audit /> },
  { path: "settings", element: <Settings /> },
  { path: "users/:id", element: <Users /> },
  { path: "workspaces/:id", element: <Workspaces /> },
];
