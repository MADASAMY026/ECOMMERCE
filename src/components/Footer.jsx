"use client";

import { useEffect, useState } from "react";
import {
  ArrowUp,
  CheckCircle2,
  Dumbbell,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from "lucide-react";

export default function Footer({ onOpenSupport }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', message: string }
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmed)) {
      setStatus({
        type: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }
    setStatus({
      type: "success",
      message: "Subscribed! Check your inbox for your FitBegin welcome guide.",
    });
    setEmail("");
  };

  const scrollToSection = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer id="contact" className="bg-[#090B1A] text-white pt-16 sm:pt-20 pb-10 relative overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/10">
          {/* Left: Brand Info */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("#home");
              }}
              className="inline-flex items-center gap-2.5"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-purple flex items-center justify-center text-white shadow-lg shadow-[#7028F5]/30">
                <Dumbbell className="w-5 h-5" />
              </div>
              <span className="font-display text-xl font-extrabold tracking-tight">
                FIT<span className="text-[#A855F7]">BEGIN</span>
              </span>
            </a>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Transform your body and elevate your mindset at FitBegin. World-class
              coaching, modern equipment, and an empowering community.
            </p>

            <div className="space-y-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#A855F7]" />
                <span>450 Wellness Blvd, Suite 200, New York, NY</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#A855F7]" />
                <span>+1 (555) 234-8910</span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-1">
              {[
                { Icon: Instagram, label: "Instagram", href: "https://instagram.com" },
                { Icon: Twitter, label: "Twitter", href: "https://x.com" },
                { Icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#7028F5] text-white flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-white mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              {[
                { label: "Home", href: "#home" },
                { label: "About", href: "#about" },
                { label: "Services", href: "#services" },
                { label: "Trainers", href: "#trainers" },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.href);
                    }}
                    className="hover:text-[#A855F7] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-white mb-5">
              Support
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              {[
                { label: "FAQ", tab: "faq" },
                { label: "Privacy Policy", tab: "privacy" },
                { label: "Terms & Conditions", tab: "terms" },
                { label: "Contact", tab: "contact" },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => onOpenSupport(item.tab)}
                    className="hover:text-[#A855F7] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4">
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-white mb-4">
              Newsletter
            </h3>
            <p className="text-sm text-slate-400 mb-4 leading-relaxed">
              Get weekly training tips, nutrition recipes, and exclusive club
              offers delivered straight to your inbox.
            </p>
            <form onSubmit={handleSubscribe} noValidate className="space-y-3">
              <div className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status) setStatus(null);
                    }}
                    placeholder="Enter your email"
                    aria-label="Email address for newsletter"
                    className="w-full pl-10 pr-4 py-3 rounded-full bg-white/10 border border-white/15 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#A855F7]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-full bg-gradient-purple text-white text-sm font-semibold hover:opacity-95 shadow-lg shadow-[#7028F5]/30 transition-all cursor-pointer shrink-0"
                >
                  Subscribe
                </button>
              </div>
              {status && (
                <p
                  role="status"
                  className={`flex items-center gap-1.5 text-xs ${
                    status.type === "success"
                      ? "text-emerald-400"
                      : "text-rose-400"
                  }`}
                >
                  {status.type === "success" && (
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  )}
                  {status.message}
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} FitBegin. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenSupport("privacy")}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenSupport("terms")}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      {showTopBtn && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-gradient-purple text-white shadow-xl shadow-[#7028F5]/35 hover:-translate-y-1 transition-all flex items-center justify-center cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </footer>
  );
}
