import React from "react";
import LandingNavbar from "@/components/landing/LandingNavbar";
import LandingHero from "@/components/landing/LandingHero";
import LandingProcess from "@/components/landing/LandingProcess";
import LandingFeatures from "@/components/landing/LandingFeatures";
import LandingTestimonials from "@/components/landing/LandingTestimonials";
import LandingPricing from "@/components/landing/LandingPricing";
import LandingFaq from "@/components/landing/LandingFaq";
import LandingContribute from "@/components/landing/LandingContribute";
import LandingFooter from "@/components/landing/LandingFooter";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F2F4F8] dark:bg-[#0A0A0D] font-sans text-[#111318] dark:text-[#F2F4F8] selection:bg-[#5848F5] selection:text-white">
      <LandingNavbar />

      <main className="bg-[#F2F4F8] dark:bg-[#0A0A0D]">
        <LandingHero />
        <LandingProcess />
        <LandingFeatures />
        <LandingTestimonials />
        <LandingPricing />
        <LandingFaq />
        <LandingContribute />
      </main>

      <LandingFooter />
    </div>
  );
}
