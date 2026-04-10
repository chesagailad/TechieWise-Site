"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  ChevronRight,
  ShoppingBag,
  CheckCircle,
  CreditCard,
  Landmark,
  Banknote,
  Shield,
  Lock,
} from "lucide-react";
import { useCart } from "@/components/CartProvider";
import { formatPrice } from "@/lib/utils";

type PaymentMethod = "payfast_cc" | "payfast_eft" | "cash";

export default function CheckoutPage() {
  const { items, totalPrice, clearCart, totalItems } = useCart();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [selectedPayment, setSelectedPayment] =
    useState<PaymentMethod>("payfast_cc");
  const [error, setError] = useState("");
  const payfastFormRef = useRef<HTMLFormElement>(null);

  const deliveryFee = totalPrice >= 2000 ? 0 : 150;
  const orderTotal = totalPrice + deliveryFee;

  if (submitted) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center max-w-md px-4">
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-green-500/10 border border-green-500/20">
            <CheckCircle className="h-10 w-10 text-green-400" />
          </div>
          <h1 className="text-2xl font-bold text-white">
            Order Placed Successfully!
          </h1>
          <p className="mt-3 text-text-secondary leading-relaxed">
            Thank you for your order. We&apos;ll be in touch via email or
            WhatsApp with your order confirmation and collection details.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-orange px-8 py-3 text-sm font-semibold text-white hover:bg-brand-orange-light glow-orange transition-all"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="mx-auto h-12 w-12 text-text-muted mb-4" />
          <h1 className="text-2xl font-bold text-white">
            Nothing to checkout
          </h1>
          <p className="mt-2 text-text-tertiary">
            Add items to your cart first.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-orange px-8 py-3 text-sm font-semibold text-white hover:bg-brand-orange-light transition-all"
          >
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    const form = e.target as HTMLFormElement;
    const data = new FormData(form);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: data.get("firstName"),
          lastName: data.get("lastName"),
          email: data.get("email"),
          phone: data.get("phone"),
          address: data.get("address"),
          city: data.get("city"),
          province: data.get("province"),
          postalCode: data.get("postalCode"),
          payment: selectedPayment,
          items: items.map((i) => ({
            productId: i.product.id,
            quantity: i.quantity,
          })),
        }),
      });

      const result = await res.json();

      if (!res.ok) {
        setError(result.error || "Something went wrong. Please try again.");
        setSubmitting(false);
        return;
      }

      if (result.payment === "payfast") {
        const pfForm = document.createElement("form");
        pfForm.method = "POST";
        pfForm.action = result.payfast.processUrl;

        for (const [key, value] of Object.entries(result.payfast.data)) {
          const input = document.createElement("input");
          input.type = "hidden";
          input.name = key;
          input.value = value as string;
          pfForm.appendChild(input);
        }

        document.body.appendChild(pfForm);
        pfForm.submit();
        return;
      }

      clearCart();
      setSubmitted(true);
    } catch {
      setError("Network error. Please check your connection and try again.");
      setSubmitting(false);
    }
  };

  const inputClasses = "w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder-text-muted outline-none focus:border-accent-cyan/50 focus:ring-1 focus:ring-accent-cyan/20 transition-all";

  return (
    <div className="min-h-screen">
      <form ref={payfastFormRef} method="POST" style={{ display: "none" }} />

      <div className="border-b border-white/5 bg-surface-800">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <nav className="flex items-center gap-2 text-sm text-text-tertiary">
            <Link href="/cart" className="hover:text-brand-orange transition-colors">Cart</Link>
            <ChevronRight className="h-3.5 w-3.5 text-text-muted" />
            <span className="text-text-primary font-medium">Checkout</span>
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8">
        <h1 className="mb-8 text-2xl font-bold text-white sm:text-3xl">
          Checkout
        </h1>

        {error && (
          <div className="mb-6 rounded-xl bg-red-500/10 border border-red-500/20 p-4 text-sm text-red-400">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
              {/* Contact */}
              <div className="rounded-2xl bg-surface-700/50 border border-white/5 p-6">
                <h2 className="text-lg font-semibold text-white mb-4">
                  Contact Information
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-1.5">First Name *</label>
                    <input name="firstName" type="text" required className={inputClasses} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-1.5">Last Name *</label>
                    <input name="lastName" type="text" required className={inputClasses} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-1.5">Email Address *</label>
                    <input name="email" type="email" required className={inputClasses} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-1.5">Phone Number *</label>
                    <input name="phone" type="tel" required className={inputClasses} />
                  </div>
                </div>
              </div>

              {/* Address */}
              <div className="rounded-2xl bg-surface-700/50 border border-white/5 p-6">
                <h2 className="text-lg font-semibold text-white mb-4">
                  Delivery Address
                </h2>
                <div className="grid gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-1.5">Street Address *</label>
                    <input name="address" type="text" required className={inputClasses} />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-1.5">City *</label>
                      <input name="city" type="text" required className={inputClasses} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-1.5">Province *</label>
                      <select name="province" required className={inputClasses}>
                        <option value="">Select</option>
                        <option>Gauteng</option>
                        <option>Western Cape</option>
                        <option>KwaZulu-Natal</option>
                        <option>Eastern Cape</option>
                        <option>Free State</option>
                        <option>Limpopo</option>
                        <option>Mpumalanga</option>
                        <option>North West</option>
                        <option>Northern Cape</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-1.5">Postal Code *</label>
                      <input name="postalCode" type="text" required className={inputClasses} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div className="rounded-2xl bg-surface-700/50 border border-white/5 p-6">
                <h2 className="text-lg font-semibold text-white mb-1">
                  Payment Method
                </h2>
                <p className="text-sm text-text-muted mb-4">
                  Secure payments powered by PayFast
                </p>

                <div className="space-y-3">
                  <label className={`flex items-start gap-4 rounded-xl border-2 p-4 cursor-pointer transition-all ${selectedPayment === "payfast_cc" ? "border-brand-orange/50 bg-brand-orange/5" : "border-white/5 hover:border-white/15"}`}>
                    <input type="radio" name="payment" value="payfast_cc" checked={selectedPayment === "payfast_cc"} onChange={() => setSelectedPayment("payfast_cc")} className="mt-1 h-4 w-4 accent-brand-orange" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <CreditCard className="h-5 w-5 text-accent-cyan" />
                          <span className="text-sm font-semibold text-text-primary">Credit / Debit Card</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="rounded bg-blue-600 px-1.5 py-0.5 text-[10px] font-bold text-white tracking-wider">VISA</span>
                          <span className="rounded bg-red-600 px-1.5 py-0.5 text-[10px] font-bold text-white tracking-wider">MC</span>
                        </div>
                      </div>
                      <p className="mt-1 text-xs text-text-muted">
                        Pay securely with your Visa, Mastercard, or American Express card via PayFast.
                      </p>
                    </div>
                  </label>

                  <label className={`flex items-start gap-4 rounded-xl border-2 p-4 cursor-pointer transition-all ${selectedPayment === "payfast_eft" ? "border-brand-orange/50 bg-brand-orange/5" : "border-white/5 hover:border-white/15"}`}>
                    <input type="radio" name="payment" value="payfast_eft" checked={selectedPayment === "payfast_eft"} onChange={() => setSelectedPayment("payfast_eft")} className="mt-1 h-4 w-4 accent-brand-orange" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Landmark className="h-5 w-5 text-accent-cyan" />
                          <span className="text-sm font-semibold text-text-primary">Instant EFT</span>
                        </div>
                        <span className="rounded-full bg-green-500/10 border border-green-500/20 px-2 py-0.5 text-[10px] font-bold text-green-400">INSTANT</span>
                      </div>
                      <p className="mt-1 text-xs text-text-muted">
                        Pay directly from your bank account. Supported: FNB, ABSA, Standard Bank, Nedbank, Capitec.
                      </p>
                    </div>
                  </label>

                  <label className={`flex items-start gap-4 rounded-xl border-2 p-4 cursor-pointer transition-all ${selectedPayment === "cash" ? "border-brand-orange/50 bg-brand-orange/5" : "border-white/5 hover:border-white/15"}`}>
                    <input type="radio" name="payment" value="cash" checked={selectedPayment === "cash"} onChange={() => setSelectedPayment("cash")} className="mt-1 h-4 w-4 accent-brand-orange" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <Banknote className="h-5 w-5 text-accent-cyan" />
                        <span className="text-sm font-semibold text-text-primary">Cash on Collection</span>
                      </div>
                      <p className="mt-1 text-xs text-text-muted">
                        Pay in cash when you collect from our location.
                      </p>
                    </div>
                  </label>
                </div>

                {(selectedPayment === "payfast_cc" || selectedPayment === "payfast_eft") && (
                  <div className="mt-4 flex items-center gap-3 rounded-xl bg-green-500/5 border border-green-500/10 p-3">
                    <Shield className="h-5 w-5 text-green-400 flex-shrink-0" />
                    <div className="text-xs text-text-tertiary">
                      <span className="font-semibold text-green-400">Secured by PayFast</span> — South Africa&apos;s leading payment gateway. Your card details are never stored on our servers.
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Order summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-28 rounded-2xl bg-surface-700/50 border border-white/5 p-6">
                <h2 className="text-lg font-bold text-white mb-4">
                  Your Order ({totalItems} items)
                </h2>
                <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                  {items.map((item) => (
                    <div key={item.product.id} className="flex justify-between text-sm">
                      <span className="text-text-secondary truncate mr-2">
                        {item.product.name}
                        {item.quantity > 1 && <span className="text-text-muted"> x{item.quantity}</span>}
                      </span>
                      <span className="font-medium text-text-primary flex-shrink-0">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="space-y-2 border-t border-white/5 pt-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-text-tertiary">Subtotal</span>
                    <span className="font-medium text-text-primary">{formatPrice(totalPrice)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-tertiary">Delivery</span>
                    <span className="font-medium text-text-primary">
                      {deliveryFee === 0 ? <span className="text-green-400">FREE</span> : formatPrice(deliveryFee)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-white/5 pt-2">
                    <span className="font-semibold text-white">Total</span>
                    <span className="text-xl font-bold text-accent-cyan">{formatPrice(orderTotal)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-orange px-6 py-3.5 text-sm font-semibold text-white glow-orange hover:bg-brand-orange-light transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <>
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                      Processing...
                    </>
                  ) : selectedPayment === "cash" ? (
                    "Place Order"
                  ) : (
                    <>
                      <Lock className="h-4 w-4" />
                      Pay {formatPrice(orderTotal)}
                    </>
                  )}
                </button>

                {selectedPayment !== "cash" && (
                  <p className="mt-3 text-center text-[11px] text-text-muted">
                    You&apos;ll be redirected to PayFast to complete your payment securely.
                  </p>
                )}

                <div className="mt-4 rounded-xl bg-surface-800 border border-white/5 p-3">
                  <div className="flex items-center gap-2 text-xs text-text-tertiary">
                    <Lock className="h-3.5 w-3.5 text-green-400" />
                    256-bit SSL encrypted checkout
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
