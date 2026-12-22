import type { Metadata } from "next";
import { OrderConfirmationPage } from "@/components/pages/commerce-pages";
export const metadata: Metadata = { title: "Demo order confirmation", description: "Review your locally saved NØRVA demonstration order.", robots: { index: false, follow: false } };
export default async function Page({ params }: { params: Promise<{ id: string }> }) { const { id } = await params; return <OrderConfirmationPage orderId={id} />; }
