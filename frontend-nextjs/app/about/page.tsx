import React from "react";
import { Sparkles } from "lucide-react";
import LandingNavbar from "@/components/landing/LandingNavbar";
import LandingContribute from "@/components/landing/LandingContribute";
import LandingFooter from "@/components/landing/LandingFooter";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F2F4F8] dark:bg-[#0A0A0D] font-sans text-[#111318] dark:text-[#F2F4F8] selection:bg-[#5848F5] selection:text-white">
      <LandingNavbar />

      <main className="bg-[#F2F4F8] dark:bg-[#0A0A0D]">
        <section className="relative mx-auto max-w-[1040px] px-6 pt-8 pb-16 sm:pt-10 sm:pb-20">
          {/* Background Line Abstract */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/line-abstract.svg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -left-10 -top-6 z-0 w-[640px] sm:w-[760px] max-w-none select-none dark:invert dark:opacity-50"
          />

          {/* Centered Header */}
          <div className="relative z-10 pt-2 pb-10 text-center">
            <div className="inline-flex items-center gap-1.5 font-inter text-[13px] font-medium text-[#121619] dark:text-[#F2F4F8]">
              <Sparkles size={14} className="text-[#6651EA]" />
              <span>About Us</span>
            </div>

            <h1
              className="mt-4 font-inter text-[36px] sm:text-[48px] font-bold leading-[1.15] tracking-[-0.03em] text-[#121619] dark:text-[#F2F4F8]"
              style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
            >
              About Us- best rating
            </h1>

            <p
              className="mx-auto mt-3 max-w-[600px] font-inter text-[17px] sm:text-[20px] font-normal leading-[30px] text-[#2E3C56] dark:text-[#F2F4F8]"
              style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
            >
              Get to know the team dedicated to making your experience
              <br className="hidden sm:inline" /> effortless.
            </p>
          </div>

          {/* 2-Column Content */}
          <div className="relative z-10 mx-auto mt-14 grid max-w-[980px] grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left Column: Copy */}
            <div
              className="lg:col-span-7 space-y-5 font-inter text-[14px] font-normal leading-[22px] text-[#2A2D36] dark:text-[#F2F4F8]"
              style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
            >
              <p>
                Crafting scalable Figma components and intuitive digital
                experiences.
              </p>
              <p>
                We help designers, startups, and teams build faster with
                production-ready Figma component libraries, custom UI/UX design,
                and modern websites.
              </p>

              <div className="pt-2">
                <h2 className="font-inter text-[17px] font-bold text-[#121619] dark:text-[#F2F4F8] mb-2">
                  Who We Are
                </h2>
                <p>
                  Great digital products start with a solid foundation. We are a
                  dedicated UI/UX design studio and component creator focused on
                  bridging the gap between clean visual design and real-world
                  usability. Whether we are building modular Figma libraries or
                  designing a complete web experience from scratch, every pixel,
                  grid, and interaction is crafted with precision and purpose.
                </p>
              </div>

              <div className="pt-2 space-y-3.5">
                <h2 className="font-inter text-[17px] font-bold text-[#121619] dark:text-[#F2F4F8]">
                  What We Do
                </h2>
                <p>
                  Figma Components &amp; Design Systems: Ready-to-use, scalable
                  components built with clean structure, Auto Layout, and
                  flexible variants so you can design faster without reinventing
                  the wheel.
                </p>
                <p>
                  UI/UX Design: Intuitive web and mobile app interfaces focused
                  on clear user flows, accessibility, and effortless usability.
                </p>
                <p>
                  Website Design: Modern, responsive websites tailored to
                  showcase your brand and turn visitors into customers.
                </p>
                <p>
                  Custom Design Solutions: Ongoing UI/UX support, prototyping,
                  and visual refreshes for growing products and teams.
                </p>
              </div>

              <div className="pt-2">
                <h2 className="font-inter text-[17px] font-bold text-[#121619] dark:text-[#F2F4F8] mb-2">
                  Our Mission
                </h2>
                <p>
                  To eliminate repetitive design busywork and empower creators
                  and businesses to ship better, sharper digital products in
                  half the time.
                </p>
              </div>

              <div className="pt-2">
                <h2 className="font-inter text-[17px] font-bold text-[#121619] dark:text-[#F2F4F8] mb-2">
                  Ready to build something great?
                </h2>
                <p>
                  Explore our ready-to-use Figma components or reach out to
                  discuss your next UI/UX project
                </p>
              </div>
            </div>

            {/* Right Column: Portrait */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end lg:pt-10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/Character.svg"
                alt="UI Things designer holding a laptop"
                className="w-full max-w-[340px] h-auto object-contain select-none"
              />
            </div>
          </div>
        </section>

        <LandingContribute />
      </main>

      <LandingFooter />
    </div>
  );
}
