import type { ReactNode } from "react";
import { MarketingHeader } from "@/components/navigation/MarketingHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

export function SiteLayout({
  children,
  isNotFoundRoute = false,
}: {
  children: ReactNode;
  isNotFoundRoute?: boolean;
}) {
  return (
    <div className="page-wrapper">
      <MarketingHeader />
      <main id="main-content">{children}</main>
      <SiteFooter isNotFoundRoute={isNotFoundRoute} />
    </div>
  );
}
