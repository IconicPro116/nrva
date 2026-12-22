"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { OrderConfirmationPage } from "@/components/pages/commerce-pages";

function OrderConfirmationContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("id") ?? "";
  return <OrderConfirmationPage orderId={orderId} />;
}

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="commerce-page page-shell">
          <div className="page-loading">
            <span className="eyebrow">Thank you</span>
            <span className="loading-line" />
          </div>
        </div>
      }
    >
      <OrderConfirmationContent />
    </Suspense>
  );
}
