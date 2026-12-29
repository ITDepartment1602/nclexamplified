import React, { useState } from "react";
import { AnimatePresence, MotionConfig, motion, type Variants } from "framer-motion";
import { CheckCircle2, XCircle } from "lucide-react";

/*
 * Studium — our NCLEX question bank. Copy and numbers follow its own landing
 * page (https://home.studium.cat); update both together.
 */
const STUDIUM = "https://home.studium.cat";
const STUDIUM_LOGIN = "https://studium.cat/";
const FACEBOOK = "https://www.facebook.com/NCLEXAmplifiedReviewCenter";

const STATS = [
  { value: "4,000+", label: "Questions" },
  { value: "8", label: "Question types" },
  { value: "8", label: "NCLEX Client Needs" },
  { value: "85–150", label: "Adaptive exam" },
];

/* ─── Sample question ─── */
const OPTIONS = [
  "Administer the medication as prescribed",
  "Hold the dose and notify the provider immediately",
  "Administer a reduced dose and monitor closely",
  "Check the client’s blood glucose before giving the medication",
];
const CORRECT = 1;

/* ─── Cards fanned out behind it (solid tints, so none shows the one behind) ─── */
const CARDS = [
  { type: "Drag & Drop", count: 20, rotate: -14, y: 34, tint: "#86bfcb" },
  { type: "Matrix / MMR", count: 37, rotate: -7, y: -14, tint: "#aed5dd" },
  { type: "Bowtie", count: 44, rotate: 12, y: 14, tint: "#86bfcb" },
  { type: "Select All That Apply", count: 8, rotate: 4, y: -58, tint: "#e2f1f5" },
];

const Leaf: React.FC<{ className?: string }> = ({ className }) => (
  <svg aria-hidden viewBox="-40 -40 2940 2100" fill="currentColor" className={className}>
    <path d="M2217.78 1971.36C951.926 1971.36 1497.93 1538.44 594.344 810.147C594.344 1009.31 680.34 1457.02 1262.06 1854.67C692.08 1605.45 524.148 1228.06 511.429 1070.51C314.195 1083.34 88.2955 941.476 0 868.94C476.062 2001.42 1531.69 2051.53 2217.78 1971.36Z" />
    <path d="M594.953 825.34C594.952 455.709 747.925 111.114 844.693 0C909.111 155.279 1099.55 500.098 1345.97 637.149C1075.08 1043.91 1216.57 1572.48 1345.97 1765.45C1034.57 1427.04 1122.45 1283.58 594.953 825.34Z" />
    <path d="M1330.84 1747.73C1413.82 1441.95 1846.8 995.848 2857.46 1567.68C2602.61 2139.3 1564.6 2038.03 1330.84 1747.73Z" />
    <path d="M2747.04 227.463C1208.43 147.798 1163.03 1106.81 1337.72 1591.21C1417.89 1408.37 1638.86 1003.4 2557.16 1241.84C2473.45 838.113 2471.8 484.402 2747.04 227.463Z" />
    <path d="M598.328 1314.8C281.019 1235.14 89.4524 1020 3.37402 873.441C65.2604 931.39 261.947 1046.1 516.469 1071.76C520.407 1124.64 535.035 1187.37 598.328 1314.8Z" />
  </svg>
);

const MessengerIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 2C6.36 2 2 6.13 2 11.7c0 2.91 1.19 5.44 3.14 7.17.16.15.26.35.27.57l.05 1.78a.8.8 0 0 0 1.12.71l1.98-.87a.8.8 0 0 1 .54-.04c.91.25 1.88.38 2.9.38 5.64 0 10-4.13 10-9.7S17.64 2 12 2Zm6 7.46-2.93 4.66a1.5 1.5 0 0 1-2.17.4l-2.34-1.75a.6.6 0 0 0-.72 0l-3.15 2.4c-.42.32-.97-.19-.69-.63l2.94-4.66a1.5 1.5 0 0 1 2.17-.4l2.33 1.75a.6.6 0 0 0 .73 0l3.15-2.4c.42-.32.97.18.68.63Z" />
  </svg>
);

