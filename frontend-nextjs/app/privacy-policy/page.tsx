import React from "react";
import LandingNavbar from "@/components/landing/LandingNavbar";
import PrivacyPolicyContent from "@/components/legal/PrivacyPolicyContent";
import LandingFooter from "@/components/landing/LandingFooter";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#F2F4F8] dark:bg-[#0A0A0D] font-sans text-[#111318] dark:text-[#F2F4F8] selection:bg-[#5848F5] selection:text-white">
      <LandingNavbar />

      <main className="bg-[#F2F4F8] dark:bg-[#0A0A0D]">
        <PrivacyPolicyContent />
      </main>

      <LandingFooter />
    </div>
  );
}
