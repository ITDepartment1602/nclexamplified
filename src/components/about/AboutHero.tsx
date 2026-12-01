import React from "react";
import { motion } from "framer-motion";
import { Award, BadgeCheck, Check, Compass, Sparkles, Target } from "lucide-react";

/* listed on the profile card — different from the stats on the left, so nothing repeats */
const CREDENTIALS = [
  { icon: BadgeCheck, title: "Unlimited Review", sub: "Attend every cycle until you pass" },
  { icon: Sparkles, title: "NGN-ready", sub: "Built for the Next Gen NCLEX format" },
  { icon: Award, title: "Award-winning", sub: "CEO of the Year 2024" },
];

/* where our passers work — the countries named in the intro */
const DESTINATIONS = [
  { src: "/images/destinations/thumbs/usa.webp", label: "USA" },
  { src: "/images/destinations/thumbs/uk.webp", label: "United Kingdom" },
  { src: "/images/destinations/thumbs/canada.webp", label: "Canada" },
  { src: "/images/destinations/thumbs/saudi-arabia.webp", label: "Saudi Arabia" },
  { src: "/images/destinations/thumbs/uae.webp", label: "UAE" },
];

const PURPOSE = [
  {
    icon: Target,
    label: "Our Mission",
    text: "To help all Filipino nurses around the world pass the NCLEX and achieve their American dream.",
  },
  {
    icon: Compass,
    label: "Our Vision",
    text: "To remain the most trusted NCLEX review program, providing legit unlimited review with high-quality teaching.",
  },
];

const STATS = [
  { value: "2021", label: "Founded" },
  { value: "20,231+", label: "Nurses passed" },
  { value: "94.7%", label: "Passing rate" },
];

