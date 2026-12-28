"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  Clock,
  Instagram,
  Linkedin,
  Play,
  Search,
  Twitter,
  X,
} from "lucide-react";
import {
  BLOG_POSTS,
  FACILITIES,
  FAQS,
  MEMBERSHIP_PLANS,
  SERVICES,
  TRAINERS,
} from "@/data/fitbeginData";

function ModalShell({ isOpen, onClose, title, children, maxWidth = "max-w-2xl" }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#090B1A]/65 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className={`relative z-10 w-full ${maxWidth} max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl border border-[#EEE8FF] p-6 sm:p-8`}
          >
            <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[#EEE8FF]">
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#17152B]">
                {title}
              </h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="w-9 h-9 rounded-full bg-[#EEE8FF] text-[#7028F5] hover:bg-[#7028F5] hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function SearchModal({ isOpen, onClose, onSelectService, onSelectTrainer, onSelectPost }) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const matchedServices = SERVICES.filter(
    (s) => s.title.toLowerCase().includes(q) || s.shortDesc.toLowerCase().includes(q)
  );
  const matchedTrainers = TRAINERS.filter(
    (t) => t.name.toLowerCase().includes(q) || t.role.toLowerCase().includes(q)
  );
  const matchedFacilities = FACILITIES.filter(
    (f) => f.title.toLowerCase().includes(q) || f.description.toLowerCase().includes(q)
  );
  const matchedPosts = BLOG_POSTS.filter(
    (p) => p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
  );

  return (
    <ModalShell isOpen={isOpen} onClose={onClose} title="Search FitBegin">
      <div className="relative mb-6">
        <Search className="w-4 h-4 text-[#77758A] absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search services, trainers, facilities, or articles..."
          className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-[#EEE8FF] bg-[#FAFAFF] text-sm text-[#17152B] focus:outline-none focus:border-[#7028F5]"
        />
      </div>

      <div className="space-y-5 max-h-[55vh] overflow-y-auto pr-1">
        {matchedServices.length > 0 && (
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#77758A] mb-2">
              Services
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {matchedServices.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectService(s);
                  }}
                  className="text-left p-3 rounded-xl border border-[#EEE8FF] hover:border-[#7028F5] hover:bg-[#EEE8FF]/40 transition-colors cursor-pointer"
                >
                  <div className="font-bold text-sm text-[#17152B]">{s.title}</div>
                  <div className="text-xs text-[#77758A] truncate">{s.shortDesc}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {matchedTrainers.length > 0 && (
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#77758A] mb-2">
              Trainers
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {matchedTrainers.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectTrainer(t);
                  }}
                  className="text-left p-3 rounded-xl border border-[#EEE8FF] hover:border-[#7028F5] hover:bg-[#EEE8FF]/40 transition-colors cursor-pointer"
                >
                  <div className="font-bold text-sm text-[#17152B]">{t.name}</div>
                  <div className="text-xs text-[#7028F5]">{t.role}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {matchedFacilities.length > 0 && (
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#77758A] mb-2">
              Facilities
            </h4>
            <div className="flex flex-wrap gap-2">
              {matchedFacilities.map((f) => (
                <a
                  key={f.id}
                  href="#about"
                  onClick={onClose}
                  className="px-3.5 py-2 rounded-full bg-[#EEE8FF]/70 text-xs font-semibold text-[#7028F5] hover:bg-[#7028F5] hover:text-white transition-colors"
                >
                  {f.title}
                </a>
              ))}
            </div>
          </div>
        )}

        {matchedPosts.length > 0 && (
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#77758A] mb-2">
              Articles
            </h4>
            <div className="space-y-2">
              {matchedPosts.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectPost(p);
                  }}
                  className="w-full text-left p-3 rounded-xl border border-[#EEE8FF] hover:border-[#7028F5] hover:bg-[#EEE8FF]/40 transition-colors cursor-pointer"
                >
                  <div className="font-bold text-sm text-[#17152B]">{p.title}</div>
                  <div className="text-xs text-[#77758A]">{p.category}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {matchedServices.length === 0 &&
          matchedTrainers.length === 0 &&
          matchedFacilities.length === 0 &&
          matchedPosts.length === 0 && (
            <p className="text-center text-sm text-[#77758A] py-8">
              No matches found for &ldquo;{query}&rdquo;.
            </p>
          )}
      </div>
    </ModalShell>
  );
}

export function JoinModal({ isOpen, onClose, initialPlan = "Pro Club" }) {
  const [selectedPlan, setSelectedPlan] = useState(initialPlan);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [goal, setGoal] = useState("Strength & Toning");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialPlan) setSelectedPlan(initialPlan);
    setSubmitted(false);
  }, [initialPlan, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title="Join FitBegin Club"
      maxWidth="max-w-3xl"
    >
      {submitted ? (
        <div className="py-10 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h4 className="font-display text-2xl font-extrabold text-[#17152B]">
            Welcome to FitBegin, {name}!
          </h4>
          <p className="text-sm text-[#77758A] max-w-md mx-auto">
            Your <strong>{selectedPlan}</strong> pass request has been registered.
            Our concierge will send your complimentary club tour &amp; assessment
            invite to <strong>{email}</strong>.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-4 px-7 py-3 rounded-full bg-gradient-purple text-white text-sm font-semibold cursor-pointer"
          >
            Done
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {MEMBERSHIP_PLANS.map((plan) => {
              const active = selectedPlan === plan.name;
              return (
                <button
                  key={plan.name}
                  type="button"
                  onClick={() => setSelectedPlan(plan.name)}
                  className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                    active
                      ? "border-[#7028F5] bg-[#EEE8FF]/60 ring-2 ring-[#7028F5]/25"
                      : "border-[#EEE8FF] hover:border-[#7028F5]/40"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display font-bold text-sm text-[#17152B]">
                      {plan.name}
                    </span>
                    {plan.popular && (
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-[#7028F5] text-white">
                        Popular
                      </span>
                    )}
                  </div>
                  <div className="mt-2 font-display text-2xl font-extrabold text-[#7028F5]">
                    {plan.price}
                    <span className="text-xs font-medium text-[#77758A]">
                      {plan.period}
                    </span>
                  </div>
                  <ul className="mt-3 space-y-1.5">
                    {plan.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-1.5 text-xs text-[#77758A]"
                      >
                        <Check className="w-3.5 h-3.5 text-[#7028F5] shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </button>
              );
            })}
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#17152B] mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Morgan"
                className="w-full px-4 py-3 rounded-xl border border-[#EEE8FF] text-sm focus:outline-none focus:border-[#7028F5]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#17152B] mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@example.com"
                className="w-full px-4 py-3 rounded-xl border border-[#EEE8FF] text-sm focus:outline-none focus:border-[#7028F5]"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-[#17152B] mb-1.5">
                Primary Fitness Goal
              </label>
              <select
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-[#EEE8FF] text-sm bg-white focus:outline-none focus:border-[#7028F5]"
              >
                <option>Strength &amp; Toning</option>
                <option>Weight Management</option>
                <option>Cardio &amp; Endurance</option>
                <option>Yoga &amp; Mobility</option>
              </select>
            </div>
            <div className="sm:col-span-2 pt-2">
              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-gradient-purple text-white font-semibold text-sm shadow-lg shadow-[#7028F5]/25 hover:opacity-95 transition-opacity cursor-pointer"
              >
                Claim Free Trial &amp; Start {selectedPlan}
              </button>
            </div>
          </form>
        </div>
      )}
    </ModalShell>
  );
}

export function VideoModal({ isOpen, onClose, onOpenJoin }) {
  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title="Inside FitBegin Club"
      maxWidth="max-w-3xl"
    >
      <div className="space-y-4">
        <div className="relative aspect-video rounded-2xl overflow-hidden bg-[#090B1A] border border-[#EEE8FF]">
          <video
            src="/videos/fitbegin-tour.mp4"
            poster="/images/about-studio.jpg"
            controls
            autoPlay
            playsInline
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <p className="text-sm text-[#77758A]">
            Explore our Olympic strength floor, boutique group studios, and
            luxury steam &amp; recovery lounge.
          </p>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenJoin("Pro Club");
            }}
            className="px-5 py-2.5 rounded-full bg-gradient-purple text-white text-xs font-bold hover:opacity-95 shadow-md shadow-[#7028F5]/25 cursor-pointer shrink-0"
          >
            Book In-Person Tour
          </button>
        </div>
      </div>
    </ModalShell>
  );
}

export function ServiceModal({ service, onClose, onBook }) {
  return (
    <ModalShell
      isOpen={Boolean(service)}
      onClose={onClose}
      title={service?.title || ""}
    >
      {service && (
        <div className="space-y-5">
          <div className="relative h-56 sm:h-64 rounded-2xl overflow-hidden">
            <Image
              src={service.image}
              alt={service.title}
              fill
              sizes="640px"
              className="object-cover"
            />
          </div>
          <div className="flex flex-wrap gap-3 text-xs font-semibold">
            <span className="px-3 py-1 rounded-full bg-[#EEE8FF] text-[#7028F5]">
              Duration: {service.duration}
            </span>
            <span className="px-3 py-1 rounded-full bg-slate-100 text-[#17152B]">
              Intensity: {service.intensity}
            </span>
          </div>
          <p className="text-sm sm:text-base text-[#77758A] leading-relaxed">
            {service.fullDesc}
          </p>
          <div>
            <h4 className="font-display font-bold text-sm text-[#17152B] mb-2">
              What&apos;s Included
            </h4>
            <ul className="space-y-2">
              {service.benefits.map((b) => (
                <li
                  key={b}
                  className="flex items-center gap-2 text-sm text-[#17152B]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#7028F5] shrink-0" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onBook("Pro Club");
            }}
            className="w-full py-3.5 rounded-full bg-gradient-purple text-white font-semibold text-sm shadow-lg shadow-[#7028F5]/25 cursor-pointer"
          >
            Book a Free {service.title} Trial
          </button>
        </div>
      )}
    </ModalShell>
  );
}

export function TrainerModal({ trainer, onClose, onBook }) {
  return (
    <ModalShell
      isOpen={Boolean(trainer)}
      onClose={onClose}
      title={trainer?.name || ""}
    >
      {trainer && (
        <div className="flex flex-col sm:flex-row gap-6 items-start">
          <div className="relative w-full sm:w-48 h-60 rounded-2xl overflow-hidden bg-[#EEE8FF] shrink-0">
            <Image
              src={trainer.image}
              alt={trainer.name}
              fill
              sizes="200px"
              className="object-cover object-top"
            />
          </div>
          <div className="space-y-3 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-[#EEE8FF] text-[#7028F5] text-xs font-bold">
                {trainer.role}
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-100 text-[#17152B] text-xs font-semibold">
                {trainer.experience}
              </span>
            </div>
            <p className="text-sm font-semibold text-[#17152B]">
              Specialty: {trainer.specialty}
            </p>
            <p className="text-sm text-[#77758A] leading-relaxed">{trainer.bio}</p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={trainer.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#EEE8FF] text-[#7028F5] flex items-center justify-center hover:bg-[#7028F5] hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={trainer.socials.twitter}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#EEE8FF] text-[#7028F5] flex items-center justify-center hover:bg-[#7028F5] hover:text-white transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href={trainer.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#EEE8FF] text-[#7028F5] flex items-center justify-center hover:bg-[#7028F5] hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBook("Elite 1-on-1");
              }}
              className="mt-3 w-full py-3 rounded-full bg-gradient-purple text-white text-sm font-semibold cursor-pointer"
            >
              Train with {trainer.name}
            </button>
          </div>
        </div>
      )}
    </ModalShell>
  );
}

export function BlogModal({ post, onClose }) {
  return (
    <ModalShell
      isOpen={Boolean(post)}
      onClose={onClose}
      title={post?.shortCategory || "Article"}
      maxWidth="max-w-2xl"
    >
      {post && (
        <article className="space-y-5">
          <div className="relative h-60 rounded-2xl overflow-hidden">
            <Image
              src={post.image}
              alt={post.title}
              fill
              sizes="640px"
              className="object-cover"
            />
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#77758A]">
            <span className="px-3 py-1 rounded-full bg-[#EEE8FF] text-[#7028F5]">
              {post.category}
            </span>
            <span>{post.date}</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime}
            </span>
          </div>
          <h4 className="font-display text-2xl font-extrabold text-[#17152B] leading-snug">
            {post.title}
          </h4>
          <div className="space-y-3 text-sm sm:text-base text-[#77758A] leading-relaxed">
            {post.content.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </article>
      )}
    </ModalShell>
  );
}

export function SupportModal({ tab, onClose }) {
  const [contactSent, setContactSent] = useState(false);

  const titles = {
    faq: "Frequently Asked Questions",
    privacy: "Privacy Policy",
    terms: "Terms & Conditions",
    contact: "Contact FitBegin",
  };

  return (
    <ModalShell
      isOpen={Boolean(tab)}
      onClose={() => {
        setContactSent(false);
        onClose();
      }}
      title={titles[tab] || "Support"}
    >
      {tab === "faq" && (
        <div className="space-y-4">
          {FAQS.map((item) => (
            <div
              key={item.q}
              className="p-4 rounded-2xl bg-[#FAFAFF] border border-[#EEE8FF]"
            >
              <h4 className="font-display font-bold text-sm text-[#17152B]">
                {item.q}
              </h4>
              <p className="mt-1.5 text-sm text-[#77758A]">{item.a}</p>
            </div>
          ))}
        </div>
      )}

      {tab === "privacy" && (
        <div className="space-y-3 text-sm text-[#77758A] leading-relaxed">
          <p>
            FitBegin respects your privacy. Any contact or membership inquiry
            information submitted on this site is used strictly to schedule
            fitness consultations and deliver requested newsletters.
          </p>
          <p>
            We never sell personal data to third parties. You may unsubscribe
            from communications at any time.
          </p>
        </div>
      )}

      {tab === "terms" && (
        <div className="space-y-3 text-sm text-[#77758A] leading-relaxed">
          <p>
            All FitBegin memberships are month-to-month with transparent pricing
            and flexible freeze options. Complimentary trial passes are valid
            for first-time local visitors.
          </p>
          <p>
            Members agree to follow studio safety guidelines and equipment
            etiquette during all sessions.
          </p>
        </div>
      )}

      {tab === "contact" &&
        (contactSent ? (
          <div className="py-8 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
            <h4 className="font-display font-bold text-lg text-[#17152B]">
              Message Received!
            </h4>
            <p className="text-sm text-[#77758A]">
              Our front desk team will reply within 24 hours.
            </p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setContactSent(true);
            }}
            className="space-y-4"
          >
            <input
              type="text"
              required
              placeholder="Your Name"
              className="w-full px-4 py-3 rounded-xl border border-[#EEE8FF] text-sm focus:outline-none focus:border-[#7028F5]"
            />
            <input
              type="email"
              required
              placeholder="Your Email"
              className="w-full px-4 py-3 rounded-xl border border-[#EEE8FF] text-sm focus:outline-none focus:border-[#7028F5]"
            />
            <textarea
              required
              rows={3}
              placeholder="How can we help you?"
              className="w-full px-4 py-3 rounded-xl border border-[#EEE8FF] text-sm focus:outline-none focus:border-[#7028F5]"
            />
            <button
              type="submit"
              className="w-full py-3 rounded-full bg-gradient-purple text-white text-sm font-semibold cursor-pointer"
            >
              Send Message
            </button>
          </form>
        ))}
    </ModalShell>
  );
}
