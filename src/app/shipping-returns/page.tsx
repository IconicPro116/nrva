import type { Metadata } from "next";
import { PolicyPage } from "@/components/pages/editorial-pages";
export const metadata: Metadata = { title: "Shipping & returns", description: "Illustrative delivery and returns information for the NØRVA portfolio demonstration.", alternates: { canonical: "/shipping-returns" } };
export default function Page() { return <PolicyPage kind="shipping" />; }
