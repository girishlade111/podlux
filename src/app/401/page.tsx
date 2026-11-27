import type { Metadata } from "next";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PasswordProtectionCard } from "@/components/utilities/PasswordProtectionCard";

export const metadata: Metadata = {
  title: "401",
};

export default function PasswordProtectionPage() {
  return (
    <SiteLayout>
      <PasswordProtectionCard />
    </SiteLayout>
  );
}
