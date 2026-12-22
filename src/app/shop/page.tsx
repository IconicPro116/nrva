import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopPage } from "@/components/pages/shop-page";

export const metadata: Metadata = { title: "Shop the collection", description: "Explore contemporary everyday essentials, clothing and accessories from the NØRVA sample collection.", alternates: { canonical: "/shop" } };
export default function Page() { return <Suspense fallback={<div className="page-loading"><span className="eyebrow">The NØRVA edit</span><span className="loading-line" /></div>}><ShopPage /></Suspense>; }
