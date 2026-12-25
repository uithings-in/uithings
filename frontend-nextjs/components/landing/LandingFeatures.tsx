"use client";

import React, { useState } from "react";
import Link from "next/link";

const FEATURES = [
  {
    id: "branding",
    title: "Update Branding",
    description:
      "Instantly update your project's look with fresh color palettes and rapid, seamless branding customization options.",
    stepLabel: "Step - 1",
    eyebrow: "Solution",
    circleTitle: "Instant Brand Sync",
    circleDescription:
      "Transform simple wireframes into polished UI designs by toggling diverse sections and exploring multiple themes.",
  },
  {
    id: "wireframes",
    title: "Select Wireframes",
    description:
      "Pick from a curated library of section-based wire-frames to quickly map out the structure that fits your project best.",
    stepLabel: "Step - 2",
    eyebrow: "Solution",
    circleTitle: "Upgrade to Full UI",
    circleDescription:
      "Transform simple wireframes into polished UI designs by toggling diverse sections and exploring multiple themes.",
  },
  {
    id: "responsive",
    title: "Responsive by Design",
    description:
      "Transform simple wireframes into polished UI designs by toggling diverse sections and exploring multiple themes.",
    stepLabel: "Step - 3",
    eyebrow: "Solution",
    circleTitle: "Fluid Breakpoints",
    circleDescription:
      "Transform simple wireframes into polished UI designs by toggling diverse sections and exploring multiple themes.",
  },
];

export default function LandingFeatures() {
  const [activeIndex, setActiveIndex] = useState(1);
  const activeFeature = FEATURES[activeIndex];

  return (
    <section
      id="features"
      className="mx-auto max-w-[1040px] px-6 pt-12 pb-4 sm:pt-14 sm:pb-6"
    >
      {/* Header */}
      <div className="text-center">
        <h2
          className="font-inter text-[32px] sm:text-[48px] font-bold leading-[1.15] sm:leading-[60px] tracking-[-0.03em] text-[#121619] dark:text-[#F2F4F8]"
          style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
        >
          Components that helps to
          <br />
          design perfect
        </h2>
        <p
          className="mt-3.5 font-inter text-[16px] sm:text-[20px] font-normal leading-[1.5] sm:leading-[30px] text-[#121619] dark:text-[#F2F4F8]"
          style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
        >
          Copy it. Build it. Go live — to impress your new leads.
        </p>
      </div>

      {/* 2-Column Interactive Layout */}
      <div className="mx-auto mt-16 grid max-w-[960px] grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Left: 3 Stacked Feature Blocks */}
        <div className="lg:col-span-5 space-y-10">
          {FEATURES.map((feature, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={feature.id}
                onClick={() => setActiveIndex(idx)}
                className={`relative cursor-pointer group ${
                  feature.id === "wireframes" ? "lg:pl-8" : ""
                }`}
              >
                <h3
                  className={`font-inter text-[24px] font-normal leading-[36px] tracking-[-0.01em] transition-colors ${
                    isActive
                      ? "text-[#121619] dark:text-[#F2F4F8]"
                      : "text-[#121619] dark:text-[#F2F4F8] group-hover:text-[#5848F5] dark:group-hover:text-[#818CF8]"
                  }`}
                  style={{
                    fontFamily: "var(--font-inter), 'Inter', sans-serif",
                  }}
                >
                  {feature.title}
                </h3>

                <p
                  className="mt-2 font-inter text-[14px] font-normal leading-[21px] text-[#121619] dark:text-[#F2F4F8]/80 max-w-[320px]"
                  style={{
                    fontFamily: "var(--font-inter), 'Inter', sans-serif",
                  }}
                >
                  {feature.description}
                </p>

                <div className="mt-3.5">
                  <Link
                    href="/components"
                    className="inline-flex min-h-[27px] min-w-[77px] items-center justify-center gap-0 rounded-full border border-[#1D2535] dark:border-[#F2F4F8]/40 bg-transparent px-[20px] py-[6px] font-inter text-[10px] font-semibold leading-[15px] text-[#2E3C56] dark:text-[#F2F4F8] transition-colors hover:border-[#5848F5] hover:text-[#5848F5] dark:hover:text-[#818CF8]"
                    style={{
                      fontFamily: "var(--font-inter), 'Inter', sans-serif",
                    }}
                  >
                    {feature.stepLabel}
                  </Link>
                </div>

                {/* Horizontal Connector Line (shown on active item on desktop) */}
                {isActive && (
                  <div className="hidden lg:flex items-center absolute -right-24 top-1/2 -translate-y-1/2 w-24 pointer-events-none">
                    <div className="h-[1px] w-full bg-[#5848F5]/60" />
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#5848F5] shadow-[0_0_10px_rgba(88,72,245,0.65)]" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Right: Orbital Circle Showcase */}
        <div className="lg:col-span-7 flex justify-center">
          <div className="relative flex h-[310px] w-[310px] sm:h-[370px] sm:w-[370px] items-center justify-center">
            {/* Outer subtle orbital arc */}
            <div className="absolute -inset-5 rounded-full border border-[#5848F5]/15 pointer-events-none" />
            {/* Top orbital dot */}
            <span className="absolute -top-5 left-1/2 -translate-x-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-[#5848F5]/75 shadow-[0_0_8px_rgba(88,72,245,0.45)]" />
            {/* Bottom orbital dot */}
            <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 translate-y-1/2 h-2.5 w-2.5 rounded-full bg-[#5848F5]/75 shadow-[0_0_8px_rgba(88,72,245,0.45)]" />

            {/* Inner Main Purple Circle */}
            <div className="relative flex h-full w-full flex-col items-center justify-center rounded-full border-[1.5px] border-[#5848F5] bg-[#F7F8FC]/60 dark:bg-[#14141A]/80 px-9 sm:px-12 text-center shadow-[0_12px_40px_rgba(88,72,245,0.06)]">
              <span
                className="font-inter text-[24px] font-semibold leading-[36px] text-[#2E3C56] dark:text-[#F2F4F8]/80 mb-1.5"
                style={{
                  fontFamily: "var(--font-inter), 'Inter', sans-serif",
                }}
              >
                {activeFeature.eyebrow}
              </span>
              <h3
                className="font-inter text-[24px] font-semibold leading-[36px] tracking-[-0.02em] text-[#121619] dark:text-[#F2F4F8]"
                style={{
                  fontFamily: "var(--font-inter), 'Inter', sans-serif",
                }}
              >
                {activeFeature.circleTitle}
              </h3>
              <p
                className="mt-2.5 font-inter text-[14px] font-normal leading-[21px] text-[#121619] dark:text-[#F2F4F8]/80 max-w-[260px]"
                style={{
                  fontFamily: "var(--font-inter), 'Inter', sans-serif",
                }}
              >
                {activeFeature.circleDescription}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
