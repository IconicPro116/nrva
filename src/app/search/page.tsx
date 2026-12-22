import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchPage } from "@/components/pages/search-page";
export const metadata: Metadata = { title: "Search the collection", description: "Search NØRVA product names, categories, descriptions, colours and tags.", robots: { index: false, follow: true } };
export default function Page() { return <Suspense fallback={<div className="page-loading"><span className="eyebrow">Find your everyday</span><span className="loading-line" /></div>}><SearchPage /></Suspense>; }
