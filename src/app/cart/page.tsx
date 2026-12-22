import type { Metadata } from "next";
import { CartPage } from "@/components/pages/commerce-pages";
export const metadata: Metadata = { title: "Your shopping bag", description: "Review your saved NØRVA sample pieces and demonstration order total.", robots: { index: false, follow: true } };
export default function Page() { return <CartPage />; }
