import React from "react";
import Link from "next/link";
import { Check, Info, Sparkles } from "lucide-react";

const PLANS = [
  {
    name: "Basic",
    subtitle: "Simple and Affordable Plans",
    price: "₹299",
    period: "per user / 90 days",
    featured: false,
    features: [
      "100 Components",
      "Figma variables",
      "Dark mode variables",
      "Component properties",
      "Auto layout 5.0",
    ],
  },
  {
    name: "Advanced",
    subtitle: "Unlock More Features and Possibilities",
    price: "₹499",
    period: "per user / 180 days",
    featured: true,
    features: [
      "250 Components",
      "Figma variables",
      "Dark mode variables",
      "Component properties",
      "Interactive components",
      "Auto Layout 5.0",
    ],
  },
  {
    name: "Premium",
    subtitle: "Premium Benefits for Maximum Value",
    price: "₹599",
    period: "per user / 365 days",
    featured: false,
    features: [
      "Unlimited Components",
      "Figma variables",
      "Dark mode variables",
      "Component properties",
      "Auto Layout 5.0",
    ],
  },
];

export default function LandingPricing({
  showBadge = true,
}: {
  showBadge?: boolean;
}) {
  return (
    <section
      className={`relative mx-auto max-w-[1040px] px-6 ${
        showBadge ? "py-20" : "pt-8 pb-20 sm:pt-10"
      }`}
    >
      {/* Header */}
      <div
        className={`relative z-10 flex flex-col items-center gap-4 text-center ${
          showBadge ? "" : "pt-2 pb-10"
        }`}
      >
        {showBadge ? (
          <span
            className="inline-flex min-h-[33px] min-w-[98px] items-center justify-center gap-[10px] rounded-full border border-[#2E3C56] dark:border-[#F2F4F8]/35 bg-transparent px-2.5 py-[5px] font-inter text-[14px] font-normal leading-[21px] text-[#0A0A0D] dark:text-[#F2F4F8]"
            style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
          >
            Price Plans
          </span>
        ) : (
          <div className="inline-flex items-center gap-1.5 font-inter text-[13px] font-medium text-[#121619] dark:text-[#F2F4F8]">
            <Sparkles size={14} className="text-[#6651EA]" />
            <span>Pricing</span>
          </div>
        )}

        <h2
          className="font-inter text-[32px] sm:text-[48px] font-bold leading-[1.15] sm:leading-[60px] tracking-[-0.03em] text-[#0A0A0D] dark:text-[#F2F4F8]"
          style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
        >
          Plans that grow with you
        </h2>

        <p
          className="mx-auto max-w-[660px] font-inter text-[16px] sm:text-[20px] font-normal leading-[1.5] sm:leading-[30px] text-[#0A0A0D] dark:text-[#F2F4F8]"
          style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
        >
          Transparent pricing tailored to your needs, ensuring affordability
          <br className="hidden sm:inline" /> without compromising on quality.
        </p>
      </div>

      {/* 3-Column Pricing Cards */}
      <div className="relative z-10 mx-auto mt-14 grid max-w-[1000px] grid-cols-1 items-center gap-6 md:grid-cols-3">
        {PLANS.map((plan) =>
          plan.featured ? (
            <div
              key={plan.name}
              className="rounded-2xl bg-gradient-to-b from-[#3B42D8] via-[#7A7CE6] to-[#F4A688] p-[2px] shadow-[0_18px_45px_rgba(59,66,216,0.14)]"
            >
              <div className="rounded-t-[14px] bg-[#3B42D8] py-2.5 text-center text-[11px] font-semibold uppercase tracking-wider text-white">
                BEST VALUE TO PRICE
              </div>
              <div className="rounded-t-2xl rounded-b-[14px] bg-[#F7F8FA] dark:bg-[#14141A] p-7">
                <div className="flex justify-end">
                  <Info size={18} strokeWidth={1.6} className="text-[#121619] dark:text-[#F2F4F8]" />
                </div>

                <div className="mt-4">
                  <h3
                    className="font-inter text-[22px] font-normal text-[#121619] dark:text-[#F2F4F8]"
                    style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
                  >
                    {plan.name}{" "}
                    <span className="font-serif italic font-bold text-[24px]">plan</span>
                  </h3>
                  <p className="mt-1 text-[12.5px] text-[#2A2D36] dark:text-[#F2F4F8]/80">
                    {plan.subtitle}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3">
                  <Link
                    href="/pricing"
                    className="inline-flex items-center justify-center rounded-full border border-[#1D2535] dark:border-[#F2F4F8]/30 bg-[#8E7DF4] px-7 py-2 text-[13px] font-medium text-white transition-all hover:brightness-105"
                  >
                    Buy Now
                  </Link>
                  <div className="text-left">
                    <div className="font-inter text-[22px] font-bold leading-none text-[#121619] dark:text-[#F2F4F8]">
                      {plan.price}
                    </div>
                    <div className="mt-1 text-[11px] text-[#2A2D36] dark:text-[#F2F4F8]/75">
                      {plan.period}
                    </div>
                  </div>
                </div>

                <div className="my-6 h-px w-full bg-[#E5E7EB] dark:bg-white/10" />

                <ul className="space-y-3.5">
                  {plan.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-3 text-[13px] text-[#2A2D36] dark:text-[#F2F4F8]/85"
                    >
                      <Check
                        size={14}
                        strokeWidth={2}
                        className="shrink-0 text-[#4B5563] dark:text-[#F2F4F8]/70"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div
              key={plan.name}
              className="rounded-2xl border border-[#1D2535]/70 dark:border-white/15 bg-[#F7F8FA] dark:bg-[#14141A] p-7 shadow-[0_6px_24px_rgba(15,17,21,0.05)]"
            >
              <div className="flex justify-end">
                <Info size={18} strokeWidth={1.6} className="text-[#121619] dark:text-[#F2F4F8]" />
              </div>

              <div className="mt-4">
                <h3
                  className="font-inter text-[22px] font-normal text-[#121619] dark:text-[#F2F4F8]"
                  style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
                >
                  {plan.name}{" "}
                  <span className="font-serif italic font-bold text-[24px]">plan</span>
                </h3>
                <p className="mt-1 text-[12.5px] text-[#2A2D36] dark:text-[#F2F4F8]/80">
                  {plan.subtitle}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3">
                <Link
                  href="/pricing"
                  className="inline-flex items-center justify-center rounded-full border border-[#1D2535] dark:border-[#F2F4F8]/40 bg-transparent px-7 py-2 text-[13px] font-medium text-[#121619] dark:text-[#F2F4F8] transition-colors hover:bg-[#121619] hover:text-white dark:hover:bg-[#F2F4F8] dark:hover:text-[#0A0A0D]"
                >
                  Buy Now
                </Link>
                <div className="text-left">
                  <div className="font-inter text-[22px] font-bold leading-none text-[#121619] dark:text-[#F2F4F8]">
                    {plan.price}
                  </div>
                  <div className="mt-1 text-[11px] text-[#2A2D36] dark:text-[#F2F4F8]/75">
                    {plan.period}
                  </div>
                </div>
              </div>

              <div className="my-6 h-px w-full bg-[#E5E7EB] dark:bg-white/10" />

              <ul className="space-y-3.5">
                {plan.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-center gap-3 text-[13px] text-[#2A2D36] dark:text-[#F2F4F8]/85"
                  >
                    <Check
                      size={14}
                      strokeWidth={2}
                      className="shrink-0 text-[#4B5563] dark:text-[#F2F4F8]/70"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )
        )}
      </div>
    </section>
  );
}
