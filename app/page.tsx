"use client";
import { useState } from "react";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import PipelineSection from "@/components/PipelineSection";
import StatsSection from "@/components/StatsSection";
import TeamSection from "@/components/TeamSection";
import NewsSection from "@/components/NewsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  const [announcementVisible, setAnnouncementVisible] = useState(false);

  const topOffset = announcementVisible ? "40px" : "0px";

  return (
    <main style={{ overflowX: "hidden" }}>
      <AnnouncementBar onVisibilityChange={setAnnouncementVisible} />
      <Navbar announcementVisible={announcementVisible} />
      <HeroSection topOffset={topOffset} />
      <AboutSection />
      <ServicesSection />
      <PipelineSection />
      <StatsSection />
      <TeamSection />
      <NewsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
