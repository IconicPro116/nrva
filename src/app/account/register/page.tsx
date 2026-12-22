import type { Metadata } from "next";
import { DemoAccountPage } from "@/components/pages/editorial-pages";
export const metadata: Metadata = { title: "Create a demo profile", robots: { index: false, follow: false } };
export default function Page() { return <DemoAccountPage mode="register" />; }
