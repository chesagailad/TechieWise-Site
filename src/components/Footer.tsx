import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { categories } from "@/data/categories";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5">
      <div className="absolute inset-0 mesh-gradient pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-4 py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Image
              src="/logo.png"
              alt="TechieWise"
              width={160}
              height={40}
              className="h-9 w-auto brightness-0 invert mb-5"
            />
            <p className="text-sm text-text-tertiary leading-relaxed mb-5">
              South Africa&apos;s trusted source for quality preloved and brand new
              tech devices at unbeatable prices.
            </p>
            <a
              href="https://wa.me/27XXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-green-600/10 border border-green-500/20 px-4 py-2.5 text-sm font-medium text-green-400 hover:bg-green-600/20 hover:text-green-300 transition-all"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-brand-orange">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {[
                { name: "Home", href: "/" },
                { name: "Shop All", href: "/shop" },
                { name: "About Us", href: "/about" },
                { name: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-text-tertiary hover:text-brand-orange transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-accent-cyan">
              Categories
            </h3>
            <ul className="space-y-2.5">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/shop?category=${cat.slug}`}
                    className="text-sm text-text-tertiary hover:text-accent-cyan transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-brand-orange">
              Contact Us
            </h3>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-brand-orange/10">
                  <Phone className="h-3.5 w-3.5 text-brand-orange" />
                </div>
                <span className="text-sm text-text-tertiary">
                  +27 XX XXX XXXX
                </span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-brand-orange/10">
                  <Mail className="h-3.5 w-3.5 text-brand-orange" />
                </div>
                <span className="text-sm text-text-tertiary">
                  info@techiewise.co.za
                </span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-brand-orange/10">
                  <MapPin className="h-3.5 w-3.5 text-brand-orange" />
                </div>
                <span className="text-sm text-text-tertiary">
                  South Africa
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-muted">
            &copy; {new Date().getFullYear()} TechieWise. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-text-muted">
            <Link href="/about" className="hover:text-brand-orange transition-colors">
              Privacy Policy
            </Link>
            <Link href="/about" className="hover:text-brand-orange transition-colors">
              Terms of Service
            </Link>
            <Link href="/about" className="hover:text-brand-orange transition-colors">
              Returns
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
