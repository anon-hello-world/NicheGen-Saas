import type { RouteObject } from "react-router-dom";
import AiStudio from "../../features/customer/ai-studio/screen";
import Analytics from "../../features/customer/analytics/screen";
import Automations from "../../features/customer/automations/screen";
import Billing from "../../features/customer/billing/screen";
import Blitz from "../../features/customer/blitz/screen";
import Brand from "../../features/customer/brand/screen";
import Calendar from "../../features/customer/calendar/screen";
import Community from "../../features/customer/community/screen";
import Composer from "../../features/customer/composer/screen";
import Connections from "../../features/customer/connections/screen";
import Content from "../../features/customer/content/screen";
import Developers from "../../features/customer/developers/screen";
import Engagement from "../../features/customer/engagement/screen";
import Feedback from "../../features/customer/feedback/screen";
import Guide from "../../features/customer/guide/screen";
import Home from "../../features/customer/home/screen";
import Influencers from "../../features/customer/influencers/screen";
import Inspiration from "../../features/customer/inspiration/screen";
import Library from "../../features/customer/library/screen";
import Members from "../../features/customer/members/screen";
import Notifications from "../../features/customer/notifications/screen";
import Referrals from "../../features/customer/referrals/screen";
import Settings from "../../features/customer/settings/screen";
import Upgrade from "../../features/customer/upgrade/screen";
import WarmedAccounts from "../../features/customer/warmed-accounts/screen";
export const customerRoutes: RouteObject[] = [
  { index: true, element: <Home /> },
  { path: "blitz", element: <Blitz /> },
  { path: "inspiration", element: <Inspiration /> },
  { path: "automations", element: <Automations /> },
  { path: "automations/:id", element: <Automations /> },
  { path: "ai-studio", element: <AiStudio /> },
  { path: "influencers", element: <Influencers /> },
  { path: "influencers/:id", element: <Influencers /> },
  { path: "content", element: <Content /> },
  { path: "content/new", element: <Composer /> },
  { path: "content/:id", element: <Content /> },
  { path: "content/:id/edit", element: <Composer /> },
  { path: "library", element: <Library /> },
  { path: "calendar", element: <Calendar /> },
  { path: "analytics", element: <Analytics /> },
  { path: "warmed-accounts", element: <WarmedAccounts /> },
  { path: "upgrade", element: <Upgrade /> },
  { path: "referrals", element: <Referrals /> },
  { path: "brand", element: <Brand /> },
  { path: "guide", element: <Guide /> },
  { path: "guide/:slug", element: <Guide /> },
  { path: "feedback", element: <Feedback /> },
  { path: "community", element: <Community /> },
  { path: "settings", element: <Settings /> },
  { path: "settings/connections", element: <Connections /> },
  { path: "settings/members", element: <Members /> },
  { path: "settings/billing", element: <Billing /> },
  { path: "settings/developers", element: <Developers /> },
  { path: "notifications", element: <Notifications /> },
  { path: "engagement", element: <Engagement /> },
];
