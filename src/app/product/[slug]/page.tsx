"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ShoppingCart,
  Star,
  Shield,
  Truck,
  RefreshCcw,
  Minus,
  Plus,
  MessageCircle,
  ChevronRight,
} from "lucide-react";
import { useState, useEffect } from "react";
import { formatPrice, getDiscountPercentage } from "@/lib/utils";
import { useCart } from "@/components/CartProvider";
import ProductCard from "@/components/ProductCard";
import type { Product } from "@/lib/types";

interface DbProduct {
  id: string;
  slug: string;
  name: string;
  description: string;
  longDescription: string | null;
  price: number;
  originalPrice: number | null;
  image: string;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  condition: string;
  specs: string | null;
  featured: boolean;
  newArrival: boolean;
  dealOfDay: boolean;
  category: { id: string; name: string; slug: string };
}

function toProduct(p: DbProduct): Product {
  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    description: p.description,
    longDescription: p.longDescription ?? undefined,
    price: p.price,
    originalPrice: p.originalPrice ?? undefined,
    image: p.image,
    category: p.category.name,
    categorySlug: p.category.slug,
    rating: p.rating,
    reviewCount: p.reviewCount,
    inStock: p.inStock,
    condition: p.condition as "new" | "preloved" | "refurbished",
    specs: p.specs ? JSON.parse(p.specs) : undefined,
    featured: p.featured,
    newArrival: p.newArrival,
    dealOfDay: p.dealOfDay,
  };
}

