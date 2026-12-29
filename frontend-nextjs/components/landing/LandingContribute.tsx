import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function LandingContribute() {
  return (
    <section className="relative mx-auto max-w-[920px] px-6 py-24 text-center">
      {/* Centered Line Abstract Behind Illustration */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/line-abstract.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -top-36 z-0 w-[680px] max-w-none -translate-x-1/2 select-none dark:invert dark:opacity-50"
      />

      {/* Wireframe Upload Graphic */}
      <div className="relative z-10 mx-auto mb-5 flex h-32 w-36 items-center justify-center dark:invert dark:hue-rotate-180">
        <svg
          width="136"
          height="120"
          viewBox="0 0 136 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Main Browser Window */}
          <rect
            x="16"
            y="8"
            width="92"
            height="72"
            rx="8"
            fill="#F8F9FB"
            stroke="#525A65"
            strokeWidth="2"
          />
          {/* Top Bar */}
          <path
            d="M16 16C16 11.5817 19.5817 8 24 8H100C104.418 8 108 11.5817 108 16V20H16V16Z"
            fill="#C7CCD4"
            stroke="#525A65"
            strokeWidth="2"
          />
          <circle cx="25" cy="14" r="1.8" fill="#F8F9FB" />
          <circle cx="32" cy="14" r="1.8" fill="#F8F9FB" />
          <circle cx="39" cy="14" r="1.8" fill="#F8F9FB" />

          {/* Dashed Inner Dropzone */}
          <rect
            x="27"
            y="29"
            width="70"
            height="41"
            rx="6"
            stroke="#525A65"
            strokeWidth="1.8"
            strokeDasharray="5 4"
          />
          {/* Center Plus */}
          <line
            x1="62"
            y1="42"
            x2="62"
            y2="57"
            stroke="#525A65"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <line
            x1="54.5"
            y1="49.5"
            x2="69.5"
            y2="49.5"
            stroke="#525A65"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* Curved Arrow Below Window */}
          <path
            d="M58 95C50 95 45 90 45 83"
            stroke="#525A65"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M41 87L45 82L49 87"
            stroke="#525A65"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Back Tilted Image Card */}
          <rect
            x="64"
            y="60"
            width="46"
            height="40"
            rx="7"
            transform="rotate(-8 64 60)"
            fill="#F8F9FB"
            stroke="#525A65"
            strokeWidth="2"
          />

          {/* Front Image Card */}
          <rect
            x="72"
            y="54"
            width="48"
            height="42"
            rx="7"
            fill="#F8F9FB"
            stroke="#525A65"
            strokeWidth="2"
          />
          {/* Mountain & Sun inside front card */}
          <circle cx="88" cy="67" r="3.5" fill="#C7CCD4" />
          <path
            d="M78 88L88 76L95 83L101 77L112 88H78Z"
            fill="#C7CCD4"
          />

          {/* Pointer Cursor */}
          <path
            d="M103 77L108 98L113 91L121 90L103 77Z"
            fill="#F8F9FB"
            stroke="#525A65"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Heading & Copy */}
      <h2
        className="relative z-10 font-inter text-[26px] sm:text-[30px] font-bold tracking-[-0.02em] text-[#121619] dark:text-[#F2F4F8]"
        style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
      >
        Upload Your Contribution
      </h2>

      <p
        className="relative z-10 mx-auto mt-3 max-w-[680px] font-inter text-[16px] sm:text-[18px] font-normal leading-[28px] text-[#121619] dark:text-[#F2F4F8]"
        style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
      >
        Create Once, Store Your Designs, and Reuse Them Across Your Projects and
        <br className="hidden sm:inline" /> Others&rsquo; Work with Our UI
        Components
      </p>

      <div className="relative z-10 mt-7 flex justify-center">
        <Link
          href="/add-component"
          className="inline-flex h-[50px] w-[200px] items-center justify-center gap-0 rounded-full border-2 border-[#9B8DF1] bg-[#6651EA] p-[16px] font-inter text-[16px] font-bold leading-[24px] text-[#FFFFFF] shadow-[0_8px_22px_rgba(102,81,234,0.28)] transition-all hover:brightness-105"
          style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
        >
          <span>Upload Now</span>
          <ArrowUpRight size={18} strokeWidth={2} className="ml-2" />
        </Link>
      </div>
    </section>
  );
}
