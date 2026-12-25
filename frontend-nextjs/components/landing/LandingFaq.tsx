"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus } from "lucide-react";

const FAQS = [
  {
    question: "What is Ui Things",
    answer:
      "Ui Things is a comprehensive UI design system and component library crafted to help designers and developers build polished, modern interfaces with speed and precision.",
  },
  {
    question: "How does Ui Things improve my workflow?",
    answer:
      "Instead of building common UI patterns from scratch, you can browse, copy, and paste production-ready components directly into your project in seconds.",
  },
  {
    question: "Is Ui Things customizable?",
    answer:
      "Yes! Every component is built with clean tokens and utility classes so you can easily adapt colors, typography, spacing, and themes to match your brand.",
  },
  {
    question: "Can I use Ui Things for client projects?",
    answer:
      "Yes, our plans include commercial usage rights so you can use UI Things components across personal, freelance, and client projects.",
  },
];

export default function LandingFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="mx-auto max-w-[1040px] px-6 py-20">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Left Column */}
        <div className="lg:col-span-5">
          <h2
            className="font-inter text-[32px] sm:text-[38px] font-bold leading-[1.15] tracking-[-0.02em] text-[#121619] dark:text-[#F2F4F8]"
            style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
          >
            Any questions?
            <br />
            We got you.
          </h2>

          <p
            className="mt-5 max-w-[380px] font-inter text-[15px] font-normal leading-[24px] text-[#2A2D36] dark:text-[#F2F4F8]/80"
            style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
          >
            From pricing to features — here are the answers to common questions
            about ...
          </p>

          <Link
            href="/faq"
            className="mt-7 inline-flex items-center gap-2 font-inter text-[14px] font-semibold text-[#1D4ED8] dark:text-[#818CF8] hover:underline"
            style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
          >
            <span>More FAQs</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* Right Column Accordion */}
        <div className="lg:col-span-7 divide-y divide-[#475569]/60 dark:divide-white/15 border-b border-[#475569]/60 dark:border-white/15">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question} className="py-6 first:pt-0">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span
                    className="font-inter text-[17px] font-semibold text-[#121619] dark:text-[#F2F4F8]"
                    style={{
                      fontFamily: "var(--font-inter), 'Inter', sans-serif",
                    }}
                  >
                    {faq.question}
                  </span>
                  <span className="shrink-0 text-[#121619] dark:text-[#F2F4F8]">
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>

                {isOpen && (
                  <p
                    className="mt-4 pr-8 font-inter text-[14px] font-normal leading-[22px] text-[#2A2D36] dark:text-[#F2F4F8]/80"
                    style={{
                      fontFamily: "var(--font-inter), 'Inter', sans-serif",
                    }}
                  >
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
