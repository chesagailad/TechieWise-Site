"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { XCircle, ArrowLeft, MessageCircle } from "lucide-react";
import { Suspense } from "react";

function CancelContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("order_id");

  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <div className="mx-auto max-w-lg text-center px-4">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-red-500/10 border border-red-500/20">
          <XCircle className="h-10 w-10 text-red-400" />
        </div>
        <h1 className="text-3xl font-bold text-white">
          Payment Cancelled
        </h1>
        <p className="mt-4 text-text-secondary leading-relaxed">
          Your payment was cancelled and no charges have been made. Your items
          are still in your cart if you&apos;d like to try again.
        </p>
        {orderId && (
          <p className="mt-3 text-xs text-text-muted">
            Reference: {orderId.slice(0, 12).toUpperCase()}
          </p>
        )}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/checkout"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-orange px-8 py-3 text-sm font-semibold text-white hover:bg-brand-orange-light glow-orange transition-all"
          >
            <ArrowLeft className="h-4 w-4" />
            Try Again
          </Link>
          <a
            href="https://wa.me/27XXXXXXXXX?text=Hi, I had trouble with my payment. Can you help?"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600/10 border border-green-500/20 px-8 py-3 text-sm font-medium text-green-400 hover:bg-green-600/20 transition-all"
          >
            <MessageCircle className="h-4 w-4" />
            Need Help?
          </a>
        </div>
      </div>
    </div>
  );
}

export default function PaymentCancelPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[70vh] items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-orange border-t-transparent" />
        </div>
      }
    >
      <CancelContent />
    </Suspense>
  );
}
