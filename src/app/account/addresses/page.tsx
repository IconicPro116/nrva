import type { Metadata } from "next";
import { AccountAddressesPage } from "@/components/pages/editorial-pages";
export const metadata: Metadata = { title: "Saved demo addresses", robots: { index: false, follow: false } };
export default function Page() { return <AccountAddressesPage />; }
