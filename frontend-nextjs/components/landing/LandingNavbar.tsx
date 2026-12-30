"use client";

import React, { useState, useEffect, useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { Menu, X, User, MoonStar, Sun, LayoutDashboard, LogOut } from "lucide-react";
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

export default function LandingNavbar({
  solid = false,
  noShadow = false,
}: {
  solid?: boolean;
  noShadow?: boolean;
}) {
  const { user, isInitialized, logout, setLoginModalOpen } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") setProfileOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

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
    const root = document.documentElement;
    const nextDark = !isDark;

    const applyTheme = () => {
      setIsDark(nextDark);
      if (nextDark) {
        root.classList.add("dark");
        root.style.backgroundColor = "#0A0A0D";
        root.style.colorScheme = "dark";
        localStorage.setItem("theme", "dark");
      } else {
        root.classList.remove("dark");
        root.style.backgroundColor = "#F2F4F8";
        root.style.colorScheme = "light";
        localStorage.setItem("theme", "light");
      }
    };

    const docWithTransition = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };

    if (
      typeof docWithTransition.startViewTransition === "function" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      docWithTransition.startViewTransition(applyTheme);
    } else {
      applyTheme();
    }
  }

  return (
    <header
      className={`sticky top-0 z-50 h-[66px] w-full ${
        solid ? "" : `landing-navbar-scroll${noShadow ? " landing-navbar-no-shadow" : ""}`
      } ${
        solid || scrolled || mobileOpen
          ? noShadow
            ? "bg-[#F2F4F8]/95 dark:bg-[#0A0A0D]/95 backdrop-blur-md border-b border-transparent"
            : "bg-[#F2F4F8]/95 dark:bg-[#0A0A0D]/95 backdrop-blur-md border-b border-black/[0.06] dark:border-white/[0.08] shadow-[0_2px_12px_rgba(15,17,21,0.04)] dark:shadow-[0_2px_12px_rgba(0,0,0,0.35)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[66px] max-w-[1140px] items-center justify-between px-6">
        {/* Left: Logo */}
        <Link href="/" className="flex items-center shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/logo.svg?v=2" alt="uithings" className="h-7 w-auto dark:invert" />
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
              className="text-[16px] font-medium leading-[24px] text-[#0A0A0D] dark:text-[#F2F4F8] hover:text-[#5848F5] dark:hover:text-[#818CF8] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right: Login / Profile + Theme Toggle */}
        <div
          className="hidden md:flex items-center gap-2 font-inter font-medium text-[16px] leading-[24px]"
          style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
        >
          {user ? (
            <div ref={profileRef} className="relative flex items-center">
              <button
                type="button"
                onClick={() => setProfileOpen((prev) => !prev)}
                aria-label="User Profile"
                aria-expanded={profileOpen}
                title={user.name || user.email || "Account"}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-black/10 dark:border-white/20 bg-gradient-to-tr from-[#6651EA] to-[#8B5CF6] text-[12px] font-bold text-white shadow-xs transition hover:ring-2 hover:ring-[#6651EA]/40 cursor-pointer"
              >
                {user.profilePicture ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={user.profilePicture}
                    alt={user.name || "Profile"}
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : user.name ? (
                  user.name
                    .split(" ")
                    .slice(0, 2)
                    .map((w) => w[0]?.toUpperCase() ?? "")
                    .join("")
                ) : (
                  <User size={15} />
                )}
              </button>

              <div
                aria-hidden={!profileOpen}
                className={`absolute right-0 top-[calc(100%+10px)] z-[100] w-56 origin-top-right rounded-xl border border-black/10 dark:border-white/15 bg-white/95 dark:bg-[#14141A]/95 backdrop-blur-md p-1.5 shadow-[0_12px_32px_rgba(15,17,21,0.12)] dark:shadow-[0_12px_32px_rgba(0,0,0,0.45)] text-left transition-all duration-100 ease-out ${
                  profileOpen
                    ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 scale-95 -translate-y-1.5 pointer-events-none"
                }`}
              >
                <div className="px-3 py-2 border-b border-black/5 dark:border-white/10 mb-1">
                  <p className="truncate text-[13px] font-semibold text-[#111318] dark:text-[#F2F4F8]">
                    {user.name || "User"}
                  </p>
                  {user.email && (
                    <p className="truncate text-[11.5px] font-normal text-[#646A78] dark:text-[#F2F4F8]/65">
                      {user.email}
                    </p>
                  )}
                </div>
                <Link
                  href="/dashboard"
                  tabIndex={profileOpen ? 0 : -1}
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-[13px] font-medium text-[#111318] dark:text-[#F2F4F8] hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                >
                  <LayoutDashboard size={14} />
                  <span>Dashboard</span>
                </Link>
                <button
                  type="button"
                  tabIndex={profileOpen ? 0 : -1}
                  onClick={() => {
                    setProfileOpen(false);
                    logout();
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-[13px] font-medium text-red-600 dark:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                >
                  <LogOut size={14} />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          ) : !isInitialized ? (
            <span aria-hidden="true" className="inline-block h-8 w-10" />
          ) : (
            <button
              type="button"
              onClick={() => setLoginModalOpen(true)}
              className="inline-flex items-center text-[16px] font-medium leading-[24px] text-[#111318] dark:text-[#F2F4F8] hover:text-[#5848F5] dark:hover:text-[#818CF8] transition-colors cursor-pointer"
            >
              <span>Login</span>
            </button>
          )}

          <span
            aria-hidden="true"
            className="h-4 border-l border-dotted border-[#9CA3AF] dark:border-[#F2F4F8]/40"
          />
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="inline-flex items-center justify-center text-[#111318] dark:text-[#F2F4F8] hover:text-[#5848F5] dark:hover:text-[#818CF8] transition-colors cursor-pointer"
          >
            <Sun size={18} strokeWidth={1.75} className="hidden dark:block" />
            <MoonStar size={18} strokeWidth={1.75} className="block dark:hidden" />
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-[#111318] dark:text-[#F2F4F8] hover:bg-black/5 dark:hover:bg-white/10"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-black/[0.06] dark:border-white/[0.08] bg-[#F4F5F8] dark:bg-[#0A0A0D] px-6 py-4 space-y-3">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-1.5 text-[14px] font-medium text-[#2A2D36] dark:text-[#F2F4F8] hover:text-[#5848F5]"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-black/[0.06] dark:border-white/[0.08]">
            {user ? (
              <div className="flex items-center justify-between">
                <Link
                  href="/components"
                  onClick={() => setMobileOpen(false)}
                  className="text-[14px] font-medium text-[#111318] dark:text-[#F2F4F8]"
                >
                  {user.name || "Account"}
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setMobileOpen(false);
                  }}
                  className="text-[13px] font-medium text-[#646A78] dark:text-[#F2F4F8]/70"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setLoginModalOpen(true);
                  }}
                  className="inline-flex items-center text-[14px] font-medium text-[#111318] dark:text-[#F2F4F8] cursor-pointer"
                >
                  <span>Login</span>
                </button>
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label="Toggle color theme"
                  className="inline-flex items-center justify-center text-[#111318] dark:text-[#F2F4F8] hover:text-[#5848F5]"
                >
                  <Sun size={18} className="hidden dark:block" />
                  <MoonStar size={18} className="block dark:hidden" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
