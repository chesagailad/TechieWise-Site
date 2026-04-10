"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle, ShoppingBag, ArrowRight } from "lucide-react";
import { Suspense, useEffect } from "react";
import { useCart } from "@/components/CartProvider";

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("order_id");
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <div className="mx-auto max-w-lg text-center px-4">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-green-500/10 border border-green-500/20">
          <CheckCircle className="h-10 w-10 text-green-400" />
        </div>
        <h1 className="text-3xl font-bold text-white">
          Payment Successful!
        </h1>
        <p className="mt-4 text-text-secondary leading-relaxed">
          Thank you for your order. Your payment has been received and is being
          processed. We&apos;ll send you a confirmation email with tracking
          details shortly.
        </p>
        {orderId && (
          <div className="mt-6 rounded-xl bg-surface-700/50 border border-white/5 p-4">
            <p className="text-sm text-text-tertiary">Order Reference</p>
            <p className="mt-1 text-lg font-mono font-semibold text-accent-cyan">
              {orderId.slice(0, 12).toUpperCase()}
            </p>
          </div>
        )}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-orange px-8 py-3 text-sm font-semibold text-white hover:bg-brand-orange-light glow-orange transition-all"
          >
            <ShoppingBag className="h-4 w-4" />
            Continue Shopping
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl glass-light px-8 py-3 text-sm font-medium text-text-secondary hover:text-white hover:bg-white/10 transition-all"
          >
            Home
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[70vh] items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-orange border-t-transparent" />
        </div>
      }
    >
      <SuccessContent />
    </Suspense>
  );
}
