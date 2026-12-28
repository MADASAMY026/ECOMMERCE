"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/fitbeginData";
import { FadeInUp, SectionHeader } from "./MotionPrimitives";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(1);
  const touchStartX = useRef(null);
  const total = TESTIMONIALS.length;

  const prev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const next = () => setActiveIndex((i) => (i + 1) % total);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) next();
      else prev();
    }
    touchStartX.current = null;
  };

  // Desktop (lg): 3 cards [prev, active, next]; Tablet (md): 2 cards [active, next]; Mobile: 1 card [active]
  const visibleIndices = [
    (activeIndex - 1 + total) % total,
    activeIndex,
    (activeIndex + 1) % total,
  ];

  return (
    <section
      id="testimonials"
      className="py-20 sm:py-24 lg:py-28 bg-[#FAFAFF] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="MEMBER STORIES"
          title="What Our Members Say"
          subtitle="Real transformations and everyday wins from our FitBegin community."
        />

        <FadeInUp>
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch touch-pan-y"
          >
            {visibleIndices.map((idx, pos) => {
              const item = TESTIMONIALS[idx];
              const isCenter = pos === 1;
              const visibilityClass =
                pos === 1
                  ? "flex"
                  : pos === 2
                  ? "hidden md:flex opacity-90 hover:opacity-100 shadow-[0_10px_30px_rgba(23,21,43,0.05)]"
                  : "hidden lg:flex opacity-90 hover:opacity-100 shadow-[0_10px_30px_rgba(23,21,43,0.05)]";

              return (
                <motion.div
                  key={`${item.id}-${pos}`}
                  layout
                  initial={{ opacity: 0.7, scale: 0.96 }}
                  animate={{
                    opacity: 1,
                    scale: isCenter ? 1.02 : 0.98,
                  }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setActiveIndex(idx)}
                  className={`cursor-pointer relative rounded-[2rem] ${
                    item.cardBg
                  } p-6 sm:p-8 flex-col justify-between text-center items-center transition-all duration-300 ${
                    isCenter
                      ? "ring-2 ring-[#7028F5] shadow-[0_24px_60px_rgba(112,40,245,0.18)] z-10"
                      : ""
                  } ${visibilityClass}`}
                >
                  <Quote
                    aria-hidden="true"
                    className="w-7 h-7 text-[#17152B]/15 absolute top-6 left-6"
                  />

                  <div className="flex flex-col items-center">
                    <div className="relative w-16 h-16 rounded-full overflow-hidden ring-4 ring-white shadow-md mb-5">
                      <Image
                        src={item.avatar}
                        alt={item.name}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>

                    <p className="text-sm sm:text-[15px] text-[#17152B]/85 leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#17152B]/10 w-full flex flex-col items-center">
                    <div
                      className="flex items-center justify-center gap-1 text-amber-500 mb-2"
                      aria-label={`${item.rating} out of 5 stars`}
                    >
                      {Array.from({ length: item.rating }).map((_, s) => (
                        <Star key={s} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <div className="font-display font-bold text-[#17152B] text-base">
                      {item.name}
                    </div>
                    <div className="text-xs font-medium text-[#77758A]">
                      {item.role}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Carousel Controls */}
          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-11 h-11 rounded-full bg-white border border-[#EEE8FF] text-[#17152B] hover:bg-[#7028F5] hover:text-white hover:border-[#7028F5] flex items-center justify-center shadow-sm transition-all cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  aria-label={`Show testimonial ${i + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    i === activeIndex
                      ? "w-8 bg-[#7028F5]"
                      : "w-2.5 bg-[#7028F5]/25 hover:bg-[#7028F5]/50"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="w-11 h-11 rounded-full bg-white border border-[#EEE8FF] text-[#17152B] hover:bg-[#7028F5] hover:text-white hover:border-[#7028F5] flex items-center justify-center shadow-sm transition-all cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}
