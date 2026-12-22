import type { Metadata } from "next";
import { PolicyPage } from "@/components/pages/editorial-pages";
export const metadata: Metadata = { title: "Frequently asked questions", description: "Clear answers about the NØRVA sample catalogue and demonstration-only shopping experience.", alternates: { canonical: "/faq" } };
export default function Page() { return <PolicyPage kind="faq" />; }
