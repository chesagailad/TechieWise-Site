"use client";

import Link from "next/link";
import { ShoppingCart, Star } from "lucide-react";
import { Product } from "@/lib/types";
import { formatPrice, getDiscountPercentage } from "@/lib/utils";
import { useCart } from "./CartProvider";

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  const hasDiscount = product.originalPrice && product.originalPrice > product.price;

  return (
    <div className="group relative flex flex-col rounded-2xl bg-surface-700/50 border border-white/5 overflow-hidden hover:border-brand-orange/30 transition-all duration-500 hover:glow-orange">
      {/* Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
        {hasDiscount && (
          <span className="rounded-lg bg-red-500/90 backdrop-blur-sm px-2.5 py-1 text-xs font-bold text-white">
            -{getDiscountPercentage(product.originalPrice!, product.price)}%
          </span>
        )}
        {product.condition === "new" && (
          <span className="rounded-lg bg-green-500/90 backdrop-blur-sm px-2.5 py-1 text-xs font-bold text-white">
            NEW
          </span>
        )}
        {product.condition === "refurbished" && (
          <span className="rounded-lg bg-accent-cyan/90 backdrop-blur-sm px-2.5 py-1 text-xs font-bold text-white">
            REFURBISHED
          </span>
        )}
      </div>

      {/* Image */}
      <Link
        href={`/product/${product.slug}`}
        className="relative aspect-square overflow-hidden"
      >
        <div className="product-image-placeholder flex h-full w-full items-center justify-center group-hover:scale-105 transition-transform duration-500">
          <div className="text-center p-4">
            <div className="mx-auto mb-3 h-16 w-16 rounded-2xl bg-accent-cyan/10 flex items-center justify-center group-hover:bg-brand-orange/10 transition-colors duration-500">
              <span className="text-2xl">💻</span>
            </div>
            <span className="text-xs font-medium text-text-tertiary">
              {product.category}
            </span>
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-surface-800/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        <Link href={`/product/${product.slug}`}>
          <h3 className="text-sm font-semibold text-text-primary line-clamp-2 group-hover:text-brand-orange transition-colors duration-300">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="mt-2 flex items-center gap-1.5">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-3.5 w-3.5 ${
                  i < Math.floor(product.rating)
                    ? "fill-brand-orange text-brand-orange"
                    : "fill-surface-400 text-surface-400"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-text-tertiary">
            ({product.reviewCount})
          </span>
        </div>

        {/* Price */}
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-lg font-bold text-accent-cyan">
            {formatPrice(product.price)}
          </span>
          {hasDiscount && (
            <span className="text-sm text-text-muted line-through">
              {formatPrice(product.originalPrice!)}
            </span>
          )}
        </div>

        {/* Add to cart */}
        <button
          onClick={() => addItem(product)}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-orange/10 border border-brand-orange/20 px-4 py-2.5 text-sm font-semibold text-brand-orange hover:bg-brand-orange hover:text-white transition-all duration-300"
        >
          <ShoppingCart className="h-4 w-4" />
          Add to Cart
        </button>
      </div>
    </div>
  );
}
