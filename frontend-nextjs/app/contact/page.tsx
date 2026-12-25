import React from "react";
import LandingNavbar from "@/components/landing/LandingNavbar";
import ContactFormSection from "@/components/contact/ContactFormSection";
import LandingContribute from "@/components/landing/LandingContribute";
import LandingFooter from "@/components/landing/LandingFooter";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#F2F4F8] dark:bg-[#0A0A0D] font-sans text-[#111318] dark:text-[#F2F4F8] selection:bg-[#5848F5] selection:text-white">
      <LandingNavbar />

      <main className="bg-[#F2F4F8] dark:bg-[#0A0A0D]">
        <ContactFormSection />
        <LandingContribute />
      </main>

      <LandingFooter />
    </div>
  );
}
