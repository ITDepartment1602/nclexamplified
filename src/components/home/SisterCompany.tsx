import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, BadgeCheck, Handshake, MessageCircle, Star } from "lucide-react";

/*
 * A short ad for our sister company, Our Pathway Processing Center, which
 * handles the NCLEX / international licensure applications our students need.
 * Wording, numbers and links come from their own site (ourpathwayprocessing.com);
 * update them here if theirs change. Their brand green is kept for their
 * name and buttons, so it reads as a partner and not as one of our programs.
 */
const SITE = "https://www.ourpathwayprocessing.com/";
const MESSENGER = "https://m.me/OurPathwayOfficial";

const SERVICES = [
  "NCLEX USA · all 50 states",
  "NCLEX Canada",
  "NCLEX Australia",
  "Middle East exams",
  "Credential evaluation",
  "ATT & exam booking",
];

const STATS = [
  { value: "98%", label: "Approval rate" },
  { value: "5,000+", label: "Successful clients" },
  { value: "4.9", label: "Client rating", star: true },
];

const SisterCompany: React.FC = () => (
  <section id="our-pathway" aria-labelledby="sister-company-title" className="bg-white py-14 font-sans lg:py-20">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative mx-auto grid max-w-6xl overflow-hidden rounded-[28px] border border-[#058538]/15 bg-gradient-to-br from-[#f1f9f4] via-white to-[#f4f8f6] shadow-[0_1px_2px_rgba(15,23,42,0.04),0_40px_80px_-48px_rgba(5,133,56,0.45)] lg:grid-cols-[1.12fr_0.88fr]"
      >
        {/* ── copy ── */}
        <div className="relative order-2 p-6 sm:p-10 lg:order-1 lg:p-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#058538]/20 bg-white px-3.5 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-[#058538] shadow-sm">
            <Handshake className="h-3.5 w-3.5" strokeWidth={2.2} />
            Our sister company
          </span>

          <div className="mt-6 flex items-center gap-3.5">
            <img
              src="/images/ourpathway/logo.webp"
              alt="Our Pathway Processing Center logo"
              width={56}
              height={56}
              loading="lazy"
              decoding="async"
              className="h-14 w-14 shrink-0 rounded-full shadow-[0_6px_16px_-6px_rgba(5,133,56,0.6)]"
            />
            <div className="min-w-0">
              <p className="text-base font-bold leading-tight text-slate-900 sm:text-lg">Our Pathway Processing Center</p>
              <p className="text-xs text-slate-500 sm:text-sm">NCLEX &amp; Licensure Exam Processing</p>
            </div>
          </div>

          <h2
            id="sister-company-title"
            className="mt-6 text-2xl font-bold leading-[1.2] tracking-tight text-slate-900 sm:text-[2rem]"
          >
            You review with us. Let them handle your{" "}
            <span className="text-[#058538]">NCLEX application.</span>
          </h2>
          <p className="mt-4 max-w-xl text-[0.95rem] leading-7 text-slate-600">
            Our Pathway takes care of the paperwork behind your NCLEX and international nursing license — from
            credential evaluation and PRC documents to ATT and exam booking — with a dedicated 1-on-1 case officer,
            so you can focus on passing.
          </p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {SERVICES.map((s) => (
              <li
                key={s}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700"
              >
                <BadgeCheck className="h-3.5 w-3.5 text-[#058538]" strokeWidth={2.2} />
                {s}
              </li>
            ))}
          </ul>

          <dl className="mt-7 grid max-w-md grid-cols-3 divide-x divide-slate-200">
            {STATS.map((s) => (
              <div key={s.label} className="px-3 first:pl-0">
                <dt className="sr-only">{s.label}</dt>
                <dd className="flex items-center gap-1 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                  {s.value}
                  {s.star && <Star className="h-4 w-4 fill-amber-400 text-amber-400" />}
                </dd>
                <dd className="mt-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-[#058538]">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={MESSENGER}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#058538] px-6 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(5,133,56,0.7)] transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[#046d2e] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#058538]/30"
            >
              <MessageCircle className="h-4 w-4" />
              Get a free assessment
            </a>
            <a
              href={SITE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 text-sm font-semibold text-slate-800 transition-colors duration-300 hover:border-[#058538]/40 hover:text-[#058538] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#058538]/20"
            >
              Visit Our Pathway
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* ── photo ── */}
        <div className="relative order-1 min-h-[240px] sm:min-h-[320px] lg:order-2 lg:min-h-full">
          <img
            src="/images/ourpathway/processing-advisor.webp"
            alt="An Our Pathway case officer helping a nurse over the phone"
            width={760}
            height={760}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-[60%_35%]"
          />
          {/* blends the photo into the card on desktop, darkens its foot for the caption */}
          <div aria-hidden className="absolute inset-0 hidden bg-gradient-to-r from-[#f4faf6] via-transparent to-transparent lg:block lg:w-1/3" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/45 to-transparent" />

          <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-2xl bg-white/95 p-3 pr-4 shadow-[0_16px_32px_-16px_rgba(15,23,42,0.5)] backdrop-blur sm:bottom-6 sm:left-6 sm:right-auto">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#058538] text-white">
              <BadgeCheck className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-bold text-slate-900">Fast. Reliable. Affordable.</p>
              <p className="text-xs text-slate-500">Free consultation · Bacoor, Cavite</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default SisterCompany;
