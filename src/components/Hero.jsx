"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Play, Trophy } from "lucide-react";
import { HERO_STATS } from "@/data/fitbeginData";
import { AnimatedCounter } from "./MotionPrimitives";

export default function Hero({ onOpenJoin, onOpenVideo }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28 overflow-hidden bg-[radial-gradient(ellipse_at_top_left,#FCEEE5_0%,#F6F4FF_45%,#EEF2FF_100%)]"
    >
      {/* Subtle Watermark & Background Decor */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-display font-black text-[18vw] lg:text-[13rem] tracking-widest text-[#7028F5]/[0.035] leading-none"
      >
        FITNESS
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 text-[#4D458D] text-xs font-bold tracking-[0.18em] uppercase mb-5"
            >
              <span className="w-5 h-[2px] rounded-full bg-[#4D458D]" />
              UNLEASH YOUR POTENTIAL
            </motion.div>

            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="font-display text-[clamp(2.25rem,6vw,3.85rem)] font-extrabold tracking-tight text-[#4D458D] leading-[1.06]"
            >
              Once you start{" "}
              <span
                className="block font-sans font-bold tracking-wide uppercase my-1 text-transparent"
                style={{
                  WebkitTextStroke: "1.6px #4D458D",
                  paintOrder: "stroke fill",
                }}
              >
                EXERCISING
              </span>
              Never Stop
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-6 text-base sm:text-lg text-[#77758A] max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              A healthier, stronger and happier you starts here. Join our fitness
              club and achieve your goals with expert trainers and modern
              facilities.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5 sm:gap-4"
            >
              <button
                type="button"
                onClick={() => onOpenJoin()}
                className="group inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3.5 sm:py-4 rounded-full bg-gradient-purple text-white font-semibold text-sm sm:text-base shadow-lg shadow-[#7028F5]/30 hover:shadow-xl hover:shadow-[#7028F5]/40 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer active:scale-[0.98]"
              >
                Get Started
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                type="button"
                onClick={onOpenVideo}
                className="group inline-flex items-center justify-center gap-3 min-h-[48px] px-6 py-3.5 sm:py-4 rounded-full bg-white border border-[#EEE8FF] text-[#17152B] font-semibold text-sm sm:text-base shadow-sm hover:border-[#7028F5]/40 hover:bg-[#EEE8FF]/40 transition-all duration-200 cursor-pointer"
              >
                <span className="w-8 h-8 rounded-full bg-[#EEE8FF] text-[#7028F5] flex items-center justify-center group-hover:bg-[#7028F5] group-hover:text-white transition-colors">
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </span>
                Watch Video
              </button>
            </motion.div>

            {/* Statistics */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="mt-10 sm:mt-12 pt-8 border-t border-[#EEE8FF] grid grid-cols-2 sm:flex items-center justify-center lg:justify-start gap-6 sm:gap-14"
            >
              {HERO_STATS.map((stat, idx) => (
                <div key={stat.label} className="relative">
                  {idx > 0 && (
                    <span className="hidden sm:block absolute -left-7 top-1/2 -translate-y-1/2 w-px h-10 bg-[#EEE8FF]" />
                  )}
                  <div className="font-display text-3xl sm:text-4xl font-extrabold text-[#17152B]">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-[#77758A] mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Athlete Visual */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[480px] aspect-[4/4.3] flex items-center justify-center"
            >
              {/* Outer Glowing Dashed Ring */}
              <div
                aria-hidden="true"
                className="absolute right-2 top-2 w-[78%] h-[78%] rounded-full border-[1.5px] border-dashed border-[#A79CE2]/70"
              />
              <div
                aria-hidden="true"
                className="absolute top-2 left-1/2 -translate-x-1/2 w-36 h-6 rounded-t-2xl bg-[#DCD6F7]"
              />

              {/* Geometric Purple Shield Container (behind transparent athlete) */}
              <div className="relative w-[82%] h-[82%] mt-8 rounded-t-2xl rounded-b-[11rem] bg-gradient-to-b from-[#9381DC] via-[#7E6AD2] to-[#6D56C6] border border-white/40 shadow-2xl shadow-[#6D56C6]/25">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-t-2xl rounded-b-[11rem] bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.22),transparent_55%)]"
                />
              </div>

              {/* Transparent Athlete Cutout Overlapping Shield */}
              <div className="pointer-events-none absolute inset-x-0 -top-2 bottom-4 flex items-center justify-center">
                <div className="relative w-[88%] h-full">
                  <Image
                    src="/images/hero-athlete-cutout.png"
                    alt="FitBegin female athlete mid-stride jumping in studio"
                    fill
                    priority
                    sizes="(max-width: 768px) 90vw, 460px"
                    className="object-contain object-top drop-shadow-[0_18px_28px_rgba(23,21,43,0.18)]"
                  />
                </div>
              </div>

              {/* Floating Stat Badge: 100% Guaranteed */}
              <motion.div
                animate={shouldReduceMotion ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-2 sm:left-4 bottom-6 sm:bottom-10 bg-white border border-[#EEE8FF] rounded-2xl px-4 py-3 shadow-xl shadow-[#17152B]/10 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-amber-50 text-amber-500 flex items-center justify-center">
                  <Trophy className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display text-sm font-extrabold text-[#17152B]">
                    100%
                  </div>
                  <div className="text-[11px] font-medium text-[#77758A]">
                    Guaranteed
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
