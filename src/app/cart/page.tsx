"use client";

import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, Lock } from "lucide-react";
import { useCart } from "@/components/CartProvider";
import { formatPrice } from "@/lib/utils";

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice, totalItems } =
    useCart();

  if (items.length === 0) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-surface-700/50 border border-white/5">
            <ShoppingBag className="h-8 w-8 text-text-muted" />
          </div>
          <h1 className="text-2xl font-bold text-white">
            Your cart is empty
          </h1>
          <p className="mt-2 text-text-tertiary">
            Looks like you haven&apos;t added anything yet.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-orange px-8 py-3 text-sm font-semibold text-white hover:bg-brand-orange-light glow-orange transition-all"
          >
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  const deliveryFee = totalPrice >= 2000 ? 0 : 150;
  const orderTotal = totalPrice + deliveryFee;

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white sm:text-3xl">
              Shopping Cart
            </h1>
            <p className="mt-1 text-sm text-text-tertiary">
              {totalItems} item{totalItems !== 1 && "s"} in your cart
            </p>
          </div>
          <Link
            href="/shop"
            className="flex items-center gap-2 text-sm font-medium text-brand-orange hover:text-brand-orange-light transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Continue Shopping
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.product.id}
                className="flex gap-4 rounded-2xl bg-surface-700/50 border border-white/5 p-4 sm:p-5 hover:border-white/10 transition-all"
              >
                <div className="h-24 w-24 flex-shrink-0 rounded-xl bg-surface-800 product-image-placeholder flex items-center justify-center">
                  <span className="text-2xl">💻</span>
                </div>

                <div className="flex flex-1 flex-col justify-between min-w-0">
                  <div>
                    <Link
                      href={`/product/${item.product.slug}`}
                      className="text-sm font-semibold text-text-primary hover:text-brand-orange line-clamp-1 transition-colors"
                    >
                      {item.product.name}
                    </Link>
                    <p className="mt-0.5 text-xs text-text-muted capitalize">
                      {item.product.condition} · {item.product.category}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center rounded-xl bg-surface-800 border border-white/10">
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity - 1)
                        }
                        className="px-3 py-2 text-text-tertiary hover:text-white transition-colors"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold text-white">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity + 1)
                        }
                        className="px-3 py-2 text-text-tertiary hover:text-white transition-colors"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="text-sm font-bold text-accent-cyan">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="text-text-muted hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-28 rounded-2xl bg-surface-700/50 border border-white/5 p-6">
              <h2 className="text-lg font-bold text-white mb-4">
                Order Summary
              </h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-text-tertiary">Subtotal</span>
                  <span className="font-medium text-text-primary">
                    {formatPrice(totalPrice)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-tertiary">Delivery</span>
                  <span className="font-medium text-text-primary">
                    {deliveryFee === 0 ? (
                      <span className="text-green-400">FREE</span>
                    ) : (
                      formatPrice(deliveryFee)
                    )}
                  </span>
                </div>
                {deliveryFee > 0 && (
                  <p className="text-xs text-text-muted">
                    Free delivery on orders over R2,000
                  </p>
                )}
                <div className="border-t border-white/5 pt-3 flex justify-between">
                  <span className="font-semibold text-white">Total</span>
                  <span className="text-xl font-bold text-accent-cyan">
                    {formatPrice(orderTotal)}
                  </span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-orange px-6 py-3.5 text-sm font-semibold text-white glow-orange hover:bg-brand-orange-light transition-all"
              >
                Proceed to Checkout
              </Link>

              <div className="mt-4 rounded-xl bg-surface-800 border border-white/5 p-3">
                <div className="flex items-center gap-2 text-xs text-text-tertiary">
                  <Lock className="h-3.5 w-3.5 text-green-400" />
                  Secure checkout. Your information is protected.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
