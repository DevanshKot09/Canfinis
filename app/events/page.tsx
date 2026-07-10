"use client";
import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import AnnouncementBar from "@/components/AnnouncementBar";
import PageBanner from "@/components/PageBanner";
import NewsSection from "@/components/NewsSection";
import Footer from "@/components/Footer";

export default function EventsPage() {
  const [announcementVisible, setAnnouncementVisible] = useState(false);
  const topOffset = announcementVisible ? "40px" : "0px";

  return (
    <main style={{ overflowX: "hidden", background: "var(--bg)" }}>
      <AnnouncementBar onVisibilityChange={setAnnouncementVisible} />
      <Navbar announcementVisible={announcementVisible} />

      <div style={{ marginTop: topOffset }}>
        <PageBanner
          title="Events &amp; News"
          subtitle="Our research presentations, global showcases, and startup milestone updates."
          breadcrumbs={[{ label: "Events & News" }]}
        />
      </div>

      <NewsSection />

      <Footer />
    </main>
  );
}
