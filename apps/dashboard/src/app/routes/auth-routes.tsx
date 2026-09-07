import type { RouteObject } from "react-router-dom";
import Authentication from "../../features/customer/authentication/screen";
import Onboarding from "../../features/customer/onboarding/screen";
export const authRoutes: RouteObject[] = [
  ...["sign-in", "sign-up", "forgot-password"].map((path) => ({
    path,
    element: <Authentication />,
  })),
  { path: "onboarding", element: <Onboarding /> },
];
