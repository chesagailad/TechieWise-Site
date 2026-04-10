"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import {
  ShoppingCart,
  Menu,
  X,
  Search,
  Phone,
  ChevronDown,
  Zap,
} from "lucide-react";
import { useCart } from "./CartProvider";
import { categories } from "@/data/categories";

export default function Header() {
  const { totalItems } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [shopDropdown, setShopDropdown] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      {/* Promo bar */}
      <div className="bg-gradient-to-r from-brand-orange to-brand-orange-dark">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs font-medium text-white">
          <div className="flex items-center gap-2">
            <Zap className="h-3 w-3" />
            <span>Free delivery on orders over R2,000</span>
          </div>
          <div className="hidden sm:flex items-center gap-4">
            <span>30-day warranty on all products</span>
            <span className="opacity-40">|</span>
            <div className="flex items-center gap-1">
              <Phone className="h-3 w-3" />
              <span>+27 XX XXX XXXX</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav className="glass border-b border-white/5">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex h-16 items-center justify-between gap-4">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0">
              <Image
                src="/logo.png"
                alt="TechieWise"
                width={180}
                height={45}
                className="h-10 w-auto"
                priority
              />
            </Link>

            {/* Desktop nav links */}
            <div className="hidden lg:flex items-center gap-1">
              <Link
                href="/"
                className="rounded-lg px-4 py-2 text-sm font-medium text-text-secondary hover:text-white hover:bg-white/5 transition-all"
              >
                Home
              </Link>
              <div
                className="relative"
                onMouseEnter={() => setShopDropdown(true)}
                onMouseLeave={() => setShopDropdown(false)}
              >
                <Link
                  href="/shop"
                  className="flex items-center gap-1 rounded-lg px-4 py-2 text-sm font-medium text-text-secondary hover:text-white hover:bg-white/5 transition-all"
                >
                  Shop
                  <ChevronDown className="h-3.5 w-3.5" />
                </Link>
                {shopDropdown && (
                  <div className="absolute top-full left-0 mt-1 w-60 rounded-xl glass p-2 shadow-2xl">
                    <Link
                      href="/shop"
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-text-secondary hover:text-white hover:bg-white/5 transition-all"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-orange/10 text-brand-orange text-xs font-bold">All</span>
                      All Products
                    </Link>
                    <div className="my-1 border-t border-white/5" />
                    {categories.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/shop?category=${cat.slug}`}
                        className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-text-secondary hover:text-white hover:bg-white/5 transition-all"
                      >
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-cyan/10 text-accent-cyan text-xs">
                          {cat.name[0]}
                        </span>
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              <Link
                href="/about"
                className="rounded-lg px-4 py-2 text-sm font-medium text-text-secondary hover:text-white hover:bg-white/5 transition-all"
              >
                About
              </Link>
              <Link
                href="/contact"
                className="rounded-lg px-4 py-2 text-sm font-medium text-text-secondary hover:text-white hover:bg-white/5 transition-all"
              >
                Contact
              </Link>
            </div>

            {/* Search bar */}
            <div className="hidden md:flex flex-1 max-w-md mx-4">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full rounded-xl bg-white/5 border border-white/10 py-2.5 pl-4 pr-10 text-sm text-white placeholder-text-tertiary outline-none focus:border-accent-cyan/50 focus:bg-white/[0.07] focus:ring-1 focus:ring-accent-cyan/20 transition-all"
                />
                <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-tertiary" />
              </div>
            </div>

            {/* Cart + mobile toggle */}
            <div className="flex items-center gap-3">
              <Link
                href="/cart"
                className="relative flex items-center gap-2 rounded-xl bg-brand-orange px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-orange-light transition-all glow-orange"
              >
                <ShoppingCart className="h-4 w-4" />
                <span className="hidden sm:inline">Cart</span>
                {totalItems > 0 && (
                  <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-accent-cyan text-[10px] font-bold text-surface-900">
                    {totalItems}
                  </span>
                )}
              </Link>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden rounded-lg p-2 text-text-secondary hover:text-white hover:bg-white/5 transition-all"
              >
                {mobileOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile nav */}
          {mobileOpen && (
            <div className="border-t border-white/5 py-4 lg:hidden">
              <div className="mb-3">
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full rounded-xl bg-white/5 border border-white/10 py-2.5 pl-4 pr-10 text-sm text-white placeholder-text-tertiary outline-none focus:border-accent-cyan/50"
                />
              </div>
              <div className="flex flex-col gap-1">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-text-secondary hover:text-white hover:bg-white/5"
                >
                  Home
                </Link>
                <Link
                  href="/shop"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-text-secondary hover:text-white hover:bg-white/5"
                >
                  All Products
                </Link>
                {categories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/shop?category=${cat.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-6 py-2 text-sm text-text-tertiary hover:text-white hover:bg-white/5"
                  >
                    {cat.name}
                  </Link>
                ))}
                <Link
                  href="/about"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-text-secondary hover:text-white hover:bg-white/5"
                >
                  About
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-text-secondary hover:text-white hover:bg-white/5"
                >
                  Contact
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
