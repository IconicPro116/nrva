import type { Metadata } from "next";
import { AccountOrdersPage } from "@/components/pages/editorial-pages";
export const metadata: Metadata = { title: "Demo order history", robots: { index: false, follow: false } };
export default function Page() { return <AccountOrdersPage />; }
