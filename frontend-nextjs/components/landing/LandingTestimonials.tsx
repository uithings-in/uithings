import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Mehwish",
    quote:
      "Compliment interested discretion estimating on stimulated apartments oh.",
    featured: false,
    offsetClass: "lg:ml-14",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    name: "Elizabeth Jeff",
    quote:
      "Dear so sing when in find read of call. As distrusts behaviour abilities defective is.",
    featured: true,
    offsetClass: "lg:mr-14",
    avatar:
      "https://images.unsplash.com/photo-1620770175211-08191dfcf05b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    name: "Emily Thomas",
    quote:
      "Never at water me might. On formed merits hunted unable merely by....",
    featured: false,
    offsetClass: "lg:ml-14",
    avatar:
      "https://images.unsplash.com/photo-1453396450673-3fe83d2db2c4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
];

export default function LandingTestimonials() {
  return (
    <section className="mx-auto max-w-[1040px] px-6 pt-10 pb-16 sm:pt-12 sm:pb-20">
      {/* Centered Header */}
      <div className="flex flex-col items-center gap-[18px] text-center">
        <span
          className="inline-flex min-h-[33px] items-center justify-center rounded-full border border-[#2E3C56] dark:border-[#F2F4F8]/35 bg-transparent px-5 py-[5px] font-inter text-[14px] font-normal leading-[21px] text-[#121619] dark:text-[#F2F4F8]"
          style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
        >
          Review
        </span>

        <h2
          className="font-inter text-[32px] sm:text-[48px] font-bold leading-[1.15] sm:leading-[60px] tracking-[-0.03em] text-[#121619] dark:text-[#F2F4F8]"
          style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
        >
          Trusted by teams who
          <br />
          move fast
        </h2>

        <p
          className="mx-auto max-w-[600px] font-inter text-[16px] sm:text-[20px] font-normal leading-[1.5] sm:leading-[30px] text-[#121619] dark:text-[#F2F4F8]"
          style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
        >
          From solo designers to growing product teams people
          <br className="hidden sm:inline" /> use to stay clear, focused, and
          in sync.
        </p>
      </div>

      {/* 2-Column Reviews Grid */}
      <div className="mx-auto mt-16 grid max-w-[980px] grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Left Copy */}
        <div className="lg:col-span-5">
          <h3
            className="font-inter text-[24px] font-semibold leading-[36px] tracking-[-0.02em] text-[#121619] dark:text-[#F2F4F8]"
            style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
          >
            What Our
            <br />
            Customers Says
          </h3>

          <p
            className="mt-4 font-inter text-[14px] font-normal leading-[21px] text-[#121619] dark:text-[#F2F4F8]/80 max-w-[340px]"
            style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
          >
            Relation so in confined smallest children unpacked delicate. Why sir
            end believe uncivil respect. Always get adieus nature day course for
            common.
          </p>

          <div className="mt-6">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-[#6651EA]/60 px-10 py-2.5 font-inter text-[14px] font-normal leading-[21px] text-[#121619] dark:text-[#F2F4F8] transition-colors hover:bg-[#6651EA] hover:text-white"
              style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
            >
              Know more...
            </Link>
          </div>
        </div>

        {/* Right Stacked Cards */}
        <div className="lg:col-span-7 space-y-5">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.name}
              className={`relative flex items-center gap-4 rounded-xl bg-white dark:bg-[#14141A] p-5 border transition-shadow ${
                item.offsetClass
              } ${
                item.featured
                  ? "border-[#ECEEF4] dark:border-white/10 border-l-[5px] border-l-[#4F46E5] dark:border-l-[#6651EA] shadow-[0_12px_32px_rgba(79,70,229,0.08)]"
                  : "border-[#ECEEF4] dark:border-white/10 shadow-[0_4px_20px_rgba(15,17,21,0.03)]"
              }`}
            >
              {/* Avatar */}
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-[#E5E7EB] dark:bg-white/10">
                <Image
                  src={item.avatar}
                  alt={item.name}
                  width={48}
                  height={48}
                  sizes="48px"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="min-w-0 flex-1 pr-6">
                <h4
                  className="font-inter text-[15px] font-semibold text-[#121619] dark:text-[#F2F4F8]"
                  style={{
                    fontFamily: "var(--font-inter), 'Inter', sans-serif",
                  }}
                >
                  {item.name}
                </h4>
                <p
                  className="mt-1 font-inter text-[13px] font-normal leading-[19px] text-[#121619]/80 dark:text-[#F2F4F8]/80"
                  style={{
                    fontFamily: "var(--font-inter), 'Inter', sans-serif",
                  }}
                >
                  {item.quote}
                </p>
              </div>

              {/* Quote Icon */}
              <Quote
                size={16}
                className={`absolute right-4 top-4 ${
                  item.featured
                    ? "text-[#2563EB] fill-[#2563EB]"
                    : "text-[#D1D5E0] fill-[#D1D5E0]"
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
