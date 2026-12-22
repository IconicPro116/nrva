import type { Metadata } from "next";
import { DemoAccountPage } from "@/components/pages/editorial-pages";
export const metadata: Metadata = { title: "Demo account", description: "A clearly labelled local demonstration account experience. No passwords or secure authentication are used.", robots: { index: false, follow: false } };
export default function Page() { return <DemoAccountPage />; }
