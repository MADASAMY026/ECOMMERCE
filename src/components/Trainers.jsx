"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Instagram, Linkedin, Twitter } from "lucide-react";
import { TRAINERS } from "@/data/fitbeginData";
import { FadeInUp, SectionHeader } from "./MotionPrimitives";

export default function Trainers({ onSelectTrainer }) {
  return (
    <section id="trainers" className="py-20 sm:py-24 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="EXPERT COACHES"
          title="Meet Our Expert Trainers"
          subtitle="Learn from the best. Get inspired by our professional trainers."
        />

        <div className="max-w-4xl mx-auto grid grid-cols-1 min-[375px]:grid-cols-2 gap-6 sm:gap-10">
          {TRAINERS.map((trainer, idx) => (
            <FadeInUp key={trainer.id} delay={idx * 0.08}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 280, damping: 24 }}
                onClick={() => onSelectTrainer(trainer)}
                className="group cursor-pointer flex flex-col items-center text-center"
              >
                {/* Arched/Circular Portrait Container */}
                <div className="relative w-full max-w-[280px] aspect-[4/4.3] rounded-t-full rounded-b-[2rem] bg-gradient-to-b from-[#EEE8FF]/80 to-[#F8F6FF] border border-[#EEE8FF] overflow-hidden shadow-[0_10px_30px_rgba(23,21,43,0.05)] group-hover:shadow-[0_20px_45px_rgba(112,40,245,0.16)] transition-all duration-300">
                  <Image
                    src={trainer.image}
                    alt={`${trainer.name} - ${trainer.role}`}
                    fill
                    sizes="(max-width: 640px) 80vw, (max-width: 1024px) 45vw, 25vw"
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Social Links Overlay on Hover */}
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300"
                  >
                    <a
                      href={trainer.socials.instagram}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${trainer.name} Instagram`}
                      className="w-8 h-8 rounded-full bg-white/95 text-[#17152B] hover:bg-[#7028F5] hover:text-white flex items-center justify-center shadow-md transition-colors"
                    >
                      <Instagram className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={trainer.socials.twitter}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${trainer.name} Twitter`}
                      className="w-8 h-8 rounded-full bg-white/95 text-[#17152B] hover:bg-[#7028F5] hover:text-white flex items-center justify-center shadow-md transition-colors"
                    >
                      <Twitter className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={trainer.socials.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${trainer.name} LinkedIn`}
                      className="w-8 h-8 rounded-full bg-white/95 text-[#17152B] hover:bg-[#7028F5] hover:text-white flex items-center justify-center shadow-md transition-colors"
                    >
                      <Linkedin className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  {/* Purple Glass Name Plate */}
                  <div className="absolute inset-x-2 sm:inset-x-3 bottom-2 sm:bottom-3 rounded-xl sm:rounded-2xl bg-[#7E6BC4]/90 backdrop-blur-md text-white py-2 px-2.5 sm:py-3 sm:px-4 shadow-lg shadow-[#7E6BC4]/25">
                    <h3 className="font-display font-bold text-sm sm:text-lg leading-tight truncate">
                      {trainer.name}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-[#EEE8FF] font-medium mt-0.5 truncate">
                      {trainer.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
}
