import type { Metadata } from "next";
import "@/styles/globals.css";
import { SITE_CONFIG } from "@/config/site";
import { ASSETS } from "@/lib/assets";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";

export const metadata: Metadata = {
  title: {
    default: "Podlux - Podcast & Radio Platform",
    template: "%s - Podlux",
  },
  description: SITE_CONFIG.description,
  icons: {
    icon: [
      { url: ASSETS.favicon32, sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: ASSETS.favicon180, sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "Podlux",
    description: SITE_CONFIG.description,
    type: "website",
    images: [{ url: ASSETS.ogGraphImage }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css?family=BBH+Hegarty:400%7CManrope:300,400,500,600%7CAlfa+Slab+One:400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
