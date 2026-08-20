"use client";
import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import AnnouncementBar from "@/components/AnnouncementBar";
import PageBanner from "@/components/PageBanner";
import TeamSection from "@/components/TeamSection";
import Footer from "@/components/Footer";

export default function TeamPage() {
  const [announcementVisible, setAnnouncementVisible] = useState(false);
  const topOffset = announcementVisible ? "40px" : "0px";

  return (
    <main style={{ overflowX: "hidden", background: "var(--bg)" }}>
      <AnnouncementBar onVisibilityChange={setAnnouncementVisible} />
      <Navbar announcementVisible={announcementVisible} />

      <div style={{ marginTop: topOffset }}>
        <PageBanner
          title="Our Team"
          subtitle="Meet the scientific, clinical, and leadership minds pioneering CAR-T cell therapies at CanFinis."
          breadcrumbs={[{ label: "Team" }]}
        />
      </div>

      <TeamSection />

      <Footer />
    </main>
  );
}
