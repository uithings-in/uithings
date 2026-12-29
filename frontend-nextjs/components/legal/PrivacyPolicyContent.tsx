"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Sparkles,
  Globe,
  FileText,
  FileCheck,
  Share2,
  Database,
  SlidersHorizontal,
  Shield,
  UserCheck,
  Link2,
  Lock,
  RefreshCw,
  Mail,
} from "lucide-react";

const TOC_ITEMS = [
  { id: "introduction", label: "Introduction", Icon: Globe },
  { id: "information-collect", label: "Information We Collect", Icon: FileText },
  { id: "how-we-use", label: "How We Use Your Information", Icon: FileCheck },
  { id: "sharing-info", label: "Sharing Your Information", Icon: Share2 },
  { id: "data-retention", label: "Data Retention", Icon: Database },
  { id: "your-choices", label: "Your Choices", Icon: SlidersHorizontal },
  { id: "security", label: "Security", Icon: Shield },
  { id: "your-rights", label: "Your Rights", Icon: UserCheck },
  { id: "third-party-links", label: "Third-Party Links", Icon: Link2 },
  { id: "childrens-privacy", label: "Children's Privacy", Icon: Lock },
  { id: "updates-policy", label: "Updates to This Policy", Icon: RefreshCw },
  { id: "contact-us", label: "Contact Us", Icon: Mail },
];

