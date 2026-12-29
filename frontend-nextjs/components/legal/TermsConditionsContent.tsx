"use client";

import React, { useState, useEffect } from "react";
import {
  Sparkles,
  Globe,
  FileText,
  User,
  RefreshCw,
  Shield,
  ShieldAlert,
  Link2,
  Scale,
  Mail,
} from "lucide-react";

const TOC_ITEMS = [
  { id: "introduction", label: "Introduction", Icon: Globe },
  { id: "use-of-services", label: "Use of Services", Icon: FileText },
  { id: "user-accounts", label: "User Accounts", Icon: User },
  {
    id: "user-generated-content",
    label: "User-Generated Content",
    Icon: RefreshCw,
  },
  { id: "intellectual-property", label: "Intellectual Property", Icon: Shield },
  {
    id: "disclaimers-liability",
    label: "Disclaimers & Limitation of Liability",
    Icon: ShieldAlert,
  },
  { id: "changes-to-terms", label: "Changes to These Terms", Icon: Link2 },
  { id: "governing-law", label: "Governing Law", Icon: Scale },
  { id: "contact-us", label: "Contact Us", Icon: Mail },
];

export default function TermsConditionsContent() {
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
          <span>Condition</span>
        </div>

        <h1
          className="font-inter text-[40px] sm:text-[60px] font-bold leading-[1.15] sm:leading-[75px] tracking-[-0.03em] text-[#0A0A0D] dark:text-[#F2F4F8]"
          style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
        >
          Terms &amp; Condition
        </h1>

        <p
          className="font-inter text-[18px] sm:text-[24px] font-normal leading-[1.4] sm:leading-[36px] text-[#2E3C56] dark:text-[#F2F4F8]/80"
          style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
        >
          Last Update: September 6, 2026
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
            Table contents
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

        {/* Right Terms Content */}
        <div
          className="lg:col-span-8 space-y-8 font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85"
          style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
        >
          {/* Introduction */}
          <div id="introduction" className="scroll-mt-[90px] space-y-3">
            <h2 className="font-inter text-[24px] font-bold leading-[36px] text-[#121619] dark:text-[#F2F4F8]">
              Welcome to UIThins!
            </h2>
            <p className="font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
              These Terms and Conditions (&ldquo;Terms&rdquo;) govern your
              access to and use of our website at https://uithins.site and all
              related tools, components, and services (&ldquo;Services&rdquo;).
              By visiting or using our website, you agree to comply with and be
              bound by these Terms. If you disagree with any part of these Terms,
              please do not use our Services.
            </p>
          </div>

          {/* 1. Use of Services */}
          <div id="use-of-services" className="scroll-mt-[90px] space-y-4">
            <h2 className="font-inter text-[20px] font-bold leading-[30px] text-[#0A0A0D] dark:text-[#F2F4F8]">
              1. Use of Services
            </h2>

            <div>
              <h3 className="font-inter text-[16px] font-bold leading-[24px] text-[#0A0A0D] dark:text-[#F2F4F8]">
                a. License to Use Resources and Tools
              </h3>
              <p className="mt-1 font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
                UIThins grants you a limited, non-exclusive, non-transferable,
                and revocable license to access and use the UI components,
                templates, tools, and resources available on our website for
                both personal and commercial projects. You are permitted to
                customize and integrate our resources into your own or client
                projects. However, you may not redistribute, resell, sublicense,
                or offer our resources as standalone products, templates, or
                competing UI kits.
              </p>
            </div>

            <div className="space-y-2.5">
              <h3 className="font-inter text-[16px] font-bold leading-[24px] text-[#0A0A0D] dark:text-[#F2F4F8]">
                b. Paid Plans &amp; Subscriptions
              </h3>
              <p className="font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
                If you purchase a paid plan or subscription on uithins.site, the
                following conditions apply:
              </p>
              <ul className="list-disc pl-5 space-y-2.5 font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
                <li>
                  Automatic Renewal: Recurring subscriptions (e.g., Monthly,
                  Quarterly, or Yearly) renew automatically on the anniversary of
                  your initial billing date unless canceled beforehand.
                </li>
                <li>
                  Cancellations: You may cancel your subscription at any time
                  prior to the next billing cycle. Your cancellation will take
                  effect at the end of the current paid period, and you will
                  retain access to paid features until that date.
                </li>
                <li>
                  Failed Payments: If a renewal payment fails due to expired
                  card details or insufficient funds, access to paid features
                  may be temporarily paused until your payment information is
                  updated.
                </li>
                <li>
                  Lifetime Access: Where a &ldquo;Lifetime Access&rdquo; plan is
                  offered, it grants ongoing access to the eligible features of
                  that plan for the operational lifespan of the product. For
                  clarity, &ldquo;lifetime&rdquo; does not guarantee indefinite
                  or perpetual operation, and UIThins guarantees access for a
                  minimum period of five (5) years from the date of activation.
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-inter text-[16px] font-bold leading-[24px] text-[#0A0A0D] dark:text-[#F2F4F8]">
                c. Legal Compliance
              </h3>
              <p className="mt-1 font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
                You agree to use our Services in accordance with all applicable
                local, national, and international laws, regulations, and
                third-party agreements.
              </p>
            </div>
          </div>

          {/* 2. User Accounts */}
          <div id="user-accounts" className="scroll-mt-[90px] space-y-4">
            <h2 className="font-inter text-[20px] font-bold leading-[30px] text-[#0A0A0D] dark:text-[#F2F4F8]">
              2. User Accounts
            </h2>

            <div>
              <h3 className="font-inter text-[16px] font-bold leading-[24px] text-[#0A0A0D] dark:text-[#F2F4F8]">
                a. Account Registration &amp; Security
              </h3>
              <p className="mt-1 font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
                Certain features of uithins.site may require you to register an
                account. You are solely responsible for safeguarding your login
                credentials and for all activity conducted under your account.
                Please notify us immediately if you suspect unauthorized access.
              </p>
            </div>

            <div>
              <h3 className="font-inter text-[16px] font-bold leading-[24px] text-[#0A0A0D] dark:text-[#F2F4F8]">
                b. Suspension &amp; Termination
              </h3>
              <p className="mt-1 font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
                UIThins reserves the right to suspend or permanently terminate
                your account at our discretion, with or without prior notice, if
                we believe you have breached these Terms or engaged in conduct
                that harms our platform, infrastructure, or other users.
              </p>
            </div>
          </div>

          {/* 3. User-Generated Content */}
          <div id="user-generated-content" className="scroll-mt-[90px] space-y-4">
            <h2 className="font-inter text-[20px] font-bold leading-[30px] text-[#0A0A0D] dark:text-[#F2F4F8]">
              3. User-Generated Content
            </h2>

            <div>
              <h3 className="font-inter text-[16px] font-bold leading-[24px] text-[#0A0A0D] dark:text-[#F2F4F8]">
                a. License Grant
              </h3>
              <p className="mt-1 font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
                When you submit content to uithins.site&mdash;such as reviews,
                comments, showcase projects, or community posts&mdash;you grant
                UIThins a worldwide, royalty-free, non-exclusive license to use,
                display, reproduce, adapt, and distribute that content in
                connection with operating and promoting our Services.
              </p>
            </div>

            <div>
              <h3 className="font-inter text-[16px] font-bold leading-[24px] text-[#0A0A0D] dark:text-[#F2F4F8]">
                b. Your Responsibilities
              </h3>
              <p className="mt-1 font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
                You are solely responsible for the accuracy, legality, and
                appropriateness of any content you submit. You confirm that you
                own or have the necessary permissions to share anything you
                post.
              </p>
            </div>

            <div>
              <h3 className="font-inter text-[16px] font-bold leading-[24px] text-[#0A0A0D] dark:text-[#F2F4F8]">
                c. Permitted Uses
              </h3>
              <p className="mt-1 font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
                You are encouraged to showcase projects built with UIThins
                components in your portfolio, client work, or social media.
                Attribution to uithins.site is appreciated when sharing
                publicly, though not strictly required unless specified for a
                particular free resource. Honest reviews and constructive
                feedback are always welcome.
              </p>
            </div>

            <div>
              <h3 className="font-inter text-[16px] font-bold leading-[24px] text-[#0A0A0D] dark:text-[#F2F4F8]">
                d. Prohibited Conduct
              </h3>
              <p className="mt-1 font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
                You may not upload, post, or transmit content that is illegal,
                abusive, defamatory, fraudulent, or infringing on the
                intellectual property rights of others. Spam, malware, hate
                speech, and impersonating UIThins or falsely claiming an
                official affiliation are strictly prohibited. We reserve the
                right to remove any violating content without notice.
              </p>
            </div>
          </div>

          {/* 4. Intellectual Property */}
          <div id="intellectual-property" className="scroll-mt-[90px] space-y-4">
            <h2 className="font-inter text-[20px] font-bold leading-[30px] text-[#0A0A0D] dark:text-[#F2F4F8]">
              4. Intellectual Property
            </h2>

            <div>
              <h3 className="font-inter text-[16px] font-bold leading-[24px] text-[#0A0A0D] dark:text-[#F2F4F8]">
                a. Ownership
              </h3>
              <p className="mt-1 font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
                All content, code, designs, branding, trademarks, logos, and
                proprietary materials on uithins.site remain the exclusive
                property of UIThins. You may not use our brand assets or
                trademarks without prior written permission.
              </p>
            </div>

            <div>
              <h3 className="font-inter text-[16px] font-bold leading-[24px] text-[#0A0A0D] dark:text-[#F2F4F8]">
                b. Feedback &amp; Suggestions
              </h3>
              <p className="mt-1 font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
                Any ideas, feature requests, or feedback you share with UIThins
                may be used by us freely to improve our Services, without any
                obligation to compensate you or keep the submission
                confidential.
              </p>
            </div>
          </div>

          {/* 5. Disclaimers & Limitation of Liability */}
          <div id="disclaimers-liability" className="scroll-mt-[90px] space-y-4">
            <h2 className="font-inter text-[20px] font-bold leading-[30px] text-[#0A0A0D] dark:text-[#F2F4F8]">
              5. Disclaimers &amp; Limitation of Liability
            </h2>

            <div>
              <h3 className="font-inter text-[16px] font-bold leading-[24px] text-[#0A0A0D] dark:text-[#F2F4F8]">
                a. &ldquo;As Is&rdquo; Basis
              </h3>
              <p className="mt-1 font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
                Our website and Services are provided on an &ldquo;as is&rdquo;
                and &ldquo;as available&rdquo; basis without warranties of any
                kind, whether express or implied. UIThins does not guarantee
                that the platform will be uninterrupted, error-free, or
                completely secure at all times.
              </p>
            </div>

            <div>
              <h3 className="font-inter text-[16px] font-bold leading-[24px] text-[#0A0A0D] dark:text-[#F2F4F8]">
                b. Indemnification
              </h3>
              <p className="mt-1 font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
                You agree to defend, indemnify, and hold harmless UIThins, its
                founders, affiliates, and team members from any claims, damages,
                losses, or legal expenses arising out of your use of the Services
                or your breach of these Terms.
              </p>
            </div>

            <div>
              <h3 className="font-inter text-[16px] font-bold leading-[24px] text-[#0A0A0D] dark:text-[#F2F4F8]">
                c. Limitation of Liability
              </h3>
              <p className="mt-1 font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
                To the fullest extent permitted by law, UIThins shall not be
                liable for any direct, indirect, incidental, special, or
                consequential damages resulting from your use of, or inability
                to use, our website or Services.
              </p>
            </div>
          </div>

          {/* 6. Changes to These Terms */}
          <div id="changes-to-terms" className="scroll-mt-[90px] space-y-2">
            <h2 className="font-inter text-[20px] font-bold leading-[30px] text-[#0A0A0D] dark:text-[#F2F4F8]">
              6. Changes to These Terms
            </h2>
            <p className="font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
              UIThins reserves the right to update or revise these Terms at any
              time. Updated Terms will take effect immediately upon being posted
              on uithins.site. Your continued use of the website after any
              changes are published constitutes your acceptance of the revised
              Terms.
            </p>
          </div>

          {/* 7. Governing Law */}
          <div id="governing-law" className="scroll-mt-[90px] space-y-2">
            <h2 className="font-inter text-[20px] font-bold leading-[30px] text-[#0A0A0D] dark:text-[#F2F4F8]">
              7. Governing Law
            </h2>
            <p className="font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
              These Terms and any disputes arising from your use of uithins.site
              shall be governed by and construed in accordance with the laws of
              [Your Country/State], without regard to its conflict of law
              provisions.
            </p>
          </div>

          {/* 8. Contact Us */}
          <div id="contact-us" className="scroll-mt-[90px] space-y-2">
            <h2 className="font-inter text-[20px] font-bold leading-[30px] text-[#0A0A0D] dark:text-[#F2F4F8]">
              8. Contact Us
            </h2>
            <p className="font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
              If you have any questions or concerns regarding these Terms and
              Conditions, please reach out to us:
            </p>
            <ul className="list-disc pl-5 font-inter text-[16px] font-normal leading-[24px] text-[#2E3C56] dark:text-[#F2F4F8]/85">
              <li>
                Email:{" "}
                <a
                  href="mailto:team.uithings@outlook.com"
                  className="hover:text-[#6651EA] transition-colors"
                >
                  team.uithings@outlook.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
