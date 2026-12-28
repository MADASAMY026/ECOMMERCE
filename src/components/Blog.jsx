"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { BLOG_CATEGORIES, BLOG_POSTS } from "@/data/fitbeginData";
import { FadeInUp } from "./MotionPrimitives";

export default function Blog({ onSelectPost }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showAll, setShowAll] = useState(false);

  const filteredPosts =
    selectedCategory === "All"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === selectedCategory);

  const featured = BLOG_POSTS[0];
  const dietPost = BLOG_POSTS[1];
  const cardioPost = BLOG_POSTS[2];
  const homePost = BLOG_POSTS[3];

  return (
    <section id="blog" className="py-20 sm:py-24 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <FadeInUp className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase text-[#7028F5] mb-3">
              <span className="w-5 h-[2px] rounded-full bg-current" />
              FITBEGIN JOURNAL
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#17152B] tracking-tight">
              Latest Articles
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="self-start sm:self-auto inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#17152B]/15 bg-white hover:bg-[#7028F5] hover:text-white hover:border-[#7028F5] text-sm font-semibold text-[#17152B] transition-all duration-200 cursor-pointer shadow-xs"
          >
            {showAll ? "Editorial View" : "View All Blogs"}
            <ArrowRight className="w-4 h-4" />
          </button>
        </FadeInUp>

        {showAll ? (
          /* Filtered All-Articles Grid View */
          <div className="space-y-8">
            <div className="flex flex-wrap gap-2">
              {BLOG_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-[#7028F5] text-white shadow-md shadow-[#7028F5]/25"
                      : "bg-[#EEE8FF]/70 text-[#17152B] hover:bg-[#EEE8FF]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post) => (
                <motion.article
                  key={post.id}
                  whileHover={{ y: -5 }}
                  onClick={() => onSelectPost(post)}
                  className="group cursor-pointer rounded-3xl border border-[#EEE8FF] bg-white overflow-hidden shadow-sm hover:shadow-xl hover:shadow-[#7028F5]/10 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-52 overflow-hidden">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 text-[11px] font-bold text-[#7028F5]">
                        {post.shortCategory}
                      </span>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-4 text-xs text-[#77758A] mb-2">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {post.date}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {post.readTime}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-lg text-[#17152B] group-hover:text-[#7028F5] transition-colors">
                        {post.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#77758A] line-clamp-2">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6">
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#7028F5]">
                      Read More <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        ) : (
          /* Magazine-Style Editorial Bento Layout */
          <div className="space-y-6">
            {/* Top Featured Wide Card with Bottom-Left White Cutout */}
            <FadeInUp>
              <motion.article
                whileHover={{ y: -4 }}
                onClick={() => onSelectPost(featured)}
                className="group cursor-pointer relative h-[280px] sm:h-[380px] lg:h-[420px] rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl hover:shadow-[#7028F5]/10 transition-all"
              >
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 1200px"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090B1A]/35 via-transparent to-transparent" />

                {/* Bottom-Left White Cutout Card */}
                <div className="absolute bottom-0 left-0 max-w-[94%] sm:max-w-[560px] bg-white rounded-tr-[1.5rem] sm:rounded-tr-[2rem] pt-4 pr-5 pb-3.5 pl-4 sm:pt-6 sm:pr-9 sm:pb-6 sm:pl-8 shadow-lg">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#77758A] mb-2">
                    <span className="text-[#7028F5] font-bold">
                      {featured.shortCategory}
                    </span>
                    <span>•</span>
                    <span>{featured.date}</span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl lg:text-[1.65rem] font-black uppercase tracking-tight text-[#17152B] leading-[1.15] group-hover:text-[#7028F5] transition-colors">
                    {featured.title}
                  </h3>
                </div>
              </motion.article>
            </FadeInUp>

            {/* Middle Row: Green Card + Sky Blue Runner Card */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <FadeInUp delay={0.08}>
                <motion.article
                  whileHover={{ y: -4 }}
                  onClick={() => onSelectPost(dietPost)}
                  className="group cursor-pointer h-full rounded-[2rem] bg-[#D9F49B] p-7 sm:p-9 flex flex-col justify-between shadow-sm hover:shadow-lg transition-all"
                >
                  <div>
                    <h3 className="font-display text-2xl sm:text-[1.85rem] font-black uppercase tracking-tight text-[#17152B] leading-[1.12]">
                      {dietPost.title}
                    </h3>
                    <p className="mt-4 text-sm sm:text-[15px] text-[#17152B]/80 leading-relaxed">
                      {dietPost.excerpt}
                    </p>
                  </div>

                  <div className="mt-8 pt-4 border-t border-[#17152B]/15 divide-y divide-[#17152B]/15">
                    {BLOG_POSTS.slice(4, 6).map((subPost) => (
                      <button
                        key={subPost.id}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectPost(subPost);
                        }}
                        className="w-full py-3.5 flex items-center justify-between text-left text-xs sm:text-sm font-extrabold uppercase tracking-wide text-[#17152B] hover:text-[#7028F5] transition-colors cursor-pointer"
                      >
                        <span className="truncate pr-3">{subPost.title}</span>
                        <ArrowRight className="w-4 h-4 shrink-0" />
                      </button>
                    ))}
                  </div>
                </motion.article>
              </FadeInUp>

              <FadeInUp delay={0.14}>
                <motion.article
                  whileHover={{ y: -4 }}
                  onClick={() => onSelectPost(cardioPost)}
                  className="group cursor-pointer relative h-full min-h-[360px] rounded-[2rem] bg-[#BBDDF2] p-7 sm:p-9 pb-0 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-lg transition-all"
                >
                  <div className="relative z-10 max-w-md">
                    <h3 className="font-display text-2xl sm:text-[1.85rem] font-black uppercase tracking-tight text-[#17152B] leading-[1.12]">
                      {cardioPost.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#17152B]/75 line-clamp-2">
                      {cardioPost.excerpt}
                    </p>
                  </div>

                  <div className="relative mt-4 flex items-end justify-between gap-4">
                    <span className="mb-7 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#17152B] text-xs font-bold shadow-xs group-hover:bg-[#7028F5] group-hover:text-white transition-colors shrink-0 z-10">
                      Read More <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                    <div className="relative w-36 h-36 min-[400px]:w-44 min-[400px]:h-44 sm:w-64 sm:h-64 ml-auto -mr-4 rounded-tl-[2rem] overflow-hidden shrink-0">
                      <Image
                        src={cardioPost.image}
                        alt={cardioPost.title}
                        fill
                        sizes="260px"
                        className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </div>
                </motion.article>
              </FadeInUp>
            </div>

            {/* Bottom Row: Dark Photo Card + Lavender Categories Card */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <FadeInUp delay={0.1}>
                <motion.article
                  whileHover={{ y: -4 }}
                  onClick={() => onSelectPost(homePost)}
                  className="group cursor-pointer relative h-72 sm:h-80 rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all"
                >
                  <Image
                    src={homePost.image}
                    alt={homePost.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090B1A]/90 via-[#090B1A]/35 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-7 sm:p-8 text-white">
                    <h3 className="font-display text-xl sm:text-2xl font-black uppercase tracking-tight leading-snug">
                      {homePost.title}
                    </h3>
                  </div>
                </motion.article>
              </FadeInUp>

              <FadeInUp delay={0.16}>
                <div className="h-full rounded-[2rem] bg-[#DFC0F9] p-7 sm:p-9 flex flex-col justify-between">
                  <div className="flex flex-wrap gap-2.5 pt-2">
                    {BLOG_CATEGORIES.filter((c) => c !== "All").map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => {
                          setSelectedCategory(cat);
                          setShowAll(true);
                        }}
                        className="px-4 py-2 rounded-full bg-[#FEF9C3] text-[#17152B] text-xs font-bold shadow-xs hover:bg-[#7028F5] hover:text-white transition-colors cursor-pointer"
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  <div className="mt-8 flex items-center justify-between pt-4 border-t border-[#7028F5]/15">
                    <span className="text-sm font-bold text-[#17152B]">
                      View All Categories
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCategory("All");
                        setShowAll(true);
                      }}
                      aria-label="View all blog categories"
                      className="w-10 h-10 rounded-full bg-white text-[#7028F5] hover:bg-[#7028F5] hover:text-white flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </FadeInUp>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
