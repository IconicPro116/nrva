import type { Metadata } from "next";
import { DemoAccountPage } from "@/components/pages/editorial-pages";
export const metadata: Metadata = { title: "Demo profile", robots: { index: false, follow: false } };
export default function Page() { return <DemoAccountPage mode="profile" />; }
