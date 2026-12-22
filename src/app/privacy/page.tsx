import type { Metadata } from "next";
import { PolicyPage } from "@/components/pages/editorial-pages";
export const metadata: Metadata = { title: "Privacy notice", description: "Sample privacy information for the local NØRVA portfolio demonstration. Not a production policy.", alternates: { canonical: "/privacy" } };
export default function Page() { return <PolicyPage kind="privacy" />; }
