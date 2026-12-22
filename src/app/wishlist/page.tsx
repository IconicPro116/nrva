import type { Metadata } from "next";
import { WishlistPage } from "@/components/pages/commerce-pages";
export const metadata: Metadata = { title: "Your saved pieces", description: "A locally saved wishlist of considered everyday pieces from NØRVA.", robots: { index: false, follow: true } };
export default function Page() { return <WishlistPage />; }
