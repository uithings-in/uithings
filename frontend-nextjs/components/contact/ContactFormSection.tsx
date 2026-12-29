"use client";

import React, { useState, useRef } from "react";
import { FileText, Sparkles, Zap, CheckCircle2 } from "lucide-react";

const STEPS = [
  {
    title: "1. We review your message",
    description:
      "Our team carefully checks your inquiry and assigns it to the right specialist.",
  },
  {
    title: "2. You get a quick reply",
    description: "Expect a response in your inbox within 24 hours.",
  },
  {
    title: "3. We move forward together",
    description:
      "We'll share a clear solution or schedule a quick call to get things started.",
  },
];

export default function ContactFormSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) setFileName(file.name);
  }

  function handleDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) setFileName(file.name);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
    setFileName(null);
  }

  return (
    <section className="relative mx-auto max-w-[1040px] px-6 pt-8 pb-16 sm:pt-10 sm:pb-20">
      {/* Background Line Abstract */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/line-abstract.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -left-10 -top-6 z-0 w-[640px] sm:w-[760px] max-w-none select-none dark:invert dark:opacity-50"
      />

      {/* Top Centered Header */}
      <div className="relative z-10 flex flex-col items-center gap-2 pt-2 pb-10 text-center">
        <div className="inline-flex items-center gap-1.5 font-inter text-[13px] font-medium text-[#121619] dark:text-[#F2F4F8]">
          <Sparkles size={14} className="text-[#6651EA]" />
          <span>Contact Us</span>
        </div>

        <h1
          className="font-inter text-[40px] sm:text-[60px] font-bold leading-[1.15] sm:leading-[74px] tracking-[-0.03em] text-[#0A0A0D] dark:text-[#F2F4F8]"
          style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
        >
          Get in - touch with us
        </h1>

        <p
          className="mx-auto max-w-[600px] font-inter text-[18px] sm:text-[20px] font-normal leading-[30px] text-[#2A2D36] dark:text-[#F2F4F8]"
          style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
        >
          We&rsquo;re here to help with any questions, account support, or
          <br className="hidden sm:inline" /> feedback you may have.
        </p>
      </div>

      {/* 2-Column Content */}
      <div className="relative z-10 mx-auto mt-16 grid max-w-[960px] grid-cols-1 items-start gap-12 lg:grid-cols-12">
        {/* Left: What will be next step? */}
        <div className="lg:col-span-5 lg:pt-16">
          <h2
            className="font-inter text-[30px] sm:text-[34px] font-bold leading-[1.18] tracking-[-0.02em] text-[#121619] dark:text-[#F2F4F8]"
            style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
          >
            What will
            <br />
            be next step?
          </h2>

          <p
            className="mt-3 max-w-[300px] font-inter text-[14px] font-normal leading-[22px] text-[#4B5563] dark:text-[#F2F4F8]/80"
            style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
          >
            You are one step closer to building your perfect product.
          </p>

          <div className="mt-8 space-y-5">
            {STEPS.map((step) => (
              <div key={step.title} className="flex items-stretch gap-3.5">
                {/* Concentric Dot + Vertical Line */}
                <div className="flex flex-col items-center pt-1">
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#1E1B4B] dark:border-[#818CF8]">
                    <span className="h-2 w-2 rounded-full bg-[#3730A3] dark:bg-[#818CF8]" />
                  </span>
                  <span className="mt-1.5 w-[1.5px] flex-1 bg-[#6366F1]/50 min-h-[28px]" />
                </div>

                {/* Step Copy */}
                <div className="pb-1">
                  <h2
                    className="font-inter text-[13.5px] font-bold text-[#121619] dark:text-[#F2F4F8]"
                    style={{
                      fontFamily: "var(--font-inter), 'Inter', sans-serif",
                    }}
                  >
                    {step.title}
                  </h2>
                  <p
                    className="mt-1 max-w-[260px] font-inter text-[12.5px] font-normal leading-[18px] text-[#4B5563] dark:text-[#F2F4F8]/80"
                    style={{
                      fontFamily: "var(--font-inter), 'Inter', sans-serif",
                    }}
                  >
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Contact Form Card */}
        <div className="lg:col-span-7">
          <div className="rounded-xl border border-[#4F46E5]/60 bg-[#F4F5F8] dark:bg-[#14141A] p-6 sm:p-7 shadow-[0_14px_40px_rgba(79,70,229,0.1)]">
            {/* Card Header */}
            <div className="mb-6 flex items-center gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#2563EB] text-white shadow-xs">
                <Zap size={18} fill="currentColor" strokeWidth={1.5} />
              </div>
              <div
                className="font-inter text-[13.5px] font-medium leading-[19px] text-[#121619] dark:text-[#F2F4F8]"
                style={{
                  fontFamily: "var(--font-inter), 'Inter', sans-serif",
                }}
              >
                <p>Looking for a design partner?</p>
                <p>You found us.</p>
              </div>
            </div>

            {submitted ? (
              <div className="rounded-lg border border-[#2563EB]/30 bg-white/70 dark:bg-white/5 p-6 text-center">
                <CheckCircle2
                  size={28}
                  className="mx-auto mb-2 text-[#2563EB]"
                />
                <p className="font-inter text-[15px] font-semibold text-[#121619] dark:text-[#F2F4F8]">
                  Request submitted!
                </p>
                <p className="mt-1 font-inter text-[13px] text-[#4B5563] dark:text-[#F2F4F8]/80">
                  We&rsquo;ll get back to you within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 rounded-md border border-[#3730A3] dark:border-[#818CF8] px-4 py-1.5 text-[12.5px] font-medium text-[#121619] dark:text-[#F2F4F8] hover:bg-[#3730A3] hover:text-white transition-colors cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                {/* Name & Work Email */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-md border border-[#CBD5E1] dark:border-white/20 bg-transparent px-3.5 py-2.5 font-inter text-[13px] text-[#121619] dark:text-[#F2F4F8] placeholder:text-[#9CA3AF] dark:placeholder:text-[#F2F4F8]/50 focus:border-[#4F46E5] focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Work email"
                    className="w-full rounded-md border border-[#CBD5E1] dark:border-white/20 bg-transparent px-3.5 py-2.5 font-inter text-[13px] text-[#121619] dark:text-[#F2F4F8] placeholder:text-[#9CA3AF] dark:placeholder:text-[#F2F4F8]/50 focus:border-[#4F46E5] focus:outline-none"
                  />
                </div>

                {/* Subject */}
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Subject"
                  className="mt-3 w-full rounded-md border border-[#CBD5E1] dark:border-white/20 bg-transparent px-3.5 py-2.5 font-inter text-[13px] text-[#121619] dark:text-[#F2F4F8] placeholder:text-[#9CA3AF] dark:placeholder:text-[#F2F4F8]/50 focus:border-[#4F46E5] focus:outline-none"
                />

                {/* Message */}
                <label
                  htmlFor="contact-message"
                  className="mt-5 mb-2 block font-inter text-[12.5px] font-semibold text-[#121619] dark:text-[#F2F4F8]"
                >
                  How can we help you?
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Enter your message"
                  className="w-full resize-none rounded-md border border-[#CBD5E1] dark:border-white/20 bg-transparent px-3.5 py-2.5 font-inter text-[13px] text-[#121619] dark:text-[#F2F4F8] placeholder:text-[#9CA3AF] dark:placeholder:text-[#F2F4F8]/50 focus:border-[#4F46E5] focus:outline-none"
                />

                {/* Drag & Drop File Attach */}
                <div
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={handleDrop}
                  className="mt-3 flex cursor-pointer items-center justify-center gap-2.5 rounded-md border border-dashed border-[#CBD5E1] dark:border-white/20 px-4 py-4 transition-colors hover:border-[#4F46E5]"
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.zip,.fig"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded bg-[#2563EB] text-white">
                    <FileText size={14} />
                  </span>
                  <span className="font-inter text-[11px] font-medium uppercase tracking-wide text-[#6B7280] dark:text-[#F2F4F8]/70">
                    {fileName
                      ? fileName
                      : "DRAG & DROP FILES OR ATTACH SPECS (PDF, ZIP, FIG)"}
                  </span>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="mt-4 w-full rounded-md border border-[#3730A3] dark:border-[#818CF8] bg-transparent py-2.5 font-inter text-[14px] font-medium text-[#121619] dark:text-[#F2F4F8] transition-colors hover:bg-[#3730A3] hover:text-white dark:hover:bg-[#6651EA] cursor-pointer"
                >
                  Submit Request
                </button>
              </form>
            )}

            {/* Footer Note */}
            <p className="mt-4 text-center font-inter text-[12px] leading-[18px] text-[#2A2D36] dark:text-[#F2F4F8]/80">
              Share your vision for next project with us now. Please contact us
              <br />
              <a
                href="mailto:team.uithings@outlook.com"
                className="hover:text-[#4F46E5] dark:hover:text-[#818CF8] transition-colors"
              >
                team.uithings@outlook.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
