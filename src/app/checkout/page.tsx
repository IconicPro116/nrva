import type { Metadata } from "next";
import { CheckoutPage } from "@/components/pages/commerce-pages";
export const metadata: Metadata = { title: "Demonstration checkout", description: "Complete the NØRVA portfolio checkout demonstration. No payment is processed.", robots: { index: false, follow: false } };
export default function Page() { return <CheckoutPage />; }
