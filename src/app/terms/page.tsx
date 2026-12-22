import type { Metadata } from "next";
import { PolicyPage } from "@/components/pages/editorial-pages";
export const metadata: Metadata = { title: "Terms of use", description: "Sample demonstration terms for the NØRVA portfolio storefront. Review before commercial deployment.", alternates: { canonical: "/terms" } };
export default function Page() { return <PolicyPage kind="terms" />; }
