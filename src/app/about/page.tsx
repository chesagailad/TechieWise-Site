import {
  Shield,
  Truck,
  RefreshCcw,
  Award,
  Users,
  Target,
  Heart,
  CheckCircle,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about TechieWise — South Africa's trusted source for quality preloved and brand new tech devices at affordable prices.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-surface-800 py-20 sm:py-28">
        <div className="absolute inset-0 mesh-gradient" />
        <div className="absolute inset-0 grid-pattern" />
        <div className="relative mx-auto max-w-7xl px-4 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full glass-light px-4 py-2 text-sm">
            <Sparkles className="h-4 w-4 text-accent-cyan" />
            <span className="text-text-secondary">Our Story</span>
          </div>
          <h1 className="text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
            About <span className="bg-gradient-to-r from-brand-orange to-accent-cyan bg-clip-text text-transparent">TechieWise</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-text-secondary">
            Making quality technology accessible and affordable for every South African. We believe everyone deserves reliable tech.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">Our Story</h2>
            <div className="mt-6 space-y-4 text-text-secondary leading-relaxed">
              <p>
                TechieWise was born from a simple observation: quality technology
                shouldn&apos;t come with an unaffordable price tag. In a world where
                tech becomes outdated so quickly, countless perfectly functional
                devices end up unused while many people still can&apos;t access basic
                computing tools.
              </p>
              <p>
                We bridge that gap by sourcing, testing, and offering preloved
                and brand new tech devices at prices that make sense. Every
                product that leaves our hands is thoroughly inspected, cleaned,
                and backed by our warranty — because affordable shouldn&apos;t mean
                unreliable.
              </p>
              <p>
                From students setting up their first study desk, to small
                businesses needing reliable workstations, to families wanting a
                home computer — we&apos;re here to make it happen.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-surface-800 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">What We Stand For</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: <Target className="h-6 w-6" />, title: "Affordability", desc: "Tech at prices that don't break the bank. Preloved doesn't mean poor quality.", color: "text-brand-orange", bg: "bg-brand-orange/10 border-brand-orange/20" },
              { icon: <Award className="h-6 w-6" />, title: "Quality Assured", desc: "Every device is tested and verified before it reaches you. No surprises.", color: "text-accent-cyan", bg: "bg-accent-cyan/10 border-accent-cyan/20" },
              { icon: <Heart className="h-6 w-6" />, title: "Sustainability", desc: "By giving devices a second life, we reduce e-waste and help the environment.", color: "text-green-400", bg: "bg-green-500/10 border-green-500/20" },
              { icon: <Users className="h-6 w-6" />, title: "Community First", desc: "We serve real people with real needs. Our support is personal and human.", color: "text-purple-400", bg: "bg-purple-500/10 border-purple-500/20" },
            ].map((value) => (
              <div
                key={value.title}
                className="rounded-2xl bg-surface-700/50 border border-white/5 p-6 text-center hover:border-white/10 transition-all duration-300"
              >
                <div className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border ${value.bg} ${value.color}`}>
                  {value.icon}
                </div>
                <h3 className="text-lg font-semibold text-white">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm text-text-tertiary leading-relaxed">
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">Why Shop With Us?</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: <Shield className="h-5 w-5" />, title: "30-Day Warranty", desc: "All products come with a 30-day warranty for your peace of mind.", color: "text-brand-orange" },
              { icon: <Truck className="h-5 w-5" />, title: "Free Delivery", desc: "Enjoy free delivery nationwide on orders over R2,000.", color: "text-accent-cyan" },
              { icon: <RefreshCcw className="h-5 w-5" />, title: "Easy Returns", desc: "Not satisfied? Our hassle-free return process has you covered.", color: "text-green-400" },
              { icon: <CheckCircle className="h-5 w-5" />, title: "Tested & Verified", desc: "Every preloved device goes through rigorous quality checks.", color: "text-purple-400" },
              { icon: <Users className="h-5 w-5" />, title: "Personal Support", desc: "Reach us on WhatsApp, phone, or email. Real people, real help.", color: "text-yellow-400" },
              { icon: <Award className="h-5 w-5" />, title: "Best Prices in SA", desc: "Competitive pricing on all products, new and preloved.", color: "text-pink-400" },
            ].map((item) => (
              <div
                key={item.title}
                className="flex gap-4 rounded-2xl bg-surface-700/50 border border-white/5 p-5 hover:border-white/10 transition-all duration-300"
              >
                <div className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-white/5 ${item.color}`}>
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-text-tertiary">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 mesh-gradient" />
        <div className="relative mx-auto max-w-7xl px-4">
          <div className="rounded-3xl gradient-border">
            <div className="rounded-3xl bg-gradient-to-br from-surface-700 to-surface-800 px-8 py-14 sm:px-16 text-center">
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                Ready to find your next device?
              </h2>
              <p className="mt-3 text-lg text-text-secondary">
                Browse our collection or reach out — we&apos;re happy to help.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
                <Link
                  href="/shop"
                  className="inline-flex items-center justify-center rounded-xl bg-brand-orange px-8 py-3.5 text-sm font-semibold text-white glow-orange hover:bg-brand-orange-light transition-all"
                >
                  Browse Products
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-xl glass-light px-8 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-all"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
