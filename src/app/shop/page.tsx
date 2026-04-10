"use client";

import { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { SlidersHorizontal, Grid3X3, X } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import type { Product } from "@/lib/types";

type SortOption = "default" | "price-asc" | "price-desc" | "rating" | "name";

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

interface DbCategory {
  id: string;
  name: string;
  slug: string;
  _count: { products: number };
}

function toProduct(p: DbProduct): Product {
  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    description: p.description,
    price: p.price,
    originalPrice: p.originalPrice ?? undefined,
    image: p.image,
    category: p.category.name,
    categorySlug: p.category.slug,
    rating: p.rating,
    reviewCount: p.reviewCount,
    inStock: p.inStock,
    condition: p.condition as "new" | "preloved" | "refurbished",
  };
}

function ShopContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<DbCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>(categoryParam || "all");
  const [sortBy, setSortBy] = useState<SortOption>("default");
  const [condition, setCondition] = useState<string>("all");
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    Promise.all([
      fetch("/api/products").then((r) => r.json()),
      fetch("/api/categories").then((r) => r.json()),
    ]).then(([prods, cats]) => {
      setProducts(prods.map(toProduct));
      setCategories(cats);
      setLoading(false);
    });
  }, []);

  const filteredProducts = useMemo(() => {
    let result = [...products];
    if (selectedCategory !== "all") result = result.filter((p) => p.categorySlug === selectedCategory);
    if (condition !== "all") result = result.filter((p) => p.condition === condition);
    switch (sortBy) {
      case "price-asc": result.sort((a, b) => a.price - b.price); break;
      case "price-desc": result.sort((a, b) => b.price - a.price); break;
      case "rating": result.sort((a, b) => b.rating - a.rating); break;
      case "name": result.sort((a, b) => a.name.localeCompare(b.name)); break;
    }
    return result;
  }, [products, selectedCategory, sortBy, condition]);

  const activeFilters = (selectedCategory !== "all" ? 1 : 0) + (condition !== "all" ? 1 : 0);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-orange border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Breadcrumb + title */}
      <div className="border-b border-white/5 bg-surface-800">
        <div className="mx-auto max-w-7xl px-4 py-6">
          <nav className="flex items-center gap-2 text-sm text-text-tertiary mb-4">
            <Link href="/" className="hover:text-brand-orange transition-colors">Home</Link>
            <span className="text-text-muted">/</span>
            <span className="text-text-primary font-medium">Shop</span>
            {selectedCategory !== "all" && (
              <>
                <span className="text-text-muted">/</span>
                <span className="text-text-primary font-medium capitalize">
                  {categories.find((c) => c.slug === selectedCategory)?.name}
                </span>
              </>
            )}
          </nav>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white sm:text-3xl">
                {selectedCategory !== "all" ? categories.find((c) => c.slug === selectedCategory)?.name || "Shop" : "All Products"}
              </h1>
              <p className="mt-1 text-sm text-text-tertiary">{filteredProducts.length} product{filteredProducts.length !== 1 && "s"} found</p>
            </div>
            <button onClick={() => setShowFilters(!showFilters)} className="lg:hidden flex items-center gap-2 rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm font-medium text-text-secondary hover:bg-white/10 transition-all">
              <SlidersHorizontal className="h-4 w-4" />Filters
              {activeFilters > 0 && <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-orange text-[10px] font-bold text-white">{activeFilters}</span>}
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="flex gap-8">
          {/* Sidebar */}
          <aside className={`${showFilters ? "block" : "hidden"} lg:block w-full lg:w-64 flex-shrink-0`}>
            <div className="sticky top-28 space-y-6">
              <div className="rounded-2xl bg-surface-700/50 border border-white/5 p-5">
                <h3 className="text-sm font-semibold text-text-primary mb-3">Category</h3>
                <div className="space-y-1">
                  <button onClick={() => setSelectedCategory("all")} className={`block w-full text-left rounded-xl px-3 py-2.5 text-sm transition-all ${selectedCategory === "all" ? "bg-brand-orange/10 text-brand-orange font-medium border border-brand-orange/20" : "text-text-secondary hover:text-white hover:bg-white/5"}`}>
                    All Products
                  </button>
                  {categories.map((cat) => (
                    <button key={cat.slug} onClick={() => setSelectedCategory(cat.slug)} className={`block w-full text-left rounded-xl px-3 py-2.5 text-sm transition-all ${selectedCategory === cat.slug ? "bg-brand-orange/10 text-brand-orange font-medium border border-brand-orange/20" : "text-text-secondary hover:text-white hover:bg-white/5"}`}>
                      {cat.name} <span className="ml-1 text-text-muted">({cat._count.products})</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl bg-surface-700/50 border border-white/5 p-5">
                <h3 className="text-sm font-semibold text-text-primary mb-3">Condition</h3>
                <div className="space-y-1">
                  {[{ value: "all", label: "All" }, { value: "new", label: "Brand New" }, { value: "refurbished", label: "Refurbished" }, { value: "preloved", label: "Preloved" }].map((opt) => (
                    <button key={opt.value} onClick={() => setCondition(opt.value)} className={`block w-full text-left rounded-xl px-3 py-2.5 text-sm transition-all ${condition === opt.value ? "bg-accent-cyan/10 text-accent-cyan font-medium border border-accent-cyan/20" : "text-text-secondary hover:text-white hover:bg-white/5"}`}>
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
              {activeFilters > 0 && (
                <button onClick={() => { setSelectedCategory("all"); setCondition("all"); setSortBy("default"); }} className="flex w-full items-center justify-center gap-2 rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm font-medium text-text-secondary hover:text-white hover:bg-white/10 transition-all">
                  <X className="h-4 w-4" /> Clear All Filters
                </button>
              )}
            </div>
          </aside>

          {/* Products grid */}
          <div className="flex-1">
            <div className="mb-6 flex items-center justify-between rounded-2xl bg-surface-700/50 border border-white/5 px-5 py-3">
              <div className="flex items-center gap-2">
                <Grid3X3 className="h-4 w-4 text-text-muted" />
                <span className="text-sm text-text-tertiary">{filteredProducts.length} results</span>
              </div>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value as SortOption)} className="rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-sm text-text-secondary outline-none focus:border-accent-cyan/50 transition-all">
                <option value="default">Sort: Default</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="name">Name: A-Z</option>
              </select>
            </div>
            {filteredProducts.length > 0 ? (
              <div className="grid gap-6 grid-cols-2 lg:grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl bg-surface-700/50 border border-white/5 p-16 text-center">
                <p className="text-lg font-medium text-text-primary">No products found</p>
                <p className="mt-1 text-sm text-text-tertiary">Try adjusting your filters</p>
                <button onClick={() => { setSelectedCategory("all"); setCondition("all"); }} className="mt-4 inline-flex items-center gap-2 rounded-xl bg-brand-orange px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-orange-light transition-all">
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="flex min-h-[60vh] items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-orange border-t-transparent" /></div>}>
      <ShopContent />
    </Suspense>
  );
}
