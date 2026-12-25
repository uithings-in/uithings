import React from "react";
import { Globe, Copy, ClipboardCheck } from "lucide-react";

const STEPS = [
  {
    number: "1",
    title: "Browse",
    description: "Explore All Components brows all components.",
    Icon: Globe,
  },
  {
    number: "2",
    title: "Copy",
    description: "Copy from 100+ designs just copy the components",
    Icon: Copy,
  },
  {
    number: "3",
    title: "Paste",
    description: "Paste into your project for stunning view",
    Icon: ClipboardCheck,
  },
];

export default function LandingProcess() {
  return (
    <section className="mx-auto max-w-[1040px] px-6 pt-8 pb-4 sm:pt-10 sm:pb-6">
      {/* Header */}
      <div className="flex flex-col items-center gap-[18px] text-center">
        <span
          className="inline-flex min-h-[33px] min-w-[98px] items-center justify-center gap-[10px] rounded-full border border-[#2E3C56] dark:border-[#F2F4F8]/35 bg-transparent px-2.5 py-[5px] font-inter text-[14px] font-normal leading-[21px] text-[#121619] dark:text-[#F2F4F8]"
          style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
        >
          Step Taken
        </span>

        <h2
          className="font-inter text-[32px] sm:text-[48px] font-bold leading-[1.15] sm:leading-[60px] tracking-[-0.03em] text-[#121619] dark:text-[#F2F4F8]"
          style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
        >
          Skip the weeks. Design your
          <br />
          dream site in minutes.
        </h2>

        <p
          className="font-inter text-[16px] sm:text-[20px] font-normal leading-[1.5] sm:leading-[30px] text-[#121619] dark:text-[#F2F4F8]"
          style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
        >
          Brand it. Build it. Go live—fully responsive, zero hassle.
        </p>
      </div>

      {/* Desktop Wavy Timeline */}
      <div className="relative mx-auto mt-16 hidden h-[300px] max-w-[1040px] md:block">
        {/* Wavy Purple Curve */}
        <svg
          viewBox="0 0 1040 260"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="pointer-events-none absolute inset-x-0 top-2 h-[260px] w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M 0 165 C 120 185, 200 205, 310 175 C 425 142, 485 52, 590 52 C 695 52, 765 182, 875 182 C 945 182, 995 145, 1040 148"
            stroke="#6651EA"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>

        {/* Step 1: Browse (above left trough) */}
        <div className="absolute left-[10%] top-[60px] w-[220px]">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-inter text-[20px] font-bold leading-[28px] text-[#121619] dark:text-[#F2F4F8]">
                Browse
              </h3>
              <p className="mt-1 font-sans text-[13px] leading-[19px] text-[#2A2D36] dark:text-[#F2F4F8]/80">
                Explore All Components
                <br />
                brows all components.
              </p>
            </div>
            <span className="font-inter text-[56px] font-bold leading-none text-[#DCDCE2] dark:text-white/15 select-none -mt-1">
              1
            </span>
          </div>
          <div className="mt-[34px] ml-1 inline-flex h-14 w-14 items-center justify-center rounded-2xl border-[1.5px] border-[#C7BDF8] dark:border-[#6651EA]/60 bg-[#F1EFFE] dark:bg-[#17152B] shadow-[0_8px_20px_rgba(102,81,234,0.12)]">
            <Globe size={24} className="text-[#121619] dark:text-[#F2F4F8]" strokeWidth={1.5} />
          </div>
        </div>

        {/* Step 2: Copy (icon on center peak, text below) */}
        <div className="absolute left-[46%] top-[30px] w-[220px]">
          <div className="mb-5 ml-14 inline-flex h-14 w-14 items-center justify-center rounded-2xl border-[1.5px] border-[#C7BDF8] dark:border-[#6651EA]/60 bg-[#F1EFFE] dark:bg-[#17152B] shadow-[0_8px_20px_rgba(102,81,234,0.12)]">
            <Copy size={24} className="text-[#121619] dark:text-[#F2F4F8]" strokeWidth={1.5} />
          </div>
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-inter text-[20px] font-bold leading-[28px] text-[#121619] dark:text-[#F2F4F8]">
                Copy
              </h3>
              <p className="mt-1 font-sans text-[13px] leading-[19px] text-[#2A2D36] dark:text-[#F2F4F8]/80">
                Copy from 100+ designs
                <br />
                just copy the components
              </p>
            </div>
            <span className="font-inter text-[56px] font-bold leading-none text-[#DCDCE2] dark:text-white/15 select-none -mt-1">
              2
            </span>
          </div>
        </div>

        {/* Step 3: Paste (icon on right trough, text & 3 below) */}
        <div className="absolute right-[4%] top-[154px] w-[220px]">
          <div className="mb-3 ml-20 inline-flex h-14 w-14 items-center justify-center rounded-2xl border-[1.5px] border-[#C7BDF8] dark:border-[#6651EA]/60 bg-[#F1EFFE] dark:bg-[#17152B] shadow-[0_8px_20px_rgba(102,81,234,0.12)]">
            <ClipboardCheck
              size={24}
              className="text-[#121619] dark:text-[#F2F4F8]"
              strokeWidth={1.5}
            />
          </div>
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-inter text-[20px] font-bold leading-[28px] text-[#121619] dark:text-[#F2F4F8]">
                Paste
              </h3>
              <p className="mt-1 font-sans text-[13px] leading-[19px] text-[#2A2D36] dark:text-[#F2F4F8]/80">
                Paste into your project
                <br />
                for stunning view
              </p>
            </div>
            <span className="font-inter text-[56px] font-bold leading-none text-[#DCDCE2] dark:text-white/15 select-none -mt-1">
              3
            </span>
          </div>
        </div>
      </div>

      {/* Mobile Steps */}
      <div className="mt-10 grid grid-cols-1 gap-5 md:hidden">
        {STEPS.map((step) => {
          const Icon = step.Icon;
          return (
            <div
              key={step.number}
              className="flex items-center justify-between rounded-2xl border border-[#E5E7EB] dark:border-white/15 bg-white dark:bg-[#14141A] p-5 shadow-xs"
            >
              <div className="flex items-start gap-3.5">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E2E5EC] dark:border-white/15 bg-[#F8F9FB] dark:bg-[#1E1B4B]">
                  <Icon size={18} className="text-[#5848F5] dark:text-[#818CF8]" />
                </div>
                <div>
                  <h3 className="font-heading text-[16px] font-bold text-[#111318] dark:text-[#F2F4F8]">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-[13px] text-[#646A78] dark:text-[#F2F4F8]/80">
                    {step.description}
                  </p>
                </div>
              </div>
              <span className="font-heading text-[36px] font-bold leading-none text-[#D5D8E2] dark:text-white/15">
                {step.number}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
