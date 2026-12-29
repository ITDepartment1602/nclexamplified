import React, { useEffect, useRef, useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  BookOpen,
  CalendarClock,
  CalendarDays,
  Check,
  Copy,
  Flag,
  Globe2,
  GraduationCap,
  Infinity as InfinityIcon,
  Plane,
  Stethoscope,
  TrendingUp,
  Users,
  X,
} from "lucide-react";

interface EnrollmentSlideshowProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

const FACEBOOK = "https://www.facebook.com/NCLEXAmplifiedReviewCenter";

type Option = { icon: React.ElementType; text: string; hint: string };
type Question = {
  /** short name used in the summary the student can send to our agents */
  label: string;
  question: string;
  options: Option[];
};

const QUESTIONS: Question[] = [
  {
    label: "Registered Nurse",
    question: "Are you already a Registered Nurse?",
    options: [
      { icon: BadgeCheck, text: "Yes, I'm a nurse", hint: "I already have my nursing license" },
      { icon: BookOpen, text: "Not yet", hint: "But I'm planning to take the NCLEX" },
    ],
  },
  {
    label: "Where I plan to practice",
    question: "Where do you plan to practice?",
    options: [
      { icon: Flag, text: "USA / Canada", hint: "North America" },
      { icon: Globe2, text: "Middle East / Australia / Other", hint: "Anywhere else in the world" },
    ],
  },
  {
    label: "Main goal",
    question: "What's your main goal with the NCLEX?",
    options: [
      { icon: Stethoscope, text: "To finally become a USRN", hint: "Earn my US nursing license" },
      { icon: TrendingUp, text: "To advance my career abroad", hint: "Open up better opportunities" },
    ],
  },
  {
    label: "When I plan to take it",
    question: "When do you plan to take your exam?",
    options: [
      { icon: CalendarClock, text: "As soon as possible", hint: "I'm ready to start reviewing" },
      { icon: CalendarDays, text: "Within the year", hint: "I want time to prepare" },
    ],
  },
];

const HIGHLIGHTS = [
  { icon: GraduationCap, value: "94.7%", label: "passing rate" },
  { icon: InfinityIcon, value: "Unlimited", label: "review until you pass" },
  { icon: Users, value: "20,231+", label: "nurses who made it" },
];

