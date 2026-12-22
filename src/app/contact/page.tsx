import type { Metadata } from "next";
import { ContactPage } from "@/components/pages/editorial-pages";
export const metadata: Metadata = { title: "Contact NØRVA", description: "Send a locally saved demonstration enquiry to the NØRVA portfolio experience.", alternates: { canonical: "/contact" } };
export default function Page() { return <ContactPage />; }
