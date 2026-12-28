"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  UserCheck,
  Apple,
  Dumbbell,
  Droplets,
  Lock,
  Users,
  TrendingUp,
  Award,
  ArrowRight,
} from "lucide-react";
import { FACILITIES } from "@/data/fitbeginData";
import { FadeInUp, SectionHeader } from "./MotionPrimitives";

const ICON_MAP = {
  UserCheck,
  Apple,
  Dumbbell,
  Droplets,
  Lock,
  Users,
};

export default function Facilities({ onOpenJoin }) {
  return (
    <section id="about" className="py-20 sm:py-24 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Facilities Grid */}
        <SectionHeader
          eyebrow="WHY CHOOSE US"
          title="Top Facilities"
          subtitle="World-class amenities to help you achieve your fitness goals."
        />

        <div className="grid grid-cols-1 min-[375px]:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {FACILITIES.map((facility, idx) => {
            const Icon = ICON_MAP[facility.icon] || Dumbbell;
            return (
              <FadeInUp key={facility.id} delay={idx * 0.06} className="h-full">
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  className="group relative h-full rounded-2xl sm:rounded-3xl bg-white border border-[#EEE8FF] p-4 min-[375px]:p-5 sm:p-8 shadow-[0_10px_35px_rgba(23,21,43,0.04)] hover:shadow-[0_20px_50px_rgba(112,40,245,0.12)] hover:border-[#7028F5]/30 transition-all duration-300 overflow-hidden"
                >
                  {/* Subtle Background Watermark Icon */}
                  <Icon
                    aria-hidden="true"
                    className="absolute -right-4 -bottom-4 w-24 h-24 sm:w-28 sm:h-28 text-[#EEE8FF]/60 group-hover:text-[#EEE8FF] transition-colors duration-300 pointer-events-none"
                  />

                  <div className="relative z-10">
                    <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-[#EEE8FF] text-[#7028F5] flex items-center justify-center mb-4 sm:mb-6 group-hover:bg-gradient-purple group-hover:text-white group-hover:scale-105 transition-all duration-300 shadow-xs">
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <h3 className="font-display text-base sm:text-xl font-bold text-[#17152B] mb-2">
                      {facility.title}
                    </h3>
                    <p className="text-xs sm:text-[15px] text-[#77758A] leading-relaxed">
                      {facility.description}
                    </p>
                  </div>
                </motion.div>
              </FadeInUp>
            );
          })}
        </div>

        {/* Editorial Philosophy Banner ("We Believe in Doing the Right Thing") */}
        <FadeInUp delay={0.15} className="mt-20 lg:mt-24">
          <div className="relative rounded-[2.25rem] bg-[#DDD6EE] border border-[#D4CBEB] p-7 sm:p-10 lg:p-14 overflow-hidden">
            {/* Soft Decorative Glow */}
            <div
              aria-hidden="true"
              className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#7028F5]/10 blur-3xl pointer-events-none"
            />

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <span className="inline-block px-3.5 py-1 rounded-full bg-white text-[#7028F5] text-xs font-bold tracking-[0.14em] uppercase mb-4 shadow-xs">
                  Our Philosophy
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#17152B] leading-[1.15]">
                  We Believe in Doing the Right Thing
                </h2>
                <p className="mt-4 text-base text-[#77758A] leading-relaxed">
                  Our comprehensive fitness services are designed to help you
                  stay fit, healthy and confident every day—combining evidence-based
                  coaching with an inclusive, motivating club atmosphere.
                </p>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-white p-5 border border-white shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center mb-3">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                    <h3 className="font-display font-bold text-[#17152B] text-base">
                      Measurable Growth
                    </h3>
                    <p className="text-xs sm:text-sm text-[#77758A] mt-1">
                      Structured tracking for strength, stamina, and body balance.
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white p-5 border border-white shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-3">
                      <Award className="w-5 h-5" />
                    </div>
                    <h3 className="font-display font-bold text-[#17152B] text-base">
                      Proven Standards
                    </h3>
                    <p className="text-xs sm:text-sm text-[#77758A] mt-1">
                      Accredited coaches dedicated to safe, sustainable progress.
                    </p>
                  </div>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => onOpenJoin("Pro Club")}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#17152B] font-semibold text-sm border border-[#7028F5]/20 hover:bg-[#7028F5] hover:text-white shadow-sm transition-all duration-200 cursor-pointer"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative h-[320px] sm:h-[420px] lg:h-[460px] rounded-[1.75rem] overflow-hidden shadow-2xl shadow-[#7028F5]/15">
                  <Image
                    src="/images/about-studio.jpg"
                    alt="FitBegin members training together in modern studio"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </div>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}