const EnrollmentSlideshow: React.FC<EnrollmentSlideshowProps> = ({ isOpen, onOpenChange }) => {
  const [step, setStep] = useState(0);
  // chosen option index per question — kept when the dialog closes, so reopening resumes
  const [answers, setAnswers] = useState<(number | null)[]>(() => QUESTIONS.map(() => null));
  const [copied, setCopied] = useState(false);
  const advanceTimer = useRef<ReturnType<typeof setTimeout>>();
  const copiedTimer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(
    () => () => {
      clearTimeout(advanceTimer.current);
      clearTimeout(copiedTimer.current);
    },
    [],
  );

  const isFinal = step === QUESTIONS.length;
  const current = QUESTIONS[step];

  const goTo = (next: number) => {
    clearTimeout(advanceTimer.current);
    setStep(next);
  };

  const choose = (option: number) => {
    setAnswers((prev) => prev.map((a, i) => (i === step ? option : a)));
    // a beat to see the choice land before the next question comes in
    clearTimeout(advanceTimer.current);
    advanceTimer.current = setTimeout(() => setStep(step + 1), 260);
  };

  const startOver = () => {
    setAnswers(QUESTIONS.map(() => null));
    setCopied(false);
    goTo(0);
  };

  const summary = QUESTIONS.flatMap((q, i) => {
    const answer = answers[i];
    return answer === null ? [] : [{ label: q.label, answer: q.options[answer].text }];
  });

  const copyMessage = async () => {
    const message = [
      "Hi NCLEX Amplified! I'd like to enroll.",
      ...summary.map((s) => `- ${s.label}: ${s.answer}`),
    ].join("\n");
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      clearTimeout(copiedTimer.current);
      copiedTimer.current = setTimeout(() => setCopied(false), 2500);
    } catch {
      // clipboard blocked by the browser — the answers are still on screen
    }
  };

  return (
    <DialogPrimitive.Root open={isOpen} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        {/* above the fixed navbar (z-5000); the overlay scrolls if the screen is short */}
        <DialogPrimitive.Overlay className="fixed inset-0 z-[7000] grid place-items-center overflow-y-auto bg-[#0e183a]/70 p-4 font-sans backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0">
          <DialogPrimitive.Content className="relative grid w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-[0_40px_80px_-24px_rgba(14,24,58,0.6)] duration-200 focus:outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0 data-[state=open]:zoom-in-95 data-[state=closed]:zoom-out-95 md:grid-cols-[260px_1fr]">
            {/* ── Why us (tablet and up) ── */}
            <aside className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-[#3e53a0] to-[#22306a] p-7 text-white md:flex">
              <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.16),transparent)]" />
              <div className="relative">
                <p className="text-xl font-black tracking-tight">
                  NARC<span className="text-[#ff6b6b]">.</span>
                </p>
                <p className="mt-6 text-xl font-semibold leading-snug tracking-tight">
                  Your American dream starts here.
                </p>
              </div>
              <ul className="relative mt-10 space-y-5">
                {HIGHLIGHTS.map(({ icon: Icon, value, label }) => (
                  <li key={label} className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 ring-1 ring-inset ring-white/20">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                    </span>
                    <span className="leading-tight">
                      <span className="block text-base font-bold">{value}</span>
                      <span className="block text-xs text-white/75">{label}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </aside>

            {/* ── Questions ── */}
            <div className="flex min-h-[440px] min-w-0 flex-col p-6 sm:p-8">
              {/* progress */}
              <div className="pr-10">
                <p className="text-xs font-semibold text-slate-500" aria-live="polite">
                  {isFinal ? "All done" : `Question ${step + 1} of ${QUESTIONS.length}`}
                </p>
                <div aria-hidden className="mt-2.5 flex gap-1.5">
                  {QUESTIONS.map((q, i) => (
                    <span key={q.label} className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                      <span
                        className={`block h-full origin-left rounded-full bg-nclex-blue transition-transform duration-300 ease-out ${
                          i < step ? "scale-x-100" : i === step ? "scale-x-50" : "scale-x-0"
                        }`}
                      />
                    </span>
                  ))}
                </div>
              </div>

              <MotionConfig reducedMotion="user">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="flex flex-1 flex-col justify-center py-7"
                  >
                    {!isFinal ? (
                      <>
                        <DialogPrimitive.Title className="text-xl font-bold leading-snug tracking-tight text-slate-900 sm:text-2xl">
                          {current.question}
                        </DialogPrimitive.Title>
                        <DialogPrimitive.Description className="mt-1.5 text-sm text-slate-500">
                          Pick the one that fits you best.
                        </DialogPrimitive.Description>

                        <div className="mt-6 grid gap-3">
                          {current.options.map(({ icon: Icon, text, hint }, i) => {
                            const selected = answers[step] === i;
                            return (
                              <button
                                key={text}
                                type="button"
                                aria-pressed={selected}
                                onClick={() => choose(i)}
                                className={`group flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-nclex-blue focus-visible:ring-offset-2 ${
                                  selected
                                    ? "border-nclex-blue bg-[#f1f3fb]"
                                    : "border-slate-200 hover:border-nclex-blue/50 hover:bg-[#f8f9fd]"
                                }`}
                              >
                                <span
                                  className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 ${
                                    selected ? "bg-[#3e53a0] text-white" : "bg-[#eef1fa] text-[#3e53a0]"
                                  }`}
                                >
                                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block text-[0.95rem] font-semibold leading-snug text-slate-900">{text}</span>
                                  <span className="mt-0.5 block text-[0.8rem] text-slate-500">{hint}</span>
                                </span>
                                <span
                                  className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                                    selected ? "border-[#3e53a0] bg-[#3e53a0] text-white" : "border-slate-300 text-transparent"
                                  }`}
                                >
                                  <Check className="h-3 w-3" strokeWidth={3} />
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </>
                    ) : (
                      <>
                        <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eef1fa] text-[#3e53a0]">
                          <Plane className="h-6 w-6" strokeWidth={1.75} />
                        </span>
                        <DialogPrimitive.Title className="text-2xl font-bold tracking-tight text-slate-900">
                          Perfect timing!
                        </DialogPrimitive.Title>
                        <DialogPrimitive.Description className="mt-1.5 text-sm leading-relaxed text-slate-500">
                          Message us on Facebook and an agent will help you secure your slot today. Copy your answers
                          and paste them in the chat so we can help you faster.
                        </DialogPrimitive.Description>

                        <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3">
                          <div className="flex items-center justify-between gap-3">
                            <p className="text-xs font-semibold text-slate-700">Your answers</p>
                            <button
                              type="button"
                              onClick={copyMessage}
                              className="-mr-2 inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold text-[#3e53a0] transition-colors hover:bg-[#e6eaf7] focus:outline-none focus-visible:ring-2 focus-visible:ring-nclex-blue"
                            >
                              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                              <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
                            </button>
                          </div>
                          <dl className="mt-1.5 space-y-1.5">
                            {summary.map((s) => (
                              <div key={s.label} className="flex flex-col text-[0.8rem] sm:flex-row sm:justify-between sm:gap-4">
                                <dt className="shrink-0 text-slate-500">{s.label}</dt>
                                <dd className="font-medium text-slate-800 sm:text-right">{s.answer}</dd>
                              </div>
                            ))}
                          </dl>
                        </div>

                        <a
                          href={FACEBOOK}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => onOpenChange(false)}
                          className="group mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#c04041] px-6 text-[0.95rem] font-semibold text-white shadow-lg shadow-[#c04041]/25 transition-colors duration-300 hover:bg-[#3e53a0] hover:shadow-[#3e53a0]/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-nclex-blue focus-visible:ring-offset-2"
                        >
                          Talk to an Agent & Enroll
                          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </a>
                      </>
                    )}
                  </motion.div>
                </AnimatePresence>
              </MotionConfig>

              {/* navigation */}
              <div className="flex min-h-[2.25rem] items-center justify-between text-sm font-medium">
                {step > 0 ? (
                  <button
                    type="button"
                    onClick={() => goTo(step - 1)}
                    className="-ml-2 inline-flex items-center gap-1.5 rounded-lg px-2 py-2 text-slate-600 transition-colors hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-nclex-blue"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </button>
                ) : (
                  <span />
                )}
                {isFinal ? (
                  <button
                    type="button"
                    onClick={startOver}
                    className="-mr-2 rounded-lg px-2 py-2 text-slate-500 transition-colors hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-nclex-blue"
                  >
                    Start over
                  </button>
                ) : answers[step] !== null ? (
                  <button
                    type="button"
                    onClick={() => goTo(step + 1)}
                    className="-mr-2 inline-flex items-center gap-1.5 rounded-lg px-2 py-2 text-[#3e53a0] transition-colors hover:text-[#22306a] focus:outline-none focus-visible:ring-2 focus-visible:ring-nclex-blue"
                  >
                    Next
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenChange(false)}
                    className="-mr-2 rounded-lg px-2 py-2 text-slate-500 transition-colors hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-nclex-blue"
                  >
                    Maybe later
                  </button>
                )}
              </div>
            </div>

            <DialogPrimitive.Close className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-nclex-blue">
              <X className="h-[18px] w-[18px]" />
              <span className="sr-only">Close</span>
            </DialogPrimitive.Close>
          </DialogPrimitive.Content>
        </DialogPrimitive.Overlay>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
};

export default EnrollmentSlideshow;
