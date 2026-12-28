"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Facilities from "@/components/Facilities";
import Services from "@/components/Services";
import FitnessClub from "@/components/FitnessClub";
import Trainers from "@/components/Trainers";
import Testimonials from "@/components/Testimonials";
import Blog from "@/components/Blog";
import Footer from "@/components/Footer";
import {
  BlogModal,
  JoinModal,
  SearchModal,
  ServiceModal,
  SupportModal,
  TrainerModal,
  VideoModal,
} from "@/components/Modals";

export default function HomePage() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [joinState, setJoinState] = useState({ open: false, plan: "Pro Club" });
  const [videoOpen, setVideoOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedTrainer, setSelectedTrainer] = useState(null);
  const [selectedPost, setSelectedPost] = useState(null);
  const [supportTab, setSupportTab] = useState(null);

  const openJoin = (plan = "Pro Club") => setJoinState({ open: true, plan });

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#17152B]">
      <Header
        onOpenSearch={() => setSearchOpen(true)}
        onOpenJoin={() => openJoin("Pro Club")}
      />

      <main className="flex-1">
        <Hero
          onOpenJoin={() => openJoin("Pro Club")}
          onOpenVideo={() => setVideoOpen(true)}
        />
        <Facilities onOpenJoin={openJoin} />
        <Services onSelectService={setSelectedService} />
        <FitnessClub onOpenJoin={openJoin} />
        <Trainers onSelectTrainer={setSelectedTrainer} />
        <Testimonials />
        <Blog onSelectPost={setSelectedPost} />
      </main>

      <Footer onOpenSupport={setSupportTab} />

      {/* Interactive Modals */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectService={setSelectedService}
        onSelectTrainer={setSelectedTrainer}
        onSelectPost={setSelectedPost}
      />

      <JoinModal
        isOpen={joinState.open}
        initialPlan={joinState.plan}
        onClose={() => setJoinState((prev) => ({ ...prev, open: false }))}
      />

      <VideoModal
        isOpen={videoOpen}
        onClose={() => setVideoOpen(false)}
        onOpenJoin={openJoin}
      />

      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onBook={openJoin}
      />

      <TrainerModal
        trainer={selectedTrainer}
        onClose={() => setSelectedTrainer(null)}
        onBook={openJoin}
      />

      <BlogModal
        post={selectedPost}
        onClose={() => setSelectedPost(null)}
      />

      <SupportModal
        tab={supportTab}
        onClose={() => setSupportTab(null)}
      />
    </div>
  );
}