export default function ProductPage() {
  const params = useParams();
  const slug = params.slug as string;
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/products");
      const all: DbProduct[] = await res.json();
      const found = all.find((p) => p.slug === slug);
      if (found) {
        setProduct(toProduct(found));
        setRelatedProducts(
          all
            .filter((p) => p.category.slug === found.category.slug && p.id !== found.id)
            .slice(0, 4)
            .map(toProduct)
        );
      }
      setLoading(false);
    }
    load();
  }, [slug]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-orange border-t-transparent" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white">Product Not Found</h1>
          <p className="mt-2 text-text-tertiary">The product you&apos;re looking for doesn&apos;t exist.</p>
          <Link href="/shop" className="mt-4 inline-flex items-center gap-2 rounded-xl bg-brand-orange px-6 py-3 text-sm font-semibold text-white hover:bg-brand-orange-light transition-all">
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  const hasDiscount = product.originalPrice && product.originalPrice > product.price;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product);
    }
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div className="border-b border-white/5 bg-surface-800">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <nav className="flex items-center gap-2 text-sm text-text-tertiary">
            <Link href="/" className="hover:text-brand-orange transition-colors">Home</Link>
            <ChevronRight className="h-3.5 w-3.5 text-text-muted" />
            <Link href="/shop" className="hover:text-brand-orange transition-colors">Shop</Link>
            <ChevronRight className="h-3.5 w-3.5 text-text-muted" />
            <Link href={`/shop?category=${product.categorySlug}`} className="hover:text-brand-orange transition-colors">{product.category}</Link>
            <ChevronRight className="h-3.5 w-3.5 text-text-muted" />
            <span className="text-text-primary font-medium truncate">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Product image */}
          <div className="aspect-square rounded-3xl bg-surface-700/50 border border-white/5 product-image-placeholder flex items-center justify-center">
            <div className="text-center">
              <div className="mx-auto mb-4 h-28 w-28 rounded-3xl bg-accent-cyan/10 flex items-center justify-center">
                <span className="text-6xl">💻</span>
              </div>
              <span className="text-sm font-medium text-text-tertiary">{product.category}</span>
            </div>
          </div>

          {/* Product info */}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-4">
              {product.condition === "new" && <span className="rounded-lg bg-green-500/10 border border-green-500/20 px-3 py-1.5 text-xs font-bold text-green-400">BRAND NEW</span>}
              {product.condition === "refurbished" && <span className="rounded-lg bg-accent-cyan/10 border border-accent-cyan/20 px-3 py-1.5 text-xs font-bold text-accent-cyan">REFURBISHED</span>}
              {product.condition === "preloved" && <span className="rounded-lg bg-purple-500/10 border border-purple-500/20 px-3 py-1.5 text-xs font-bold text-purple-400">PRELOVED</span>}
              {product.inStock ? (
                <span className="rounded-lg bg-green-500/10 border border-green-500/20 px-3 py-1.5 text-xs font-bold text-green-400">IN STOCK</span>
              ) : (
                <span className="rounded-lg bg-red-500/10 border border-red-500/20 px-3 py-1.5 text-xs font-bold text-red-400">OUT OF STOCK</span>
              )}
            </div>

            <h1 className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl">{product.name}</h1>

            <div className="mt-4 flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`h-5 w-5 ${i < Math.floor(product.rating) ? "fill-brand-orange text-brand-orange" : "fill-surface-400 text-surface-400"}`} />
                ))}
              </div>
              <span className="text-sm text-text-tertiary">{product.rating} ({product.reviewCount} reviews)</span>
            </div>

            <div className="mt-6 flex items-baseline gap-3">
              <span className="text-4xl font-bold text-accent-cyan">{formatPrice(product.price)}</span>
              {hasDiscount && (
                <>
                  <span className="text-xl text-text-muted line-through">{formatPrice(product.originalPrice!)}</span>
                  <span className="rounded-lg bg-red-500/10 border border-red-500/20 px-3 py-1 text-sm font-bold text-red-400">
                    Save {getDiscountPercentage(product.originalPrice!, product.price)}%
                  </span>
                </>
              )}
            </div>

            <p className="mt-6 text-text-secondary leading-relaxed">{product.longDescription || product.description}</p>

            {product.specs && (
              <div className="mt-6 rounded-2xl bg-surface-700/50 border border-white/5 p-5">
                <h3 className="text-sm font-semibold text-text-primary mb-3">Specifications</h3>
                <dl className="space-y-2.5">
                  {Object.entries(product.specs).map(([key, value]) => (
                    <div key={key} className="flex justify-between text-sm">
                      <dt className="text-text-tertiary">{key}</dt>
                      <dd className="font-medium text-text-primary">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center rounded-xl bg-surface-700/50 border border-white/10">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-3 text-text-tertiary hover:text-white transition-colors">
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-12 text-center text-sm font-semibold text-white">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-3 text-text-tertiary hover:text-white transition-colors">
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <button onClick={handleAddToCart} className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-brand-orange px-8 py-3.5 text-sm font-semibold text-white glow-orange hover:bg-brand-orange-light transition-all duration-300">
                <ShoppingCart className="h-4 w-4" />
                Add to Cart — {formatPrice(product.price * quantity)}
              </button>
            </div>

            <a
              href={`https://wa.me/27XXXXXXXXX?text=Hi, I'm interested in ${product.name} (${formatPrice(product.price)})`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-green-600/10 border border-green-500/20 px-6 py-3.5 text-sm font-semibold text-green-400 hover:bg-green-600/20 transition-all"
            >
              <MessageCircle className="h-4 w-4" />
              Enquire on WhatsApp
            </a>

            <div className="mt-8 grid grid-cols-3 gap-3">
              {[
                { icon: <Truck className="h-5 w-5" />, text: "Free delivery over R2k", color: "text-accent-cyan" },
                { icon: <Shield className="h-5 w-5" />, text: "30-day warranty", color: "text-brand-orange" },
                { icon: <RefreshCcw className="h-5 w-5" />, text: "Easy returns", color: "text-green-400" },
              ].map((item) => (
                <div key={item.text} className="flex flex-col items-center text-center gap-2 rounded-2xl bg-surface-700/50 border border-white/5 p-4">
                  <span className={item.color}>{item.icon}</span>
                  <span className="text-xs font-medium text-text-secondary">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <div className="mt-20 border-t border-white/5 pt-14">
            <h2 className="mb-8 text-2xl font-bold text-white">Related Products</h2>
            <div className="grid gap-6 grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
