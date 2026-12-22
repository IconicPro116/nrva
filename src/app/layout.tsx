import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import { SiteShell } from "@/components/site-shell";

export const metadata: Metadata = {
  metadataBase: new URL("https://norva.example"),
  title: { default: "NØRVA — Designed for Everyday. Defined by You.", template: "%s | NØRVA" },
  description: "A considered edit of contemporary everyday essentials, timeless silhouettes and versatile pieces from NØRVA.",
  applicationName: "NØRVA",
  openGraph: { type: "website", siteName: "NØRVA", title: "NØRVA — Designed for Everyday. Defined by You.", description: "Thoughtfully selected essentials. Timeless silhouettes. Everyday pieces designed to move with you.", url: "https://norva.example" },
  twitter: { card: "summary_large_image", title: "NØRVA — Designed for Everyday. Defined by You.", description: "A considered edit of contemporary everyday essentials." },
  alternates: { canonical: "https://norva.example" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en-IN"><body><StoreProvider><SiteShell>{children}</SiteShell></StoreProvider></body></html>;
}
