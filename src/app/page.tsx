import type { Metadata } from "next";
import { HomePage } from "@/components/pages/home-page";

export const metadata: Metadata = {
  title: "NØRVA — Everyday, considered",
  description: "Thoughtfully selected essentials. Timeless silhouettes. Everyday pieces designed to move with you. Discover the NØRVA edit.",
  alternates: { canonical: "/" },
};

export default function Page() { return <HomePage />; }
