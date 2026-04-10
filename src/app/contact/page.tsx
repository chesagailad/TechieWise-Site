"use client";

import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Clock,
  Send,
  CheckCircle,
  Sparkles,
} from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClasses = "w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder-text-muted outline-none focus:border-accent-cyan/50 focus:ring-1 focus:ring-accent-cyan/20 transition-all";

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-surface-800 py-16 sm:py-20">
        <div className="absolute inset-0 mesh-gradient" />
        <div className="absolute inset-0 grid-pattern" />
        <div className="relative mx-auto max-w-7xl px-4 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full glass-light px-4 py-2 text-sm">
            <Sparkles className="h-4 w-4 text-accent-cyan" />
            <span className="text-text-secondary">Get in Touch</span>
          </div>
          <h1 className="text-4xl font-bold text-white sm:text-5xl">
            Contact Us
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-text-secondary">
            Have a question, need a quote, or want to know more about a product?
            We&apos;d love to hear from you.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-12 lg:grid-cols-5">
            {/* Contact Info */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-white mb-6">
                Contact Information
              </h2>

              <div className="space-y-5">
                {[
                  { icon: <Phone className="h-5 w-5" />, label: "Phone", value: "+27 XX XXX XXXX" },
                  { icon: <Mail className="h-5 w-5" />, label: "Email", value: "info@techiewise.co.za" },
                  { icon: <MapPin className="h-5 w-5" />, label: "Location", value: "South Africa" },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-brand-orange/10 border border-brand-orange/20 text-brand-orange">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-text-primary">{item.label}</p>
                      <p className="text-sm text-text-tertiary">{item.value}</p>
                    </div>
                  </div>
                ))}
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-brand-orange/10 border border-brand-orange/20 text-brand-orange">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-text-primary">Business Hours</p>
                    <p className="text-sm text-text-tertiary">Mon – Fri: 08:00 – 17:00</p>
                    <p className="text-sm text-text-tertiary">Sat: 09:00 – 13:00</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 rounded-2xl bg-green-500/5 border border-green-500/10 p-5">
                <h3 className="text-sm font-semibold text-green-400 mb-2">
                  Quick Response via WhatsApp
                </h3>
                <p className="text-sm text-text-tertiary mb-4">
                  For the fastest response, send us a WhatsApp message. We typically respond within minutes.
                </p>
                <a
                  href="https://wa.me/27XXXXXXXXX?text=Hi TechieWise, I have a question about your products."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-green-600/10 border border-green-500/20 px-5 py-2.5 text-sm font-semibold text-green-400 hover:bg-green-600/20 transition-all"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              {submitted ? (
                <div className="flex h-full items-center justify-center rounded-2xl bg-surface-700/50 border border-white/5 p-12">
                  <div className="text-center">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-500/10 border border-green-500/20">
                      <CheckCircle className="h-8 w-8 text-green-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white">Message Sent!</h3>
                    <p className="mt-2 text-text-tertiary">
                      Thanks for reaching out. We&apos;ll get back to you within 24 hours.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl bg-surface-700/50 border border-white/5 p-6 sm:p-8">
                  <h2 className="text-xl font-bold text-white mb-6">
                    Send Us a Message
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="block text-sm font-medium text-text-secondary mb-1.5">Your Name *</label>
                        <input type="text" required className={inputClasses} />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-text-secondary mb-1.5">Email Address *</label>
                        <input type="email" required className={inputClasses} />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-1.5">Phone Number</label>
                      <input type="tel" className={inputClasses} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-1.5">Subject *</label>
                      <select required className={inputClasses}>
                        <option value="">Select a topic</option>
                        <option>Product Inquiry</option>
                        <option>Custom PC Build Quote</option>
                        <option>Order Status</option>
                        <option>Warranty / Returns</option>
                        <option>Bulk Order</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-1.5">Message *</label>
                      <textarea required rows={5} className={`${inputClasses} resize-none`} />
                    </div>
                    <button
                      type="submit"
                      className="flex items-center gap-2 rounded-xl bg-brand-orange px-8 py-3.5 text-sm font-semibold text-white glow-orange hover:bg-brand-orange-light transition-all"
                    >
                      <Send className="h-4 w-4" />
                      Send Message
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
