"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/fitbeginData";
import { FadeInUp, SectionHeader } from "./MotionPrimitives";

export default function Services({ onSelectService }) {
  return (
    <section id="services" className="py-20 sm:py-24 lg:py-28 bg-[#FAFAFF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="OUR PROGRAMS"
          title="Services"
          subtitle="Our comprehensive fitness services are designed to help you stay fit, healthy and confident every day."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {SERVICES.map((service, idx) => (
            <FadeInUp key={service.id} delay={idx * 0.06}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 280, damping: 24 }}
                onClick={() => onSelectService(service)}
                className={`group cursor-pointer rounded-[2rem] ${service.cardBg} p-4 flex flex-col justify-between h-full shadow-[0_10px_30px_rgba(23,21,43,0.04)] hover:shadow-[0_20px_45px_rgba(112,40,245,0.12)] transition-all duration-300`}
              >
                <div>
                  {/* Image Container with Curved Bottom Edge & Hover Zoom */}
                  <div className="relative aspect-[16/10] w-full rounded-t-[1.5rem] rounded-b-[2.25rem] overflow-hidden bg-white/60">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[11px] font-bold text-[#17152B] shadow-xs">
                      {service.duration}
                    </span>
                  </div>

                  {/* Text Content */}
                  <div className="px-2 pt-5 pb-2">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span
                        className={`w-2 h-2 rounded-full ${service.accentDot}`}
                      />
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#17152B]/65">
                        {service.intensity}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-extrabold text-[#17152B]">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#17152B]/75 leading-relaxed">
                      {service.shortDesc}
                    </p>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="px-2 pt-4 pb-1 flex items-center justify-between">
                  <span className="text-sm font-bold text-[#17152B] group-hover:text-[#7028F5] transition-colors">
                    Explore Program
                  </span>
                  <button
                    type="button"
                    aria-label={`Explore ${service.title}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectService(service);
                    }}
                    className="w-11 h-11 rounded-full bg-white text-[#17152B] group-hover:bg-[#7028F5] group-hover:text-white flex items-center justify-center shadow-sm transition-all duration-200 cursor-pointer"
                  >
                    <ArrowUpRight className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  </button>
                </div>
              </motion.article>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
}
