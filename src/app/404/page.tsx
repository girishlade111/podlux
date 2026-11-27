import type { Metadata } from "next";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { DimensionalHeading } from "@/components/typography/DimensionalHeading";
import { Button } from "@/components/common/Button";

export const metadata: Metadata = {
  title: "404",
};

export default function Custom404Page() {
  return (
    <SiteLayout isNotFoundRoute>
      <div className="utility-page-wrap">
        <div className="utility-404-content">
          <DimensionalHeading
            as="h1"
            variant="utility"
            text="404"
            centered
          />
          <p className="utility-404-text">
            The page you&rsquo;re looking for doesn&rsquo;t exist or has been moved.
            Let&rsquo;s get you back to the good stuff.
          </p>
          <div style={{ marginTop: "20px" }}>
            <Button href="/" variant="cream">
              Go Back Home
            </Button>
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}
