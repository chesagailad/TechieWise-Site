import Link from "next/link";
import {
  ArrowRight,
  Shield,
  Truck,
  RefreshCcw,
  Headphones,
  Zap,
  Monitor,
  Cpu,
  HardDrive,
  CircuitBoard,
  Star,
  Sparkles,
  BadgeCheck,
} from "lucide-react";
import { prisma } from "@/lib/db";
import ProductCard from "@/components/ProductCard";

const iconMap: Record<string, React.ReactNode> = {
  Monitor: <Monitor className="h-6 w-6" />,
  MonitorSmartphone: <Monitor className="h-6 w-6" />,
  Cpu: <Cpu className="h-6 w-6" />,
  HardDrive: <HardDrive className="h-6 w-6" />,
  CircuitBoard: <CircuitBoard className="h-6 w-6" />,
  Usb: <HardDrive className="h-6 w-6" />,
};

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [categories, featuredProducts, deals, newArrivals] = await Promise.all([
    prisma.category.findMany({
      include: { _count: { select: { products: true } } },
      orderBy: { name: "asc" },
    }),
    prisma.product.findMany({
      where: { featured: true },
      include: { category: true },
    }),
    prisma.product.findMany({
      where: { dealOfDay: true },
      include: { category: true },
    }),
    prisma.product.findMany({
      where: { newArrival: true },
      include: { category: true },
    }),
  ]);

  const mapProduct = (p: typeof featuredProducts[number]) => ({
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
    featured: p.featured,
    newArrival: p.newArrival,
    dealOfDay: p.dealOfDay,
  });

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-surface-900">
        <div className="absolute inset-0 mesh-gradient" />
        <div className="absolute inset-0 grid-pattern" />
        {/* Decorative orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent-cyan/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "3s" }} />

        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:py-32 lg:py-40">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full glass-light px-4 py-2 text-sm">
              <Sparkles className="h-4 w-4 text-accent-cyan" />
              <span className="text-text-secondary">Quality tech at unbeatable prices</span>
              <span className="ml-2 rounded-full bg-brand-orange/20 px-2.5 py-0.5 text-xs font-semibold text-brand-orange">
                NEW STOCK
              </span>
            </div>
            <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Premium Tech.{" "}
              <span className="bg-gradient-to-r from-brand-orange via-brand-orange-light to-accent-cyan bg-clip-text text-transparent">
                Smart Prices.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-text-secondary sm:text-xl">
              Discover our curated selection of preloved and brand new
              computers, monitors, and accessories — every device tested,
              verified, and backed by our 30-day warranty.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-orange px-8 py-4 text-base font-semibold text-white glow-orange hover:bg-brand-orange-light transition-all duration-300 hover:scale-[1.02]"
              >
                Shop Now
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 rounded-xl glass-light px-8 py-4 text-base font-semibold text-white hover:bg-white/10 transition-all duration-300"
              >
                Why TechieWise?
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-14 flex flex-wrap gap-8">
              {[
                { value: "500+", label: "Products Sold" },
                { value: "30-Day", label: "Warranty" },
                { value: "4.8★", label: "Customer Rating" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-bold text-accent-cyan">{stat.value}</p>
                  <p className="text-sm text-text-tertiary">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="border-y border-white/5 bg-surface-800">
        <div className="mx-auto max-w-7xl px-4 py-6">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {[
              { icon: <Truck className="h-5 w-5" />, title: "Free Delivery", desc: "On orders over R2,000", color: "text-accent-cyan" },
              { icon: <Shield className="h-5 w-5" />, title: "30-Day Warranty", desc: "On all products", color: "text-brand-orange" },
              { icon: <RefreshCcw className="h-5 w-5" />, title: "Easy Returns", desc: "Hassle-free process", color: "text-green-400" },
              { icon: <Headphones className="h-5 w-5" />, title: "Expert Support", desc: "WhatsApp & phone", color: "text-purple-400" },
            ].map((item) => (
              <div key={item.title} className="flex items-center gap-3">
                <div className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-white/5 ${item.color}`}>
                  {item.icon}
                </div>
                <div>
                  <p className="text-sm font-semibold text-text-primary">{item.title}</p>
                  <p className="text-xs text-text-tertiary">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-surface-900 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">Shop by Category</h2>
            <p className="mt-3 text-text-tertiary">Find exactly what you need</p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/shop?category=${cat.slug}`}
                className="group flex flex-col items-center rounded-2xl bg-surface-700/50 border border-white/5 p-6 text-center hover:border-accent-cyan/30 hover:bg-surface-600/50 transition-all duration-500"
              >
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-cyan/10 text-accent-cyan group-hover:bg-brand-orange/10 group-hover:text-brand-orange transition-all duration-500">
                  {iconMap[cat.icon] || <Monitor className="h-6 w-6" />}
                </div>
                <h3 className="text-sm font-semibold text-text-primary group-hover:text-accent-cyan transition-colors">
                  {cat.name}
                </h3>
                <p className="mt-1 text-xs text-text-muted">
                  {cat._count.products} products
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Deals of the Day */}
      {deals.length > 0 && (
        <section className="relative bg-surface-800 py-20 overflow-hidden">
          <div className="absolute inset-0 mesh-gradient opacity-50" />
          <div className="relative mx-auto max-w-7xl px-4">
            <div className="mb-12 flex items-end justify-between">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-red-500/10 border border-red-500/20 px-4 py-1.5 text-xs font-bold text-red-400 pulse-glow">
                  <Zap className="h-3.5 w-3.5" /> HOT DEALS
                </div>
                <h2 className="text-3xl font-bold text-white sm:text-4xl">Deals of the Day</h2>
                <p className="mt-2 text-text-tertiary">Limited time offers — grab them before they&apos;re gone</p>
              </div>
              <Link href="/shop" className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-white/5 border border-white/10 px-5 py-2.5 text-sm font-medium text-text-secondary hover:text-white hover:bg-white/10 transition-all">
                View All <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {deals.map((product) => (
                <ProductCard key={product.id} product={mapProduct(product)} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Products */}
      <section className="bg-surface-900 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-bold text-white sm:text-4xl">Featured Products</h2>
              <p className="mt-2 text-text-tertiary">Our most popular items, handpicked for you</p>
            </div>
            <Link href="/shop" className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-white/5 border border-white/10 px-5 py-2.5 text-sm font-medium text-text-secondary hover:text-white hover:bg-white/10 transition-all">
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={mapProduct(product)} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-surface-800 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="relative overflow-hidden rounded-3xl gradient-border">
            <div className="relative bg-gradient-to-br from-surface-700 to-surface-800 px-8 py-14 sm:px-16 sm:py-20">
              <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-orange/5 to-transparent" />
              <div className="absolute bottom-0 left-0 w-1/3 h-full bg-gradient-to-r from-accent-cyan/5 to-transparent" />
              <div className="relative max-w-xl">
                <div className="mb-4 inline-flex items-center gap-2 text-accent-cyan">
                  <BadgeCheck className="h-5 w-5" />
                  <span className="text-sm font-semibold">CUSTOM BUILDS</span>
                </div>
                <h2 className="text-3xl font-bold text-white sm:text-4xl">Need a Custom PC Build?</h2>
                <p className="mt-4 text-lg text-text-secondary">
                  Tell us your requirements and budget, and we&apos;ll put together the perfect system for you.
                </p>
                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <Link href="/contact" className="inline-flex items-center justify-center rounded-xl bg-brand-orange px-6 py-3.5 text-sm font-semibold text-white glow-orange hover:bg-brand-orange-light transition-all">
                    Get a Quote
                  </Link>
                  <a href="https://wa.me/27XXXXXXXXX" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-xl glass-light px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-all">
                    WhatsApp Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      {newArrivals.length > 0 && (
        <section className="bg-surface-900 py-20">
          <div className="mx-auto max-w-7xl px-4">
            <div className="mb-12 flex items-end justify-between">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-green-500/10 border border-green-500/20 px-4 py-1.5 text-xs font-bold text-green-400">
                  <Sparkles className="h-3.5 w-3.5" /> JUST IN
                </div>
                <h2 className="text-3xl font-bold text-white sm:text-4xl">New Arrivals</h2>
                <p className="mt-2 text-text-tertiary">Fresh stock just added</p>
              </div>
              <Link href="/shop" className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-white/5 border border-white/10 px-5 py-2.5 text-sm font-medium text-text-secondary hover:text-white hover:bg-white/10 transition-all">
                View All <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-6 grid-cols-2 lg:grid-cols-4">
              {newArrivals.map((product) => (
                <ProductCard key={product.id} product={mapProduct(product)} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      <section className="bg-surface-800 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">What Our Customers Say</h2>
            <p className="mt-3 text-text-tertiary">Trusted by hundreds of happy customers across South Africa</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { name: "Thabo M.", location: "Johannesburg", text: "Bought a Core i5 desktop for my small business. Excellent condition and great price. Will definitely shop here again!", rating: 5 },
              { name: "Naledi K.", location: "Pretoria", text: "The complete desktop set was perfect for my kids' homework and studies. Delivery was fast and the team was very helpful.", rating: 5 },
              { name: "James v.d. Berg", location: "Cape Town", text: "Great value for money on the RAM upgrades. My old PC runs like new now. TechieWise is my go-to for affordable tech.", rating: 4 },
            ].map((review) => (
              <div key={review.name} className="rounded-2xl bg-surface-700/50 border border-white/5 p-6 hover:border-white/10 transition-all duration-300">
                <div className="mb-3 flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`h-4 w-4 ${i < review.rating ? "fill-brand-orange text-brand-orange" : "fill-surface-400 text-surface-400"}`} />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-text-secondary">&ldquo;{review.text}&rdquo;</p>
                <div className="mt-5 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-orange to-accent-cyan text-sm font-bold text-white">
                    {review.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-text-primary">{review.name}</p>
                    <p className="text-xs text-text-tertiary">{review.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="relative bg-surface-900 py-20 overflow-hidden">
        <div className="absolute inset-0 mesh-gradient" />
        <div className="relative mx-auto max-w-7xl px-4 text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">Stay in the Loop</h2>
          <p className="mt-3 text-text-tertiary">Get notified about new arrivals, deals, and exclusive offers.</p>
          <form className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 rounded-xl bg-white/5 border border-white/10 px-5 py-3.5 text-sm text-white placeholder-text-tertiary outline-none focus:border-accent-cyan/50 focus:ring-1 focus:ring-accent-cyan/20 transition-all"
            />
            <button type="submit" className="rounded-xl bg-brand-orange px-6 py-3.5 text-sm font-semibold text-white hover:bg-brand-orange-light glow-orange transition-all">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
