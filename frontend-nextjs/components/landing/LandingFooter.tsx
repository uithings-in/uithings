"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronUp, ExternalLink } from "lucide-react";

export default function LandingFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="bg-[#F2F4F8] dark:bg-[#0A0A0D] pt-16 pb-10">
      <div className="mx-auto max-w-[1140px] px-6">
        {/* Top Row */}
        <div className="grid grid-cols-1 gap-12 pb-14 lg:grid-cols-12">
          {/* Left: Logo + Newsletter */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-block mb-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/logo.svg?v=2"
                alt="uithings"
                className="h-7 w-auto dark:invert"
              />
            </Link>

            <p
              className="font-inter text-[16px] font-normal leading-[24px] text-[#0A0A0D] dark:text-[#F2F4F8] mb-3"
              style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
            >
              Get monthly newsletter
            </p>

            <form
              onSubmit={handleSubscribe}
              className="flex max-w-[360px] items-center rounded-full border border-[#1D2535] dark:border-white/25 bg-transparent p-1 pl-5 focus-within:border-[#6651EA]"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="Enter your email..."
                className="min-w-0 flex-1 bg-transparent font-inter text-[13px] text-[#121619] dark:text-[#F2F4F8] placeholder:text-[#9CA3AF] dark:placeholder:text-[#F2F4F8]/50 focus:outline-none"
                style={{
                  fontFamily: "var(--font-inter), 'Inter', sans-serif",
                }}
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-[#6651EA] px-6 py-2 font-inter text-[13px] font-medium text-white transition hover:brightness-105 cursor-pointer"
                style={{
                  fontFamily: "var(--font-inter), 'Inter', sans-serif",
                }}
              >
                {subscribed ? "Subscribed!" : "Subscribe"}
              </button>
            </form>
          </div>

          {/* Right: 3 Link Columns */}
          <div
            className="lg:col-span-7 grid grid-cols-3 gap-8 font-inter text-[16px] font-normal leading-[24px] text-[#0A0A0D] dark:text-[#F2F4F8]"
            style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
          >
            <ul className="space-y-4">
              <li>
                <Link href="/" className="hover:text-[#6651EA] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/components"
                  className="hover:text-[#6651EA] transition-colors"
                >
                  Components
                </Link>
              </li>
              <li>
                <Link
                  href="/components"
                  className="hover:text-[#6651EA] transition-colors"
                >
                  Templates
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="hover:text-[#6651EA] transition-colors"
                >
                  Pricing
                </Link>
              </li>
            </ul>

            <ul className="space-y-4">
              <li>
                <Link
                  href="/about"
                  className="hover:text-[#6651EA] transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="hover:text-[#6651EA] transition-colors"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/components"
                  className="hover:text-[#6651EA] transition-colors"
                >
                  Docs
                </Link>
              </li>
              <li>
                <Link
                  href="/add-component"
                  className="hover:text-[#6651EA] transition-colors"
                >
                  Contribute
                </Link>
              </li>
            </ul>

            <ul className="space-y-4">
              <li>
                <Link
                  href="/terms-conditions"
                  className="hover:text-[#6651EA] transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-[#6651EA] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="hover:text-[#6651EA] transition-colors"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-conditions"
                  className="hover:text-[#6651EA] transition-colors"
                >
                  Licenses
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Row */}
        <div
          className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 font-inter text-[16px] font-normal leading-[24px] text-[#0A0A0D] dark:text-[#F2F4F8]"
          style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
        >
          <p className="text-[16px] font-normal leading-[24px] text-[#0A0A0D] dark:text-[#F2F4F8]">
            &copy; 2026 uithings. All rights reserved
          </p>

          {/* 3 Dark Circular Social Icons */}
          <div className="flex items-center gap-2.5">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0F0B3A] text-white transition hover:bg-[#6651EA]"
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
              </svg>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0F0B3A] text-white transition hover:bg-[#6651EA]"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://uithings.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Website"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0F0B3A] text-white transition hover:bg-[#6651EA]"
            >
              <ExternalLink size={14} strokeWidth={1.8} />
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 font-inter text-[16px] font-normal leading-[24px] text-[#0A0A0D] dark:text-[#F2F4F8] hover:text-[#6651EA] dark:hover:text-[#818CF8] transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ChevronUp size={16} strokeWidth={1.8} />
          </button>
        </div>
      </div>
    </footer>
  );
}
