"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Cpu, Headphones } from "lucide-react";
import { CLUB_HIGHLIGHTS } from "@/data/fitbeginData";
import { FadeInUp } from "./MotionPrimitives";

export default function FitnessClub({ onOpenJoin }) {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInUp>
          <div className="relative rounded-[2.5rem] bg-[#0B0F29] text-white p-7 sm:p-12 lg:p-16 overflow-hidden shadow-2xl shadow-[#0B0F29]/30">
            {/* Purple Ambient Lighting */}
            <div
              aria-hidden="true"
              className="absolute -top-32 -left-24 w-96 h-96 rounded-full bg-[#7028F5]/30 blur-[120px] pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-32 -right-24 w-96 h-96 rounded-full bg-[#A855F7]/25 blur-[120px] pointer-events-none"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Content */}
              <div className="lg:col-span-6">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#A855F7] text-xs font-bold tracking-[0.16em] uppercase mb-6">
                  THE FITBEGIN CLUB
                </span>

                <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold leading-[1.12] tracking-tight">
                  Build Your Best Body at Our{" "}
                  <span className="bg-gradient-to-r from-[#60A5FA] to-[#A855F7] bg-clip-text text-transparent">
                    Fitness Club
                  </span>
                </h2>

                <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                  Join a community that inspires you. Get access to premium
                  facilities, expert guidance and a healthier lifestyle.
                </p>

                {/* Highlights */}
                <div className="mt-8 space-y-4">
                  {CLUB_HIGHLIGHTS.map((item) => (
                    <div key={item.title} className="flex items-start gap-3.5">
                      <CheckCircle2 className="w-5 h-5 text-[#A855F7] shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-display font-bold text-white text-sm sm:text-base">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-9">
                  <button
                    type="button"
                    onClick={() => onOpenJoin("Pro Club")}
                    className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-4 rounded-full bg-gradient-purple text-white font-semibold text-sm sm:text-base shadow-lg shadow-[#7028F5]/35 hover:shadow-[#A855F7]/45 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                  >
                    Explore Membership
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>

              {/* Right 4-Image Collage */}
              <div className="lg:col-span-6 relative overflow-hidden sm:overflow-visible">
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  <div className="space-y-4">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="relative h-44 sm:h-52 rounded-2xl overflow-hidden border border-white/10"
                    >
                      <Image
                        src="/images/club-1.webp"
                        alt="Modern FitBegin strength machines"
                        fill
                        sizes="(max-width: 1024px) 50vw, 25vw"
                        className="object-cover"
                      />
                    </motion.div>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="relative h-36 sm:h-44 rounded-2xl overflow-hidden border border-white/10"
                    >
                      <Image
                        src="/images/club-3.webp"
                        alt="Functional battle ropes training"
                        fill
                        sizes="(max-width: 1024px) 50vw, 25vw"
                        className="object-cover"
                      />
                    </motion.div>
                  </div>

                  <div className="space-y-4 pt-6">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="relative h-36 sm:h-44 rounded-2xl overflow-hidden border border-white/10"
                    >
                      <Image
                        src="/images/club-2.webp"
                        alt="Athlete training on cable station"
                        fill
                        sizes="(max-width: 1024px) 50vw, 25vw"
                        className="object-cover"
                      />
                    </motion.div>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="relative h-44 sm:h-52 rounded-2xl overflow-hidden border border-white/10"
                    >
                      <Image
                        src="/images/club-4.webp"
                        alt="FitBegin cardio zone"
                        fill
                        sizes="(max-width: 1024px) 50vw, 25vw"
                        className="object-cover"
                      />
                    </motion.div>
                  </div>
                </div>

                {/* Floating Glass Badges */}
                <div className="hidden sm:flex items-center gap-3 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 glass-dark border border-white/20 rounded-2xl px-4 py-3 shadow-2xl">
                  <div className="w-10 h-10 rounded-xl bg-gradient-purple flex items-center justify-center text-white">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-sm text-white">
                      Modern
                    </div>
                    <div className="text-[11px] text-slate-300">
                      Smart Equipment
                    </div>
                  </div>
                </div>

                <div className="hidden sm:flex items-center gap-2.5 absolute -bottom-3 right-4 glass-dark border border-white/20 rounded-2xl px-4 py-2.5 shadow-2xl">
                  <div className="w-8 h-8 rounded-lg bg-[#A855F7]/30 text-[#EEE8FF] flex items-center justify-center">
                    <Headphones className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-xs text-white">
                      24/7
                    </div>
                    <div className="text-[10px] text-slate-300">
                      Expert Support
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}
