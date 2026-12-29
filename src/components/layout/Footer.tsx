import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Facebook,
  Globe2,
  Headphones,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { openEnrollDialog } from "@/lib/enroll";

/*
 * Every link here points at a page or section that exists on the site (the
 * "#…" anchors are section ids, scrolled to by ScrollToHash) or at one of our
 * live external pages. Add a link only once its page/section exists.
 */
type FooterLink = { label: string; to: string; external?: boolean };

const EXPLORE: FooterLink[] = [
  { label: "Home", to: "/" },
  { label: "About NCLEX Amplified", to: "/about" },
  { label: "Mission & Vision", to: "/about#mission" },
  { label: "Meet Our Founder", to: "/about#founder" },
  { label: "Awards & Recognitions", to: "/about#awards" },
  { label: "Giving Back", to: "/about#charity" },
  { label: "NCLEX Success Stories", to: "/#featured-usrns" },
];

const PROGRAM: FooterLink[] = [
  { label: "NCLEX-RN Review Program", to: "/services" },
  { label: "What's Included", to: "/services#included" },
  { label: "Program Overview", to: "/services#program-overview" },
  { label: "Studium Question Bank", to: "/services#studium" },
  { label: "NCLEX Cycle Calendar", to: "/#calendar" },
  { label: "Why Choose Us", to: "/#why-choose-us" },
];

const RESOURCES: FooterLink[] = [
  {
    label: "Student Login",
    to: "https://nclexamplifiedreviewcenter.com/nclex/login",
    external: true,
  },
  {
    label: "Try the Dashboard Demo",
    to: "https://nclexamplifiedreviewcenter.com/nclex/video%20tutorials/video/guest.php?bundle_name=BUNDLE&course_name=Demo",
    external: true,
  },
  {
    label: "Visit Studium",
    to: "https://home.studium.cat",
    external: true,
  },
  {
    label: "Technical Support",
    to: "https://www.facebook.com/NCLEXAmplifiedTechSupport",
    external: true,
  },
  {
    label: "Our Pathway Processing",
    to: "https://www.ourpathwayprocessing.com/",
    external: true,
  },
];

const FACEBOOK = "https://www.facebook.com/NCLEXAmplifiedReviewCenter";
const TIKTOK = "https://www.tiktok.com/@nclexamplifiedofficial";
const EMAIL = "amplifiedreviewcenter@gmail.com";

/* lucide has no TikTok mark, so it's drawn here (fills with the text colour) */
const TikTokIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden
    className={className}
  >
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
  </svg>
);

const linkClass =
  "group inline-flex items-center gap-1.5 text-sm text-slate-300 transition-colors duration-200 hover:text-white focus:outline-none focus-visible:text-white focus-visible:underline";

const FooterLinkItem: React.FC<{ link: FooterLink }> = ({ link }) =>
  link.external ? (
    <a
      href={link.to}
      target="_blank"
      rel="noopener noreferrer"
      className={linkClass}
    >
      {link.label}
      <ArrowUpRight
        className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-70"
        aria-hidden
      />
    </a>
  ) : (
    <Link to={link.to} className={linkClass}>
      {link.label}
    </Link>
  );

