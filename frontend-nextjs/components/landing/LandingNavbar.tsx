"use client";

import React, { useState, useEffect, useLayoutEffect } from "react";
import Link from "next/link";
import { Menu, X, User, MoonStar, Sun } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const NAV_LINKS = [
  { label: "Components", href: "/components" },
  { label: "Template", href: "/components" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ’s", href: "/faq" },
  { label: "Contact", href: "/contact" },
  { label: "Docs", href: "/components" },
];

export default function LandingNavbar({ solid = false }: { solid?: boolean }) {
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);

  const useIsomorphicLayoutEffect =
    typeof window !== "undefined" ? useLayoutEffect : useEffect;

  useIsomorphicLayoutEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function toggleTheme() {
    const nextDark = !isDark;
    setIsDark(nextDark);
    if (nextDark) {
      document.documentElement.classList.add("dark");
      document.documentElement.style.backgroundColor = "#000000";
      document.documentElement.style.colorScheme = "dark";
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      document.documentElement.style.backgroundColor = "#FAFAFB";
      document.documentElement.style.colorScheme = "light";
      localStorage.setItem("theme", "light");
    }
  }

  return (
    <header
      className={`sticky top-0 z-50 h-[66px] w-full ${solid ? "" : "landing-navbar-scroll"} ${
        solid || scrolled || mobileOpen
          ? "bg-[#F2F4F8]/95 backdrop-blur-md border-b border-black/[0.06] shadow-[0_2px_12px_rgba(15,17,21,0.04)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[66px] max-w-[1140px] items-center justify-between px-6">
        {/* Left: Logo */}
        <Link href="/" className="flex items-center shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/logo.svg?v=2" alt="uithings" className="h-7 w-auto" />
        </Link>

        {/* Center: Nav Links */}
        <nav
          className="hidden md:flex items-center gap-[35px] font-inter font-medium text-[16px] leading-[24px]"
          style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-[16px] font-medium leading-[24px] text-[#0A0A0D] hover:text-[#5848F5] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right: Login / User */}
        <div
          className="hidden md:flex items-center gap-3 font-inter font-medium text-[16px] leading-[24px]"
          style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
        >
          {user ? (
            <div className="flex items-center gap-3">
              <Link
                href="/components"
                className="inline-flex items-center gap-2 rounded-full border border-[#E2E5EC] bg-white px-3.5 py-1.5 text-[16px] font-medium leading-[24px] text-[#111318] hover:border-[#5848F5] transition-colors"
              >
                <User size={15} className="text-[#5848F5]" />
                <span>{user.name?.split(" ")[0] || "Account"}</span>
              </Link>
              <button
                type="button"
                onClick={logout}
                className="text-[16px] font-medium leading-[24px] text-[#646A78] hover:text-[#111318] transition-colors cursor-pointer"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="inline-flex items-center gap-2">
              <Link
                href="/login"
                className="inline-flex items-center text-[16px] font-medium leading-[24px] text-[#111318] hover:text-[#5848F5] transition-colors"
              >
                <span>Login</span>
              </Link>
              <span
                aria-hidden="true"
                className="h-4 border-l border-dotted border-[#9CA3AF]"
              />
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                className="inline-flex items-center justify-center text-[#111318] hover:text-[#5848F5] transition-colors cursor-pointer"
              >
                {isDark ? (
                  <Sun size={18} strokeWidth={1.75} />
                ) : (
                  <MoonStar size={18} strokeWidth={1.75} />
                )}
              </button>
            </div>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-[#111318] hover:bg-black/5"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-black/[0.06] bg-[#F4F5F8] px-6 py-4 space-y-3">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-1.5 text-[14px] font-medium text-[#2A2D36] hover:text-[#5848F5]"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-black/[0.06]">
            {user ? (
              <div className="flex items-center justify-between">
                <Link
                  href="/components"
                  onClick={() => setMobileOpen(false)}
                  className="text-[14px] font-medium text-[#111318]"
                >
                  {user.name || "Account"}
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setMobileOpen(false);
                  }}
                  className="text-[13px] font-medium text-[#646A78]"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center text-[14px] font-medium text-[#111318]"
                >
                  <span>Login</span>
                </Link>
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                  className="inline-flex items-center justify-center text-[#111318] hover:text-[#5848F5]"
                >
                  {isDark ? <Sun size={18} /> : <MoonStar size={18} />}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