const AboutHero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-white pb-16 pt-28 font-sans lg:pb-20 lg:pt-32">
      {/* soft brand light */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-[70%] bg-gradient-to-b from-[#f3f5fc] to-transparent" />
        <div className="absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(62,83,160,0.10),transparent)]" />
        <div className="absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(closest-side,rgba(192,64,65,0.05),transparent)]" />
      </div>

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── intro: text + team photo ── */}
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="text-center lg:text-left">
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-slate-500 shadow-sm"
            >
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-nclex-blue" />
              About NCLEX Amplified
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.05 }}
              className="mt-5 text-3xl font-bold leading-[1.15] tracking-tight text-slate-900 sm:text-4xl sm:leading-[1.15] lg:text-[3.1rem] lg:leading-[1.12]"
            >
              Empowering Filipino Nurses for{" "}
              <span className="text-nclex-blue">Global Success</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mx-auto mt-5 h-1 w-20 origin-left rounded-full bg-nclex-red lg:mx-0"
            />

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mx-auto mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-[1.05rem] lg:mx-0"
            >
              Founded in 2021, NCLEX Amplified Review Center is the leading NCLEX review center in the
              Philippines. We give nurses the most complete review experience, with{" "}
              <span className="font-semibold text-slate-900">unlimited review until you pass</span>, and
              have helped thousands build careers in the USA, UK, Middle East and Canada.
            </motion.p>

            {/* stats */}
            <motion.dl
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mx-auto mt-9 grid max-w-xl grid-cols-3 divide-x divide-slate-200 rounded-2xl border border-slate-200/80 bg-white/80 py-5 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_16px_32px_-24px_rgba(62,83,160,0.35)] lg:mx-0"
            >
              {STATS.map((s) => (
                <div key={s.label} className="px-3 text-center">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">{s.value}</dd>
                  <dd className="mt-1 text-[0.65rem] font-medium uppercase tracking-[0.14em] text-slate-500 sm:text-xs">
                    {s.label}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* profile card: the seal and name on a navy header, the credentials
              as a clean list, and where our nurses now work */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
            className="relative mx-auto w-full max-w-[440px] lg:max-w-[460px]"
          >
            {/* quiet depth behind the card: a dot grid and a brand-blue plate */}
            <div
              aria-hidden
              className="absolute -right-6 -top-6 h-40 w-40 rounded-3xl opacity-70 sm:-right-10 sm:-top-8"
              style={{ background: "radial-gradient(circle at 1px 1px, rgba(62,83,160,.28) 1.3px, transparent 1.8px) 0 0 / 14px 14px" }}
            />
            <div
              aria-hidden
              className="absolute -bottom-4 -left-4 h-2/3 w-2/3 rounded-[28px] bg-gradient-to-br from-nclex-blue/15 to-nclex-blue/0 sm:-bottom-6 sm:-left-6"
            />

            <article className="relative overflow-hidden rounded-[28px] border border-slate-200/80 bg-white text-left shadow-[0_1px_2px_rgba(15,23,42,0.04),0_40px_80px_-40px_rgba(30,43,98,0.5)]">
              {/* header */}
              <header className="relative overflow-hidden bg-gradient-to-br from-nclex-blue via-[#33468f] to-[#1f2b62] px-6 pb-7 pt-7 sm:px-8 sm:pt-8">
                <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-white/10" />
                <div aria-hidden className="absolute -right-6 -top-6 h-36 w-36 rounded-full border border-white/10" />
                <div className="relative flex items-center gap-4 sm:gap-5">
                  <span className="grid h-[76px] w-[76px] shrink-0 place-items-center rounded-full bg-white p-1.5 shadow-[0_10px_24px_-8px_rgba(0,0,0,0.45)] ring-4 ring-white/15 sm:h-[84px] sm:w-[84px]">
                    <img
                      src="/images/logo-loader.webp"
                      alt="NCLEX Amplified Review Center seal"
                      width={720}
                      height={720}
                      decoding="async"
                      className="h-full w-full object-contain"
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-white/60">
                      Est. 2021 · Philippines
                    </p>
                    <p className="mt-1.5 text-xl font-bold leading-tight tracking-tight text-white sm:text-[1.35rem]">
                      NCLEX Amplified
                    </p>
                    <p className="text-sm text-white/75">Review Center</p>
                  </div>
                </div>
                <div aria-hidden className="relative mt-6 h-1 w-14 rounded-full bg-nclex-red" />
              </header>

              {/* credentials */}
              <ul className="divide-y divide-slate-100 px-6 sm:px-8">
                {CREDENTIALS.map(({ icon: Icon, title, sub }, i) => (
                  <motion.li
                    key={title}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.45, delay: 0.45 + i * 0.1 }}
                    className="flex items-center gap-4 py-4"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#eef1fa] text-nclex-blue">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.9} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-slate-900 sm:text-[0.95rem]">{title}</p>
                      <p className="mt-0.5 text-xs text-slate-500 sm:text-[0.8rem]">{sub}</p>
                    </div>
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-nclex-blue/10 text-nclex-blue">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.6} />
                    </span>
                  </motion.li>
                ))}
              </ul>

              {/* reach */}
              <footer className="flex items-center gap-4 border-t border-slate-100 bg-[#f7f8fc] px-6 py-5 sm:px-8">
                <ul className="flex shrink-0 -space-x-2.5">
                  {DESTINATIONS.map((d) => (
                    <li key={d.label}>
                      <img
                        src={d.src}
                        alt={d.label}
                        title={d.label}
                        width={36}
                        height={36}
                        loading="lazy"
                        decoding="async"
                        className="h-9 w-9 rounded-full object-cover ring-2 ring-white"
                      />
                    </li>
                  ))}
                </ul>
                <p className="min-w-0 text-xs leading-5 text-slate-500 sm:text-[0.8rem]">
                  <span className="block font-semibold text-slate-900">Our nurses work worldwide</span>
                  USA · UK · Canada · Middle East
                </p>
              </footer>
            </article>
          </motion.div>
        </div>

        {/* ── mission & vision: one light panel, two columns ── */}
        <motion.div
          id="mission"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative mt-20 overflow-hidden rounded-3xl border border-slate-200/80 bg-white/90 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_24px_48px_-36px_rgba(62,83,160,0.35)] lg:mt-24"
        >
          <div className="grid md:grid-cols-2">
            {PURPOSE.map(({ icon: Icon, label, text }, i) => (
              <div
                key={label}
                className={`relative p-8 sm:p-10 lg:p-12 ${
                  i > 0
                    ? "before:absolute before:inset-x-8 before:top-0 before:h-px before:bg-slate-200/80 md:before:inset-x-auto md:before:inset-y-10 md:before:left-0 md:before:h-auto md:before:w-px"
                    : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#eef1fa] text-nclex-blue">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                  </span>
                  <span className="text-xs font-medium uppercase tracking-[0.2em] text-nclex-blue">{label}</span>
                </div>
                <p className="mt-6 font-sans text-lg font-normal leading-[1.7] text-slate-700 sm:text-xl sm:leading-[1.65]">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutHero;