/* ─── The question card, answerable right on the page ─── */
const QuestionCard: React.FC = () => {
  const [picked, setPicked] = useState<number | null>(null);
  const answered = picked !== null;
  const isRight = picked === CORRECT;

  return (
    <div className="relative z-10 overflow-hidden rounded-2xl bg-white text-slate-800 shadow-[0_34px_64px_-24px_rgba(3,37,58,0.6)]">
      <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-2.5">
        <span className="flex items-center gap-2.5 whitespace-nowrap text-sm font-semibold">
          <Leaf className="h-[18px] w-auto text-[#007cbf]" />
          Try a sample question
        </span>
        <span className="hidden text-[0.8rem] font-semibold text-[#00679f] min-[420px]:block">Pharmacology</span>
      </div>

      <div className="p-4">
        <div aria-hidden className="h-1 overflow-hidden rounded-full bg-slate-200">
          <motion.div
            className="h-full origin-left rounded-full bg-gradient-to-r from-[#007cbf] to-[#0b7d76]"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: answered ? 0.52 : 0.48 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        </div>

        <p className="mt-4 text-[0.875rem] font-medium leading-relaxed">
          A nurse is preparing to administer metformin 500 mg PO to a client with Type 2 diabetes. The morning lab
          report shows a serum creatinine of 2.4 mg/dL. Which action should the nurse take <strong>first</strong>?
        </p>

        <div className="mt-3.5 grid gap-2">
          {OPTIONS.map((option, i) => {
            const right = answered && i === CORRECT;
            const wrong = answered && i === picked && !right;
            return (
              <motion.button
                key={option}
                type="button"
                disabled={answered}
                onClick={() => setPicked(i)}
                animate={wrong ? { x: [0, -6, 6, -4, 4, 0] } : right ? { scale: [1, 1.025, 1] } : { x: 0, scale: 1 }}
                transition={{ duration: 0.4 }}
                className={`group flex min-h-[44px] w-full items-center gap-2.5 rounded-xl border px-3 py-2 text-left text-[0.8125rem] leading-snug transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0072b1] ${
                  right
                    ? "border-emerald-500 bg-emerald-50 text-emerald-900"
                    : wrong
                      ? "border-red-400 bg-red-50 text-red-900"
                      : answered
                        ? "border-slate-200 text-slate-500"
                        : "border-slate-300 hover:border-[#0072b1] hover:bg-sky-50"
                }`}
              >
                <span
                  className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold transition-colors duration-200 ${
                    right
                      ? "bg-emerald-600 text-white"
                      : wrong
                        ? "bg-red-500 text-white"
                        : answered
                          ? "bg-slate-100 text-slate-500"
                          : "bg-sky-100 text-[#00598b] group-hover:bg-[#0072b1] group-hover:text-white"
                  }`}
                >
                  {right ? <CheckCircle2 className="h-4 w-4" /> : wrong ? <XCircle className="h-4 w-4" /> : "ABCD"[i]}
                </span>
                {option}
              </motion.button>
            );
          })}
        </div>

        {/* fixed height, so revealing the rationale never moves the page */}
        <div className="mt-3.5 min-h-[7.25rem] text-[0.8rem] leading-relaxed text-slate-600 sm:min-h-[6rem]" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={answered ? "rationale" : "prompt"}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
            >
              {answered ? (
                <>
                  <p>
                    <strong className={isRight ? "text-emerald-700" : "text-red-700"}>
                      {isRight ? "Correct!" : "Not quite."}
                    </strong>{" "}
                    Metformin is cleared by the kidneys. A creatinine of 2.4 mg/dL points to impaired renal function,
                    which raises the risk of lactic acidosis.
                  </p>
                  <button
                    type="button"
                    onClick={() => setPicked(null)}
                    className="mt-1 py-1 font-semibold text-[#0072b1] underline-offset-4 hover:underline focus:outline-none focus-visible:underline"
                  >
                    Try again
                  </button>
                </>
              ) : (
                <>
                  <p>Pick an answer to see the rationale.</p>
                  <span aria-hidden className="mt-3.5 block h-2 rounded bg-slate-100" />
                  <span aria-hidden className="mt-3 block h-2 w-2/3 rounded bg-slate-100" />
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

const list: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } } };
const item: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.2, 0.8, 0.2, 1] } },
};

const StudiumSection: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <section id="studium" aria-labelledby="studium-title" className="bg-white py-16 font-sans lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative isolate mx-auto max-w-[1280px] overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#0076b8] via-[#04789a] to-[#0b7f76] text-white shadow-[0_44px_80px_-44px_rgba(3,60,95,0.75)]">
            {/* backdrop: dots, light, the Studium leaf */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-10 [background:radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.13)_1px,transparent_1.5px)_0_0/22px_22px] [mask-image:linear-gradient(to_right,transparent_35%,#000)]"
            />
            <div aria-hidden className="pointer-events-none absolute -right-32 -top-48 -z-10 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.16),transparent)]" />
            <Leaf className="pointer-events-none absolute -bottom-40 -right-40 -z-10 w-[56rem] max-w-none text-white/[0.09]" />
            <div className="grid items-center gap-x-14 gap-y-28 px-5 pb-8 pt-10 sm:px-10 sm:pb-12 lg:grid-cols-[minmax(0,1fr)_400px] lg:px-14 lg:py-16 xl:grid-cols-[minmax(0,1fr)_420px] xl:gap-x-20 xl:px-16">
              {/* ── Pitch ── */}
              <motion.div variants={list} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
                <motion.p variants={item} className="flex items-center gap-3">
                  <Leaf className="h-10 w-auto" />
                  <span className="leading-none">
                    <span className="block text-xl font-bold tracking-[0.12em]">STUDIUM</span>
                    <span className="mt-1.5 block text-[0.65rem] font-semibold tracking-[0.12em]">NCLEX QUESTION BANK</span>
                  </span>
                </motion.p>

                <h2
                  id="studium-title"
                  className="mt-7 text-[2.1rem] font-extrabold !text-white leading-[1.16] tracking-tight sm:text-5xl sm:leading-[1.16] lg:text-[2.6rem] xl:text-[3rem]"
                >
                  <motion.span variants={item} className="block">Pass the NCLEX.</motion.span>
                  <motion.span variants={item} className="block">Achieve your</motion.span>
                  <motion.span variants={item} className="relative inline-block pb-1 text-[#cffff0]">
                    American Dream.
                    <motion.span
                      aria-hidden
                      variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.7, delay: 0.35, ease: "easeOut" } } }}
                      className="absolute inset-x-0 bottom-0 h-[3px] origin-left rounded-full bg-[#cffff0]/60"
                    />
                  </motion.span>
                </h2>

                <motion.p variants={item} className="mt-6 max-w-[34rem] text-[0.95rem] leading-[1.75] text-white/95 sm:text-base sm:leading-[1.7]">
                  Find your weak areas in a 60-question Assessment, follow a study plan made for your exam date, then
                  prove you’re ready in an Exam Mode that adapts to you like the real NCLEX.
                </motion.p>

                <motion.div variants={item} className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={FACEBOOK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-[52px] items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-white px-6 text-[0.95rem] font-semibold text-[#00598b] shadow-[0_12px_24px_-10px_rgba(3,37,58,0.6)] transition duration-300 hover:-translate-y-0.5 hover:bg-sky-50 active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0076b8]"
                  >
                    <MessengerIcon className="h-5 w-5" />
                    Ask for a Free Trial
                  </a>
                  <a
                    href={STUDIUM}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-[52px] items-center justify-center whitespace-nowrap rounded-xl border border-white/40 bg-white/10 px-6 text-[0.95rem] font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-white/20 active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    Explore Studium
                  </a>
                </motion.div>
                <motion.p variants={item} className="mt-4 text-sm text-white/95">
                  Already have an account?{" "}
                  <a
                    href={STUDIUM_LOGIN}
                    className="whitespace-nowrap font-semibold text-white underline decoration-white/60 underline-offset-4 transition-colors hover:decoration-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    Log in to Studium
                  </a>
                </motion.p>

                <motion.dl
                  variants={item}
                  className="mt-9 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-white/25 pt-6 sm:flex sm:justify-between sm:pr-6"
                >
                  {STATS.map((stat) => (
                    <div key={stat.label} className="flex flex-col-reverse justify-end">
                      <dt className="mt-1 text-[0.8rem] text-white/95">{stat.label}</dt>
                      <dd className="whitespace-nowrap text-[1.4rem] font-bold leading-tight tracking-tight">{stat.value}</dd>
                    </div>
                  ))}
                </motion.dl>
              </motion.div>

              {/* ── Question cards ── */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="relative mx-auto w-full max-w-[420px] lg:mt-10"
              >
                <div aria-hidden className="absolute inset-x-0 top-0 h-[430px]">
                  {CARDS.map((card) => (
                    <div
                      key={card.type}
                      style={{
                        transform: `translateY(${card.y}px) rotate(${card.rotate}deg)`,
                        transformOrigin: "50% 100%",
                        backgroundColor: card.tint,
                      }}
                      className="absolute inset-x-[9%] top-0 h-full rounded-2xl text-slate-800 shadow-[0_18px_36px_-20px_rgba(3,37,58,0.6)]"
                    >
                      <div className="flex items-center justify-between gap-2 px-4 pb-2.5 pt-3 text-[0.8rem] font-semibold">
                        <span className="flex min-w-0 items-center gap-2.5">
                          <Leaf className="h-[17px] w-auto shrink-0 text-[#007cbf]" />
                          <span className="truncate">{card.type}</span>
                        </span>
                        <span className="shrink-0 text-xs text-[#004a73]">Q {card.count} / 50</span>
                      </div>
                      <div className="mx-4 h-1 overflow-hidden rounded-full bg-[#0b3a52]/15">
                        <div className="h-full rounded-full bg-[#007cbf]" style={{ width: `${card.count * 2}%` }} />
                      </div>
                    </div>
                  ))}
                </div>

                <QuestionCard />
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
};

export default StudiumSection;