export default function PrivacyPolicyContent() {
  const [activeId, setActiveId] = useState("introduction");

  useEffect(() => {
    const handleScroll = () => {
      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 40;
      if (atBottom) {
        setActiveId(TOC_ITEMS[TOC_ITEMS.length - 1].id);
        return;
      }

      let current = TOC_ITEMS[0].id;
      for (const { id } of TOC_ITEMS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) {
          current = id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function scrollToSection(id: string) {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top, behavior: "smooth" });
    }
  }

  return (
    <section className="relative mx-auto max-w-[1040px] px-6 pt-8 pb-20 sm:pt-10 sm:pb-24">
      {/* Background Small Line Abstract */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/small-line-abstract.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -top-6 -translate-x-[72%] z-0 w-[520px] max-w-none select-none dark:invert dark:opacity-50"
      />

      {/* Centered Header */}
      <div className="relative z-10 flex flex-col items-center gap-2 pt-2 pb-10 text-center">
        <div className="inline-flex items-center gap-1.5 font-inter text-[13px] font-medium text-[#121619] dark:text-[#F2F4F8]">
          <Sparkles size={14} className="text-[#6651EA]" />
          <span>Privacy</span>
        </div>

        <h1
          className="font-inter text-[40px] sm:text-[60px] font-bold leading-[1.15] sm:leading-[75px] tracking-[-0.03em] text-[#0A0A0D] dark:text-[#F2F4F8]"
          style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
        >
          Privacy Policy
        </h1>

        <p
          className="font-inter text-[18px] sm:text-[24px] font-normal leading-[1.4] sm:leading-[36px] text-[#2E3C56] dark:text-[#F2F4F8]/80"
          style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
        >
          Last Revised: September 6, 2026
        </p>
      </div>

      {/* 2-Column Layout */}
      <div className="relative z-10 mx-auto mt-6 grid max-w-[1000px] grid-cols-1 items-start gap-12 lg:grid-cols-12">
        {/* Left Sticky Table of Contents */}
        <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-[90px]">
          <h2
            className="mb-3 px-[14px] font-inter text-[16px] font-bold leading-[24px] text-[#0A0A0D] dark:text-[#F2F4F8]"
            style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
          >
            Table of contents
          </h2>
          <nav className="space-y-0.5">
            {TOC_ITEMS.map(({ id, label, Icon }) => {
              const isActive = activeId === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => scrollToSection(id)}
                  className={`flex min-h-[37px] w-[288px] max-w-full items-center gap-2.5 rounded-md px-[14px] py-[8px] text-left font-inter text-[14px] font-normal leading-[21px] text-[#0A0A0D] dark:text-[#F2F4F8] transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#EBE8FC] dark:bg-[#6651EA]/25"
                      : "hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
                  }`}
                  style={{
                    fontFamily: "var(--font-inter), 'Inter', sans-serif",
                  }}
                >
                  <Icon
                    size={15}
                    strokeWidth={1.75}
                    className="text-[#0A0A0D] dark:text-[#F2F4F8] shrink-0"
                  />
                  <span>{label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Right Policy Content */}
        <div
          className="lg:col-span-8 space-y-8 font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85"
          style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
        >
          {/* Introduction */}
          <div id="introduction" className="scroll-mt-[90px] space-y-3">
            <h2 className="font-inter text-[24px] font-bold leading-[36px] text-[#121619] dark:text-[#F2F4F8]">
              Welcome to our Privacy Policy!
            </h2>
            <h3 className="font-inter text-[20px] font-bold leading-[30px] text-[#0A0A0D] dark:text-[#F2F4F8]">
              Welcome to uiThings.
            </h3>
            <p className="font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
              We value your privacy and are committed to protecting your personal
              data. This privacy policy will inform you about how we look after
              your personal data when you visit our website and tell you about
              your privacy rights and how the law protects you.
            </p>
            <p className="font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
              By accessing our website or using our services, you agree to the
              terms of this privacy policy.
            </p>
          </div>

          {/* 1. Information We Collect */}
          <div id="information-collect" className="scroll-mt-[90px] space-y-4">
            <div>
              <h2 className="font-inter text-[20px] font-bold leading-[30px] text-[#0A0A0D] dark:text-[#F2F4F8]">
                1. Information We Collect
              </h2>
              <p className="mt-1 font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
                We collect information that you directly provide to us when
                using our services.
              </p>
            </div>

            <div>
              <p className="font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
                Information You Provide to Us
              </p>
              <p className="mt-1 font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
                We may collect personal information that you provide when you
                create an account, purchase a subscription, sign up for our
                newsletter, or contact customer support.
              </p>
            </div>

            <div>
              <h3 className="font-inter text-[20px] font-bold leading-[30px] text-[#0A0A0D] dark:text-[#F2F4F8] mb-1.5">
                This includes:
              </h3>
              <ul className="list-disc pl-5 space-y-1 font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
                <li>Personal Details: First name, last name, username.</li>
                <li>Contact Details: Email address, phone number.</li>
                <li>Billing Details: Billing address.</li>
                <li>
                  Transaction Details: History of purchases and downloads.
                </li>
                <li>Marketing Preferences: Communication preferences.</li>
              </ul>
            </div>

            <div>
              <h3 className="font-inter text-[20px] font-bold leading-[30px] text-[#0A0A0D] dark:text-[#F2F4F8] mb-1">
                Payment Information Note
              </h3>
              <p className="font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
                We use trusted third-party processors to handle all payment
                details (such as your credit card information). We do not store
                or process your credit card numbers directly on our servers.
              </p>
            </div>

            <div>
              <h3 className="font-inter text-[20px] font-bold leading-[30px] text-[#0A0A0D] dark:text-[#F2F4F8] mb-1">
                Information We Collect Automatically
              </h3>
              <p className="font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
                When you interact with our website, we may automatically collect
                usage and device data including your IP address, browser type,
                operating system, device details, page interaction data, and
                referrer URLs.
              </p>
            </div>

            <div>
              <h3 className="font-inter text-[20px] font-bold leading-[30px] text-[#0A0A0D] dark:text-[#F2F4F8] mb-1">
                Cookies and Tracking Technologies
              </h3>
              <p className="font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
                We use cookies and similar tracking technologies to track
                activity on our service and hold certain information. You can
                instruct your browser to refuse all cookies. However, if you do
                not accept cookies, some features of our service may not
                function correctly.
              </p>
            </div>
          </div>

          {/* 2. How We Use Your Information */}
          <div id="how-we-use" className="scroll-mt-[90px] space-y-2">
            <h2 className="font-inter text-[20px] font-bold leading-[30px] text-[#0A0A0D] dark:text-[#F2F4F8]">
              2. How We Use Your Information
            </h2>
            <p className="font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
              We use your personal data to provide, maintain, optimize and
              improve our services. Specifically, we use it for:
            </p>
            <ul className="list-disc pl-5 space-y-1 font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
              <li>Providing and managing your account.</li>
              <li>Processing transactions and secure payments.</li>
              <li>Personalizing your design experience on our website.</li>
              <li>Contacting you regarding updates or support requests.</li>
              <li>Sending weekly newsletters and promotional materials.</li>
              <li>Monitoring and analyzing usage trends and security.</li>
              <li>Complying with statutory and legal obligations.</li>
            </ul>
          </div>

          {/* 3. Sharing Your Information */}
          <div id="sharing-info" className="scroll-mt-[90px] space-y-3">
            <h2 className="font-inter text-[20px] font-bold leading-[30px] text-[#0A0A0D] dark:text-[#F2F4F8]">
              3. Sharing Your Information
            </h2>
            <p className="font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
              We do not sell, trade, or otherwise transfer your personal
              information to outside third parties. We only share details in
              specific circumstances:
            </p>
            <ul className="space-y-2.5">
              <li>
                <p className="font-inter text-[16px] font-bold leading-[24px] text-[#0A0A0D] dark:text-[#F2F4F8]">
                  &bull; Service Providers
                </p>
                <p className="font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
                  We share data with trusted service providers who help us run
                  our platform, process transactions, host servers, and offer
                  customer support.
                </p>
              </li>
              <li>
                <p className="font-inter text-[16px] font-bold leading-[24px] text-[#0A0A0D] dark:text-[#F2F4F8]">
                  &bull; Legal Requirements
                </p>
                <p className="font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
                  We may disclose your information if required to do so by law or
                  in response to valid requests by public authorities (such as a
                  court order or government agency).
                </p>
              </li>
              <li>
                <p className="font-inter text-[16px] font-bold leading-[24px] text-[#0A0A0D] dark:text-[#F2F4F8]">
                  &bull; Business Transfers
                </p>
                <p className="font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
                  In the event of a merger, acquisition, or asset sale, your
                  personal data may be transferred, subject to maintaining the
                  same levels of privacy protection.
                </p>
              </li>
            </ul>
          </div>

          {/* 4. Data Retention */}
          <div id="data-retention" className="scroll-mt-[90px] space-y-2">
            <h2 className="font-inter text-[20px] font-bold leading-[30px] text-[#0A0A0D] dark:text-[#F2F4F8]">
              4. Data Retention
            </h2>
            <p className="font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
              We will retain your personal information only for as long as is
              necessary to fulfill the purposes outlined in this policy,
              including:
            </p>
            <ul className="list-disc pl-5 space-y-1 pt-1 font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
              <li>Personal details and contact information.</li>
              <li>Transactional logs and billing documentation.</li>
              <li>Marketing preferences and communication logs.</li>
              <li>System security and integrity records.</li>
            </ul>
          </div>

          {/* 5. Your Choices */}
          <div id="your-choices" className="scroll-mt-[90px] space-y-3">
            <h2 className="font-inter text-[20px] font-bold leading-[30px] text-[#0A0A0D] dark:text-[#F2F4F8]">
              5. Your Choices
            </h2>
            <p className="font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
              You have complete control over your personal information:
            </p>
            <ul className="space-y-2">
              <li>
                <p className="font-inter text-[16px] font-bold leading-[24px] text-[#0A0A0D] dark:text-[#F2F4F8]">
                  &bull; Account Info
                </p>
                <p className="pl-3 font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
                  Update, correct, or request deletion of your account
                  credentials at any time.
                </p>
              </li>
              <li>
                <p className="font-inter text-[16px] font-bold leading-[24px] text-[#0A0A0D] dark:text-[#F2F4F8]">
                  &bull; Email Opt-Out
                </p>
                <p className="pl-3 font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
                  Opt out of newsletters or marketing updates by clicking the
                  unsubscribe link.
                </p>
              </li>
              <li>
                <p className="font-inter text-[16px] font-bold leading-[24px] text-[#0A0A0D] dark:text-[#F2F4F8]">
                  &bull; Manage Cookies
                </p>
                <p className="pl-3 font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
                  Adjust your local browser settings to disable, reject, or
                  delete cookies.
                </p>
              </li>
            </ul>
          </div>

          {/* 6. Security */}
          <div id="security" className="scroll-mt-[90px] space-y-2">
            <h2 className="font-inter text-[20px] font-bold leading-[30px] text-[#0A0A0D] dark:text-[#F2F4F8]">
              6. Security
            </h2>
            <p className="font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
              The security of your personal data is our top priority. We employ
              industry-standard organizational and technical security measures
              (including secure HTTPS encryption, access keys, and secure server
              environments) to safeguard your information against unauthorized
              access, theft, or modifications.
            </p>
          </div>

          {/* 7. Your Rights */}
          <div id="your-rights" className="scroll-mt-[90px] space-y-2">
            <h2 className="font-inter text-[20px] font-bold leading-[30px] text-[#0A0A0D] dark:text-[#F2F4F8]">
              7. Your Rights
            </h2>
            <p className="font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
              Depending on your jurisdiction, you may have specific data rights,
              including:
            </p>
            <ul className="list-disc pl-5 space-y-1 font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
              <li>
                The right to request access to and receive copies of your
                personal data.
              </li>
              <li>
                The right to request corrections or updates to inaccurate
                information.
              </li>
              <li>
                The right to request complete deletion of your data (subject to
                compliance exceptions).
              </li>
              <li>
                The right to object to or restrict processing of your
                information.
              </li>
              <li>
                The right to data portability (transferring your data to another
                service).
              </li>
            </ul>
          </div>

          {/* 8. Third-Party Links */}
          <div id="third-party-links" className="scroll-mt-[90px] space-y-2">
            <h2 className="font-inter text-[20px] font-bold leading-[30px] text-[#0A0A0D] dark:text-[#F2F4F8]">
              8. Third-Party Links
            </h2>
            <p className="font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
              Our website may contain links to outside websites or services. We
              are not responsible for the privacy practices, tracking methods,
              cookies, or content of those third-party websites. We suggest you
              review their privacy policies carefully when visiting them.
            </p>
          </div>

          {/* 9. Children's Privacy */}
          <div id="childrens-privacy" className="scroll-mt-[90px] space-y-2">
            <h2 className="font-inter text-[20px] font-bold leading-[30px] text-[#0A0A0D] dark:text-[#F2F4F8]">
              9. Children&apos;s Privacy
            </h2>
            <p className="font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
              Our services are not intended for or directed to children under
              the age of 13. We do not knowingly collect, store, or process
              personal information from children under 13. If we discover a
              child under 13 has provided us with personal information, we will
              delete it immediately.
            </p>
          </div>

          {/* 10. Updates to This Policy */}
          <div id="updates-policy" className="scroll-mt-[90px] space-y-2">
            <h2 className="font-inter text-[20px] font-bold leading-[30px] text-[#0A0A0D] dark:text-[#F2F4F8]">
              10. Updates to This Policy
            </h2>
            <p className="font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
              We may update our privacy policy from time to time. If we make any
              revisions, we will update the &ldquo;Last Revised&rdquo; date at
              the top of this page. We encourage you to review this policy
              periodically to stay informed about how we protect your
              information.
            </p>
          </div>

          {/* 11. Contact Us */}
          <div id="contact-us" className="scroll-mt-[90px] space-y-1.5">
            <h2 className="font-inter text-[20px] font-bold leading-[30px] text-[#0A0A0D] dark:text-[#F2F4F8]">
              11. Contact Us
            </h2>
            <p className="font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
              If you have any questions, comments, or concerns regarding this
              Privacy Policy or our practices, please get in touch with us:
            </p>
            <p className="font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
              Email Support:{" "}
              <a
                href="mailto:support@uithings.site"
                className="font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85 hover:text-[#6651EA] transition-colors"
              >
                support@uithings.site
              </a>
            </p>
            <p className="font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
              Contact Page:{" "}
              <Link
                href="/contact"
                className="font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85 hover:text-[#6651EA] transition-colors"
              >
                Contact Us
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
