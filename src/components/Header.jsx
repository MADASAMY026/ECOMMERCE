"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Dumbbell, Menu, Search, X, ArrowRight } from "lucide-react";
import { NAV_LINKS } from "@/data/fitbeginData";

export default function Header({ onOpenSearch, onOpenJoin }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const sections = NAV_LINKS.map((link) => link.href.replace("#", ""));
      let current = "#home";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            current = `#${id}`;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavClick = (href) => {
    setActiveSection(href);
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#0B0D18]/95 backdrop-blur-lg shadow-[0_8px_30px_rgba(9,11,26,0.25)] border-b border-white/10"
            : "bg-[#0B0D18]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Left: FitBegin Logo */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#home");
              }}
              className="flex items-center gap-2.5 group focus:outline-none"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-purple flex items-center justify-center text-white shadow-md shadow-[#7028F5]/25 group-hover:scale-105 transition-transform duration-200">
                <Dumbbell className="w-5 h-5" />
              </div>
              <span className="font-display text-xl font-extrabold tracking-tight text-white">
                FIT<span className="text-[#A855F7]">BEGIN</span>
              </span>
            </a>

            {/* Center: Desktop Navigation */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-1 px-2.5 py-1.5"
            >
              {NAV_LINKS.map((item) => {
                const isActive = activeSection === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 ${
                      isActive
                        ? "text-white font-semibold"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-x-3 bottom-0.5 h-0.5 rounded-full bg-[#A855F7]"
                      />
                    )}
                    {item.label}
                  </a>
                );
              })}
            </nav>

            {/* Right: Search + Join Now + Mobile Menu Toggle */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onOpenSearch}
                aria-label="Search site"
                className="w-10 h-10 rounded-full border border-white/15 bg-white/5 text-white hover:border-[#A855F7]/60 hover:bg-white/10 flex items-center justify-center transition-all duration-200 cursor-pointer"
              >
                <Search className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onOpenJoin()}
                className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#16192B] hover:bg-[#7028F5] text-white border border-white/20 text-sm font-semibold shadow-md transition-all duration-200 cursor-pointer active:scale-[0.98]"
              >
                Join Now
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={mobileOpen}
                className="lg:hidden w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-[#7028F5] transition-colors cursor-pointer"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-[#090B1A]/50 backdrop-blur-xs lg:hidden"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 max-w-[85vw] bg-white shadow-2xl p-6 flex flex-col justify-between lg:hidden"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#EEE8FF]">
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-xl bg-gradient-purple flex items-center justify-center text-white">
                      <Dumbbell className="w-4 h-4" />
                    </div>
                    <span className="font-display text-lg font-extrabold text-[#17152B]">
                      FIT<span className="text-[#7028F5]">BEGIN</span>
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close drawer"
                    className="w-9 h-9 rounded-full bg-[#EEE8FF] text-[#7028F5] flex items-center justify-center"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-1.5">
                  {NAV_LINKS.map((item) => {
                    const isActive = activeSection === item.href;
                    return (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(item.href);
                        }}
                        className={`px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                          isActive
                            ? "bg-[#EEE8FF] text-[#7028F5]"
                            : "text-[#17152B] hover:bg-slate-50"
                        }`}
                      >
                        {item.label}
                      </a>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-6 border-t border-[#EEE8FF] space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenJoin();
                  }}
                  className="w-full py-3.5 px-5 rounded-full bg-gradient-purple text-white font-semibold text-sm shadow-lg shadow-[#7028F5]/25 flex items-center justify-center gap-2 cursor-pointer"
                >
                  Join Now
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
