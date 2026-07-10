"use client";
import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import AnnouncementBar from "@/components/AnnouncementBar";
import PageBanner from "@/components/PageBanner";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function ContactUsPage() {
  const [announcementVisible, setAnnouncementVisible] = useState(false);
  const topOffset = announcementVisible ? "40px" : "0px";

  return (
    <main style={{ overflowX: "hidden", background: "var(--bg)" }}>
      <AnnouncementBar onVisibilityChange={setAnnouncementVisible} />
      <Navbar announcementVisible={announcementVisible} />

      <div style={{ marginTop: topOffset }}>
        <PageBanner
          title="Contact Us"
          subtitle="Get in touch with the CanFinis team for collaboration and general inquiries."
          breadcrumbs={[{ label: "Contact Us" }]}
        />
      </div>

      <ContactSection />

      <Footer />
    </main>
  );
}