const LinkColumn: React.FC<{ title: string; links: FooterLink[] }> = ({
  title,
  links,
}) => (
  <nav aria-label={title}>
    <h3 className="text-[0.95rem] font-semibold text-white">{title}</h3>
    <ul className="mt-4 space-y-3">
      {links.map((l) => (
        <li key={l.label}>
          <FooterLinkItem link={l} />
        </li>
      ))}
    </ul>
  </nav>
);

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#0d1838] font-sans text-slate-300">
      {/* ─── call to action ─── */}
      <div className="relative overflow-hidden bg-gradient-to-br from-nclex-blue via-[#34479a] to-[#2a3a7d]">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.12),transparent)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-28 -left-24 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(192,64,65,0.28),transparent)]"
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="container relative mx-auto px-4 py-12 text-center sm:px-6 lg:px-8 lg:py-14"
        >
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Ready to Take the Next Step in Your Nursing Career?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-blue-100 sm:text-lg">
            Your USRN dream is closer than you think. Start your journey with
            NCLEX Amplified today.
          </p>
          <p className="mt-5 text-2xl font-extrabold tracking-tight text-[#FCD34D] sm:text-3xl">
            YOU&rsquo;RE NEXT!
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={openEnrollDialog}
              className="group inline-flex h-12 items-center gap-2 rounded-xl bg-nclex-red px-6 text-sm font-bold text-white shadow-[0_10px_24px_-10px_rgba(192,64,65,0.9)] transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[#d9363a] focus:outline-none focus-visible:ring-4 focus-visible:ring-white/40"
            >
              Enroll Now
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
            <Link
              to="/contact"
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-white px-6 text-sm font-bold text-[#1b2759] transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-blue-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/40"
            >
              <MessageCircle className="h-4 w-4" />
              Inquire Now
            </Link>
          </div>
        </motion.div>
      </div>

      {/* ─── main ─── */}
      <div className="container mx-auto px-4 pb-10 pt-12 sm:px-6 lg:px-8 lg:pt-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1.45fr] lg:gap-x-8">
          {/* brand */}
          <div className="col-span-2 border-b border-white/10 pb-10 lg:col-span-1 lg:border-0 lg:pb-0">
            <Link
              to="/"
              className="inline-flex items-center gap-3.5"
              aria-label="NCLEX Amplified Review Center — home"
            >
              <img
                src="/images/logo-loader.webp"
                alt=""
                width={64}
                height={64}
                loading="lazy"
                decoding="async"
                className="h-16 w-16 shrink-0 object-contain"
              />
              <span className="leading-tight">
                <span className="block text-xl font-bold text-white">
                  NCLEX <span className="text-[#8aa9ff]">Amplified</span>
                </span>
                <span className="mt-0.5 block text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">
                  Review Center
                </span>
              </span>
            </Link>
            <p className="mt-5 text-xs font-bold uppercase tracking-[0.08em] text-[#FCD34D]">
              Your ultimate key to NCLEX success!
            </p>
            <p className="mt-2.5 max-w-sm text-sm leading-6 text-slate-400">
              Empowering registered nurses worldwide through comprehensive NCLEX
              preparation, innovative learning solutions, and dedicated academic
              support.
            </p>
            <div className="mt-5 flex gap-2.5">
              <a
                href={FACEBOOK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NCLEX Amplified on Facebook"
                className="grid h-10 w-10 place-items-center rounded-xl bg-white/[0.07] text-slate-200 transition-colors hover:bg-nclex-blue hover:text-white"
              >
                <Facebook className="h-[18px] w-[18px]" />
              </a>
              <a
                href={TIKTOK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NCLEX Amplified on TikTok"
                className="grid h-10 w-10 place-items-center rounded-xl bg-white/[0.07] text-slate-200 transition-colors hover:bg-nclex-blue hover:text-white"
              >
                <TikTokIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${EMAIL}`}
                aria-label={`Email ${EMAIL}`}
                className="grid h-10 w-10 place-items-center rounded-xl bg-white/[0.07] text-slate-200 transition-colors hover:bg-nclex-blue hover:text-white"
              >
                <Mail className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>

          <LinkColumn title="Explore Amplified" links={EXPLORE} />
          <LinkColumn title="Review Program" links={PROGRAM} />
          <LinkColumn title="Student Resources" links={RESOURCES} />

          {/* contact */}
          <div>
            <h3 className="text-[0.95rem] font-semibold text-white">
              Connect With Us
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8aa9ff]" />
                <span>Bacoor, Cavite, Philippines</span>
              </li>
              <li>
                <a
                  href="tel:09261021491"
                  className="flex gap-2.5 transition-colors hover:text-white"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#8aa9ff]" />
                  <span>+63 926 102 1491</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex gap-2.5 transition-colors hover:text-white"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#8aa9ff]" />
                  {/* if it has to wrap, wrap at the @ rather than mid-word */}
                  <span className="min-w-0">
                    {EMAIL.split("@")[0]}
                    <wbr />@{EMAIL.split("@")[1]}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={FACEBOOK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-2.5 transition-colors hover:text-white"
                >
                  <Facebook className="mt-0.5 h-4 w-4 shrink-0 text-[#8aa9ff]" />
                  <span>NCLEX Amplified Review Center</span>
                </a>
              </li>
              <li>
                <a
                  href={TIKTOK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-2.5 transition-colors hover:text-white"
                >
                  <TikTokIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#8aa9ff]" />
                  <span>@nclexamplifiedofficial</span>
                </a>
              </li>
              <li className="flex gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#8aa9ff]" />
                <span>
                  Mon – Sat, 8:00 AM – 5:00 PM
                  <span className="block text-xs text-slate-500">
                    Philippine Standard Time
                  </span>
                </span>
              </li>
            </ul>
            <Link
              to="/contact"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white/[0.07] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/[0.12] sm:w-auto lg:w-full"
            >
              <Headphones className="h-4 w-4" />
              Contact Student Support
            </Link>
          </div>
          {/* spans every column of the grid, so it sits in the middle of the footer */}
          <p className="col-span-2 mt-2 text-center text-2xl font-bold italic text-[#FCD34D] lg:col-span-5">
            To GOD be all the glory.
          </p>
        </div>

        {/* ─── tagline ─── */}
        <div className="mt-7 border-t border-white/10 pt-10 text-center">
          <Globe2
            className="mx-auto h-7 w-7 text-[#8aa9ff]"
            strokeWidth={1.75}
          />
          <p className="mt-3 text-base font-bold text-white">
            Proudly Filipino. Globally Connected.
          </p>
          <p className="mx-auto mt-1.5 max-w-xl text-sm text-slate-400">
            Supporting nurses across borders, empowering dreams, and
            transforming futures.
          </p>
        </div>

        {/* ─── bottom ─── */}
        <div className="mt-10 border-t border-white/10 pt-8 text-center">
          <p className="text-xs text-slate-500">
            © {year} NCLEX Amplified Review Center. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
