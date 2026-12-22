import type { Metadata } from "next";
import { AboutPage } from "@/components/pages/editorial-pages";
export const metadata: Metadata = { title: "Everyday, considered — About NØRVA", description: "A contemporary fashion concept built around simplicity, versatility, comfort and your own point of view.", alternates: { canonical: "/about" } };
export default function Page() { return <AboutPage />; }
