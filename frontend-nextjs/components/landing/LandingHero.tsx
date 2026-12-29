import React from "react";
import Link from "next/link";
import { ArrowDownToLine } from "lucide-react";

export default function LandingHero() {
  return (
    <section className="relative mx-auto max-w-[1140px] px-6 pt-8 pb-0 sm:pt-10 sm:pb-0">
      {/* Background Line Abstract */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/line-abstract.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 sm:-left-6 -top-8 z-0 w-[640px] sm:w-[834px] max-w-none select-none dark:invert dark:opacity-50"
      />

      {/* Centered Headline */}
      <div className="relative z-10 flex flex-col items-center gap-8 text-center">
        <h1
          className="font-inter text-[40px] sm:text-[52px] md:text-[60px] font-bold leading-[1.15] md:leading-[75px] tracking-[-0.03em] text-[#121619] dark:text-[#F2F4F8]"
          style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
        >
          Streamline Design with
          <br />
          Components
        </h1>

        <p
          className="mx-auto max-w-[680px] font-inter text-[16px] sm:text-[20px] font-normal leading-[1.5] sm:leading-[30px] text-[#121619] dark:text-[#F2F4F8]"
          style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
        >
          Accelerate your workflow with highly adaptable, accessible and
          consistent components built for modern design system.
        </p>

        <div className="flex justify-center">
          <Link
            href="/components"
            className="inline-flex h-[50px] w-[200px] items-center justify-center gap-2 rounded-full border-2 border-[#6651EA] bg-[#6651EA] p-[16px] font-inter text-[16px] font-bold leading-[24px] text-[#FFFFFF] shadow-[0_8px_22px_rgba(102,81,234,0.28)] transition-all hover:brightness-105 active:scale-[0.99]"
            style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
          >
            <span>Download Now</span>
            <ArrowDownToLine color="#FFFFFF" strokeWidth={1.5} />
          </Link>
        </div>
      </div>

      {/* Bottom 2-Column Showcase */}
      <div className="relative z-10 mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* Left Copy */}
        <div className="lg:col-span-5 lg:pl-10 lg:-mt-14">
          <p
            className="font-inter text-[20px] font-normal leading-[25px] text-[#2E3C56] dark:text-[#F2F4F8]/80 mb-1.5"
            style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
          >
            Individuals
          </p>
          <h2
            className="font-inter text-[24px] font-bold leading-[36px] tracking-[-0.02em] text-[#121619] dark:text-[#F2F4F8] mb-3.5"
            style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
          >
            Elevate Your Creative Workflow
          </h2>
          <ul className="space-y-2.5 font-sans text-[16px] font-normal leading-[24px] text-[#121619] dark:text-[#F2F4F8]">
            <li className="flex items-start gap-2.5">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#121619] dark:bg-[#F2F4F8]" />
              <span>Endless customization option</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#121619] dark:bg-[#F2F4F8]" />
              <span>
                Stop starting from scratch and drag-and-drop complex, nested
                components directly into your workspace.
              </span>
            </li>
          </ul>
        </div>

        {/* Right Tablet Image */}
        <div className="lg:col-span-7 flex justify-center lg:justify-end">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/tab-light.svg"
            alt="UI Things Components Preview"
            className="w-full max-w-[560px] h-auto select-none block dark:hidden"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/tab-dark.svg"
            alt="UI Things Components Preview"
            className="w-full max-w-[560px] h-auto select-none hidden dark:block"
          />
        </div>
      </div>
    </section>
  );
}
