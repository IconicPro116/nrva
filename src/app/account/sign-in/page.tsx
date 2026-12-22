import type { Metadata } from "next";
import { DemoAccountPage } from "@/components/pages/editorial-pages";
export const metadata: Metadata = { title: "Sign in · Demo account", robots: { index: false, follow: false } };
export default function Page() { return <DemoAccountPage mode="sign-in" />; }
