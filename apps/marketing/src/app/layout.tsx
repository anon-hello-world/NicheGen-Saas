import type { Metadata } from "next";
import "@nichegen/ui/styles.css";
import "../features/landing/marketing.css";
import { MarketingShell } from "../features/landing/marketing-shell";
export const metadata: Metadata = {
  icons: {icon:"/favicon.svg"},
  title: {
    default: "NicheGen — Find your spark. Make it your story.",
    template: "%s | NicheGen",
  },
  description:
    "Discover inspiration, organize your original content and explore a thoughtful publishing workflow. Local frontend demo.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <MarketingShell>{children}</MarketingShell>
      </body>
    </html>
  );
}
