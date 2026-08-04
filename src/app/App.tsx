import {
  useState,
  useRef,
  useLayoutEffect,
  useEffect,
  createContext,
  useContext,
  useCallback,
} from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useInView,
  type MotionValue,
} from "motion/react";
import { Menu, X, MapPin, Mail, Phone, ArrowRight, Calendar, Search, Users, ShieldCheck, Truck, HeartHandshake } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";

import imgHero from "@/imports/MacBookAir5/dff8c6c3fde072ecfc00eb1bf4159257576f33d6.png";
import imgLogo from "@/imports/MacBookAir5/8190884f7a36a4dca3ff82be0a713177243d9fc7.png";
import imgFooterLogo from "@/imports/MacBookAir5/61357dc8b81f231bc6da24408d1e1db5b588fe3f.png";
import imgCard1 from "@/imports/MacBookAir5/7f78f08d6636ddddd26a3c90f81a72d405ca2a8d.png";
import imgCard2 from "@/imports/MacBookAir5/5c4475fb85ffad4416ef6d71271adddfbbd39e6a.png";
import imgCard3 from "@/imports/MacBookAir5/a7143bfc7c649c5729033e4beb900709287f5a0b.png";
import imgCard4 from "@/imports/MacBookAir5/940372cae6b036f010528d038fe7711774c5d5e0.png";
import imgGlobe from "@/imports/MacBookAir5/20978e1878a1082dae55836ca5caee26151ebe1f.png";
import imgSectorMedical from "@/imports/MacBookAir5/20e16e3d6079fd2539600cc343157c32c880f6fc.png";
import imgPartnerBg from "@/imports/MacBookAir5/globalnetwork.png";
import imgFlag1 from "@/imports/MacBookAir5/3d26846cd704fea09acfd89ba9608b461ca3fc9d.png";
import imgFlag2 from "@/imports/MacBookAir5/421c57b093b559b74f156a8239d1c3e0bde2796b.png";
import imgFlag3 from "@/imports/MacBookAir5/be803129e20fdfb8d475e88d6a5240fa6fa9d6bf.png";
import imgFlag4 from "@/imports/MacBookAir5/beff04d8436bf012db12d761db4c8a878fa13eed.png";
import imgFlag5 from "@/imports/MacBookAir5/7604047d9ed95cf53b8ec1128832401bbed1d3ad.png";
import imgInsight1 from "@/imports/MacBookAir5/940372cae6b036f010528d038fe7711774c5d5e0.png";
import imgInsight2 from "@/imports/MacBookAir5/a7143bfc7c649c5729033e4beb900709287f5a0b.png";
import imgInsight3 from "@/imports/MacBookAir5/5c4475fb85ffad4416ef6d71271adddfbbd39e6a.png";
import imgCta from "@/imports/MacBookAir5/434929d066b4e7c2e323a61b45c6df02915a34a8.png";
import imgHeroRef from "@/imports/MacBookAir5/herobanner.png";

// About — right-hand image
import imgAboutUs from "@/imports/MacBookAir5/aboutus.png";

// Core Activities cards — one image per sector, matched by name.
import imgSectorHealthcare from "@/imports/MacBookAir5/Card/healthcare-partnerships.png";
import imgSectorTechnology from "@/imports/MacBookAir5/Card/technology-services.png";
import imgSectorTrade from "@/imports/MacBookAir5/Card/international-trade.png";
import imgSectorPartnership from "@/imports/MacBookAir5/Card/partnership-network.png";

// Why Athos — new images
import imgWhyNetwork from "@/imports/MacBookAir5/imgInsight1.png"; // globe + medical supplies
import imgWhyPartnerships from "@/imports/MacBookAir5/imgGlobe.png"; // handshake over globe
import imgWhyExpertise from "@/imports/MacBookAir5/imgSectorMedical.png"; // microscope / lab

// ─── Design tokens ────────────────────────────────────────────────────────────
// navy: #0b1f3a  dark-blue: #02086a  sky: #00aeee  gold: #c8a96a  cream: #fff3d9

// Shared easing — matches the CSS cubic-bezier used for hover transitions.
const EASE = [0.22, 1, 0.36, 1] as const;

/** Entrance animations start from opacity:0, so if the in-view trigger never
 *  fires the content would stay invisible forever.
 *
 *  The rescue is deliberately geometry-gated rather than a plain timer: an
 *  unconditional timeout also fires for content far below the fold, so by the
 *  time the user scrolls down everything has already animated off-screen and
 *  the page looks static. We only force the reveal when the element really is
 *  in the viewport and the observer still hasn't reported it. */
const REVEAL_FAILSAFE_MS = 3000;

function useRevealTrigger(ref: React.RefObject<Element | null>, amount: number) {
  const inView = useInView(ref, { once: true, amount });
  const [rescued, setRescued] = useState(false);

  useEffect(() => {
    if (inView || rescued) return;

    // No IntersectionObserver at all — nothing will ever fire, so reveal now.
    if (typeof IntersectionObserver === "undefined") {
      setRescued(true);
      return;
    }

    const t = setTimeout(() => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const onScreen = r.top < window.innerHeight && r.bottom > 0;
      if (onScreen) setRescued(true);
    }, REVEAL_FAILSAFE_MS);

    return () => clearTimeout(t);
  }, [inView, rescued, ref]);

  return inView || rescued;
}

/** Fades + lifts children into view once they enter the viewport. */
function Reveal({
  children,
  delay = 0,
  y = 28,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const show = useRevealTrigger(ref, 0.2);

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      animate={show ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Parent that staggers its motion children as the group scrolls in. */
function Stagger({
  children,
  className = "",
  gap = 0.1,
}: {
  children: React.ReactNode;
  className?: string;
  gap?: number;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const show = useRevealTrigger(ref, 0.15);

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduce ? false : "hidden"}
      animate={show ? "show" : "hidden"}
      variants={{ show: { transition: { staggerChildren: gap } } }}
    >
      {children}
    </motion.div>
  );
}

const staggerItem = {
  hidden: { opacity: 0, y: 26, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: EASE } },
};

/** Heading variant for headings that sit inside a <Stagger>, so they keep the
 *  same blur reveal without opting out of the parent's stagger timing. */
const staggerHeading = {
  hidden: { opacity: 0, y: 22, filter: "blur(14px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: EASE },
  },
};

/** Site-wide heading treatment: text resolves out of a soft blur as it
 *  scrolls in. Used by every section heading so the effect stays consistent. */
function BlurHeading({
  as = "h2",
  children,
  className = "",
  style,
  // Most headings sit inside a <Reveal> that fades the whole block over 0.7s.
  // Without a delay the blur resolves while the text is still transparent, so
  // the effect is invisible — the heading just fades in already sharp. Starting
  // late means the un-blur happens once the block is opaque.
  delay = 0.45,
  id,
}: {
  as?: "h1" | "h2" | "h3";
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  id?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLHeadingElement>(null);
  const show = useRevealTrigger(ref, 0.25);
  const Tag = as === "h1" ? motion.h1 : as === "h3" ? motion.h3 : motion.h2;

  return (
    <Tag
      ref={ref}
      id={id}
      className={className}
      style={style}
      initial={reduce ? false : { opacity: 0, filter: "blur(18px)", y: 20 }}
      animate={show ? { opacity: 1, filter: "blur(0px)", y: 0 } : undefined}
      // `useReducedMotion` resolves to null on the first render, so the blur
      // initial state can still be committed before it reports true. Zeroing
      // the duration makes that snap to the final state rather than animate.
      transition={reduce ? { duration: 0 } : { duration: 1.1, delay, ease: EASE }}
    >
      {children}
    </Tag>
  );
}

/** Full-screen brand preloader shown for ~1s on first paint.
 *  The click-through wrapper lives OUTSIDE AnimatePresence on purpose:
 *  AnimatePresence re-renders the element it captured before `done` flipped,
 *  so a class keyed on `done` would never reach the exiting copy. Keeping it
 *  on a live wrapper means a stalled exit can never swallow clicks. */
function Preloader({ done }: { done: boolean }) {
  const reduce = useReducedMotion();
  return (
    <div className={`fixed inset-0 z-[100] ${done ? "pointer-events-none" : ""}`}>
      <AnimatePresence>
        {!done && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            style={{ background: "linear-gradient(150deg, #02086a 0%, #0b1f3a 100%)" }}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.5, ease: EASE }}
          >
            <div className="flex flex-col items-center gap-6">
              <motion.img
                src={imgFooterLogo}
                alt="Athos Trading Group"
                className="w-[130px] object-contain"
                initial={reduce ? false : { opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: EASE }}
              />
              <div
                className="atg-spin w-8 h-8 rounded-full"
                style={{
                  border: "2px solid rgba(255,255,255,0.15)",
                  borderTopColor: "#00aeee",
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SectionLabel({ text, dark = false }: { text: string; dark?: boolean }) {
  return (
    <p
      className={`text-[13px] font-semibold uppercase tracking-widest font-[family-name:var(--font-open-sans)] ${dark ? "text-white" : "text-black"}`}
      style={{ fontFamily: "'Open Sans', sans-serif" }}
    >
      {text}
    </p>
  );
}

/** Primary CTA — opens the contact dialog unless an onClick is supplied. */
function GoldButton({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick?: () => void;
}) {
  const openContact = useContactModal();
  return (
    <button
      type="button"
      onClick={onClick ?? openContact}
      className="atg-shine atg-focus relative overflow-hidden px-8 py-3 rounded-full text-white text-sm font-semibold whitespace-nowrap
                 transition-all duration-300 ease-out will-change-transform
                 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_-8px_rgba(200,169,106,0.75)]
                 active:translate-y-0 active:scale-[0.98]"
      style={{ background: "#c8a96a", fontFamily: "'Raleway', sans-serif" }}
    >
      <span className="relative z-10">{children}</span>
    </button>
  );
}

/** Secondary CTA — also opens the contact dialog unless an onClick is given. */
function WhiteButton({
  children,
  dark = false,
  onClick,
}: {
  children: React.ReactNode;
  dark?: boolean;
  onClick?: () => void;
}) {
  const openContact = useContactModal();
  return (
    <button
      type="button"
      onClick={onClick ?? openContact}
      className={`atg-shine atg-focus relative overflow-hidden px-8 py-3 rounded-full text-sm font-semibold whitespace-nowrap
                  transition-all duration-300 ease-out will-change-transform
                  hover:-translate-y-0.5 hover:shadow-[0_10px_28px_-8px_rgba(0,174,238,0.65)]
                  active:translate-y-0 active:scale-[0.98]
                  ${dark ? "bg-white text-[#202151]" : "bg-white text-black"}`}
      style={{ fontFamily: "'Raleway', sans-serif" }}
    >
      <span className="relative z-10">{children}</span>
    </button>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
// Nav label → the section id it scrolls to. Kept next to the sections that
// carry the matching `data-section` id so the two stay in sync.
const NAV_LINKS = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Core Activities", id: "core-activities" },
  { label: "Partnership Network", id: "partnership-network" },
  { label: "Our Approach", id: "how-we-work" },
  { label: "Contact", id: "contact" },
] as const;

/** Highlights whichever section currently occupies the top of the viewport. */
function useActiveSection() {
  const [active, setActive] = useState<string>(NAV_LINKS[0].id);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the entry closest to the top of the viewport that is visible.
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      // Band just under the navbar — a section is "active" while it crosses it.
      { rootMargin: "-88px 0px -55% 0px", threshold: 0 },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return active;
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();

  const reduce = useReducedMotion();

  return (
    <header className="bg-white sticky top-0 z-50 border-b border-transparent backdrop-blur-md bg-white/90">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 flex items-center justify-between h-[80px]">
        {/* Logo */}
        <motion.div
          className="h-[48px] w-[110px] shrink-0"
          initial={reduce ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <img src={imgLogo} alt="Athos Trading Group" className="h-full w-full object-contain" />
        </motion.div>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((l, i) => {
            const isActive = active === l.id;
            return (
              <motion.a
                key={l.id}
                href={`#${l.id}`}
                aria-current={isActive ? "true" : undefined}
                className={`atg-underline atg-focus relative rounded-sm text-sm font-medium transition-colors duration-300
                            ${isActive ? "text-[#02086a] font-semibold" : "text-[#0b1f3a] hover:text-[#02086a]"}`}
                style={{ fontFamily: "'Raleway', sans-serif" }}
                initial={reduce ? false : { opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.06 * i, ease: EASE }}
              >
                {l.label}
                {/* Active indicator — slides between links via a shared layoutId */}
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full"
                    style={{ background: "linear-gradient(90deg, #02086a, #00aeee)" }}
                    transition={{ duration: reduce ? 0 : 0.4, ease: EASE }}
                  />
                )}
              </motion.a>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <motion.div
          className="hidden lg:block"
          initial={reduce ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35, ease: EASE }}
        >
          <GoldButton>Get in Touch</GoldButton>
        </motion.div>

        {/* Mobile hamburger */}
        <button
          className="atg-focus lg:hidden text-[#0b1f3a] p-2 rounded-md transition-transform duration-200 active:scale-90"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <motion.span
            key={open ? "close" : "open"}
            initial={reduce ? false : { rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="block"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </motion.span>
        </button>
      </div>

      {/* Mobile menu — slide + fade */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.35, ease: EASE }}
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              {NAV_LINKS.map((l, i) => {
                const isActive = active === l.id;
                return (
                  <motion.a
                    key={l.id}
                    href={`#${l.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`atg-focus rounded-sm text-base py-2 border-b border-gray-100 transition-colors duration-200
                                ${isActive
                                  ? "text-[#02086a] font-semibold border-l-[3px] border-l-[#00aeee] pl-3"
                                  : "text-[#0b1f3a] font-medium hover:text-[#02086a]"}`}
                    style={{ fontFamily: "'Raleway', sans-serif" }}
                    onClick={() => setOpen(false)}
                    initial={reduce ? false : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.05 * i, ease: EASE }}
                  >
                    {l.label}
                  </motion.a>
                );
              })}
              <div className="pt-2">
                <GoldButton>Get in Touch</GoldButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  // Cursor-follow parallax — spring-smoothed so it never feels twitchy.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 60, damping: 20, mass: 0.6 });

  // Background drifts a little further than the glow for a layered feel.
  const bgX = useTransform(sx, [-0.5, 0.5], [-14, 14]);
  const bgY = useTransform(sy, [-0.5, 0.5], [-10, 10]);
  const glowX = useTransform(sx, [-0.5, 0.5], [26, -26]);
  const glowY = useTransform(sy, [-0.5, 0.5], [18, -18]);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }

  function handleMouseLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <div className="px-3 sm:px-5 lg:px-6 pb-0">
      <section
        id="home"
        data-section
        ref={sectionRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative min-h-[600px] sm:min-h-[520px] lg:min-h-0 lg:h-[calc(100vh-80px)] overflow-hidden flex flex-col rounded-[20px] sm:rounded-[30px] lg:rounded-[43px]"
      >
        {/* Background — slight parallax drift + slow entrance zoom */}
        <motion.img
          src={imgHeroRef}
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-center will-change-transform"
          style={{ x: bgX, y: bgY, scale: 1.06 }}
          initial={reduce ? false : { scale: 1.16, opacity: 0 }}
          animate={{ scale: 1.06, opacity: 1 }}
          transition={{ duration: 1.4, ease: EASE }}
        />

        {/* Bottom fade overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, rgba(5,10,40,0.72) 0%, rgba(5,10,40,0.35) 45%, rgba(5,10,40,0.10) 100%)",
          }}
        />

        {/* Floating decorative orbs — follow the cursor faintly */}
        <motion.div
          className="atg-float absolute top-[12%] right-[14%] w-[260px] h-[260px] rounded-full pointer-events-none blur-[2px]"
          style={{
            x: glowX,
            y: glowY,
            background: "radial-gradient(circle, rgba(0,174,238,0.28), transparent 68%)",
          }}
        />
        <motion.div
          className="atg-float-slow absolute bottom-[18%] right-[32%] w-[180px] h-[180px] rounded-full pointer-events-none blur-[2px]"
          style={{
            x: glowY,
            y: glowX,
            background: "radial-gradient(circle, rgba(255,255,255,0.14), transparent 70%)",
          }}
        />

        {/* Content distributed top → bottom */}
        <div className="relative z-10 flex-1 flex flex-col justify-between px-6 sm:px-10 lg:px-14 pt-9 sm:pt-12 lg:pt-14 pb-9 sm:pb-12 lg:pb-14">

          {/* Headline near the top — soft pulsing glow behind it */}
          <div className="relative max-w-[440px] lg:max-w-[720px]">
            <div
              className="atg-glow-pulse absolute -inset-x-8 -inset-y-6 pointer-events-none blur-[42px] -z-10"
              style={{
                background:
                  "radial-gradient(60% 60% at 25% 45%, rgba(0,174,238,0.5), transparent 72%)",
              }}
            />
            <BlurHeading
              as="h1"
              delay={0.15}
              className="relative text-white text-[30px] sm:text-[44px] lg:text-[54px] font-medium leading-[1.12]"
              style={{
                fontFamily: "'Raleway', sans-serif",
                letterSpacing: "-0.015em",
                textShadow: "0 0 38px rgba(0,174,238,0.35)",
              }}
            >
              International Trade &amp; Strategic Partnerships
            </BlurHeading>
          </div>

          {/* Bottom block: divider + subtitle + button */}
          <motion.div
            initial={reduce ? false : "hidden"}
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 0.45 } } }}
          >
            <motion.div
              className="mb-5 w-full h-px bg-white/30 origin-left"
              variants={{ hidden: { scaleX: 0, opacity: 0 }, show: { scaleX: 1, opacity: 1, transition: { duration: 0.8, ease: EASE } } }}
            />
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 sm:gap-10">
              <motion.p
                className="text-white/85 text-[13px] sm:text-[15px] leading-relaxed max-w-[950px]"
                style={{ fontFamily: "'Open Sans', sans-serif" }}
                variants={staggerItem}
              >
                Athos Trading Group (ATG) is an international trading and services organisation supporting partnerships across healthcare supply, technology services and global trade. Through a network of partners across the Middle East, Europe, Africa, Asia and USA. Athos connects organisations seeking reliable collaboration, market development and project support.
              </motion.p>

              <motion.div className="shrink-0" variants={staggerItem}>
                <WhiteButton dark>Explore Partnerships</WhiteButton>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </section>
    </div>
  );
}

// ─── Scroll-reveal text (gray → navy, word by word) ───────────────────────────
function RevealWord({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const color = useTransform(progress, range, ["#c4c4c4", "#0b1f3a"]);
  return (
    <motion.span style={{ color }} className="transition-colors mr-[0.27em]">
      {children}
    </motion.span>
  );
}

function ScrollReveal({
  text,
  className = "",
  style,
}: {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "start 0.35"],
  });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className} style={style}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        return (
          <RevealWord key={i} progress={scrollYProgress} range={[start, end]}>
            {word}
          </RevealWord>
        );
      })}
    </p>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────
function About() {
  const stats = [
    { value: "5+", label: "Regions" },
    { value: "4", label: "Core Sectors" },
    { value: "20+", label: "Years Experience" },
    { value: "3", label: "Continents Served" },
  ];

  return (
    <section id="about" data-section className="bg-white py-16 lg:py-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">

        {/* Text left, image right */}
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center">

          {/* Left: label → heading → subhead → description */}
          <Reveal className="lg:w-[55%]">
            <SectionLabel text="About Athos Trading Group" />
            <BlurHeading
              className="atg-gradient-animate mt-4 text-[28px] sm:text-[32px] lg:text-[35px] font-medium leading-[1.3] bg-clip-text text-transparent"
              style={{
                fontFamily: "'Raleway', sans-serif",
                // Three stops (A→B→A) so the 200%-wide gradient loops without
                // a visible jump when the animation wraps.
                backgroundImage: "linear-gradient(90deg, #02086a, #00aeee, #02086a)",
              }}
            >
              Connecting Innovation with Global Opportunity
            </BlurHeading>
            <p
              className="mt-5 pl-5 border-l-[3px] text-[16px] sm:text-[17px] leading-[1.65] font-semibold text-[#02086a]"
              style={{ fontFamily: "'Open Sans', sans-serif", borderColor: "#00aeee" }}
            >
              We build strategic partnerships, unlock international markets and accelerate commercial growth across industries.
            </p>

            {/* Description — animated gray → navy reveal on scroll */}
            <div className="mt-6">
              <ScrollReveal
                text="Athos Trading Group supports organisations looking to develop opportunities across international markets. The group works with manufacturers, service providers and institutional partners to facilitate collaboration, coordinate projects and support business development across healthcare, technology and trade sectors. Athos focuses on building strong professional relationships and delivering practical solutions for partners operating across multiple regions."
                className="text-[15px] sm:text-[16px] leading-[1.75] flex flex-wrap"
                style={{ fontFamily: "'Open Sans', sans-serif" }}
              />
            </div>
          </Reveal>

          {/* Right: image — deliberately plain: no frame, shadow, hover or
              scroll animation. Kept as a bare image on purpose. */}
          <div className="w-full lg:w-[45%]">
            <div className="relative h-[280px] sm:h-[360px] lg:h-[440px]">
              <img
                src={imgAboutUs}
                alt="Athos Trading Group's global reach"
                loading="lazy"
                // `contain`, not `cover`: this is an illustration, not a photo.
                // Cover clipped 13% of it on mobile and cut the globe off. The
                // artwork sits on white like the section, so the letterboxing
                // contain introduces is invisible.
                className="absolute inset-0 w-full h-full object-contain"
              />
            </div>
          </div>

        </div>

        {/* Stats hidden */}

      </div>
    </section>
  );
}

// ─── Core Activities ──────────────────────────────────────────────────────────
function CoreActivities() {
  const cards = [
    {
      img: imgSectorHealthcare,
      label: "Healthcare Partnerships",
      hover: {
        title: "Healthcare Partnerships",
        desc: "Athos Trading Group supports healthcare initiatives by working with manufacturers, distributors and institutional partners involved in medical supply and healthcare projects.",
      },
    },
    {
      img: imgSectorTechnology,
      label: "Technology Services",
      hover: {
        title: "Technology Services",
        desc: "Athos Trading Group supports organisations requiring technology expertise and project coordination across software development, networking and digital infrastructure and resources.",
        bulletPrefix: "Technology services may include:",
        bullets: [
          "Software and application development",
          "Web platform development",
          "IT infrastructure and networking services",
          "Technical project coordination",
          "Remote technical support",
        ],
      },
    },
    {
      img: imgSectorTrade,
      label: "International Trade",
      hover: {
        title: "International Trade",
        desc: "Athos Trading Group facilitates commercial relationships across selected consumer and specialty product sectors and Infrastructure projects, supporting market entry and commercial growth in international markets.",
      },
    },
    {
      img: imgSectorPartnership,
      label: "Partnership Network",
      hover: {
        title: "Partnership Network",
        desc: "Athos Trading Group collaborates with a network of partners across healthcare supply, technology services, international trade and market development initiatives.",
        subDesc: "Through these collaborations, Athos supports project coordination and crossborder commercial relationships for organisations seeking reliable international partners.",
      },
    },
  ];

  const [flippedCard, setFlippedCard] = useState<number | null>(null);
  const isTouch = useRef(false);

  function onTouchStart() { isTouch.current = true; }
  function onMouseEnter(i: number) { if (!isTouch.current) setFlippedCard(i); }
  function onMouseLeave() { if (!isTouch.current) setFlippedCard(null); }
  function onCardClick(i: number) {
    if (isTouch.current) setFlippedCard(prev => (prev === i ? null : i));
    isTouch.current = false;
  }

  return (
    <section id="core-activities" data-section className="bg-white py-16 lg:py-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        {/* Header */}
        <Reveal className="text-center mb-10">
          <SectionLabel text="Core Activities" />
          <BlurHeading
            // Single line only from 1100px up, where the 40px text (~931px)
            // clears the container with room to spare. Below that it wraps:
            // at `lg` the margin is only ~14px, and at mobile widths nowrap
            // forced ~650px of text into a 343px box, which put the whole
            // document into horizontal scroll.
            className="atg-gradient-animate mt-3 text-[28px] sm:text-[34px] lg:text-[40px] font-medium leading-[1.2] bg-clip-text text-transparent min-[1100px]:whitespace-nowrap"
            style={{
              fontFamily: "'Raleway', sans-serif",
              backgroundImage: "linear-gradient(90deg, #02086a, #00aeee, #02086a)",
              letterSpacing: "-0.01em",
            }}
          >
            Building Strong Partnerships Across Global Sectors
          </BlurHeading>
          <p
            className="mt-4 text-[15px] sm:text-[16px] leading-[1.7] text-[#555]"
            style={{ fontFamily: "'Open Sans', sans-serif" }}
          >
            ATG operates across four specialist sectors, connecting manufacturers, distributors and institutional partners with market access, project coordination and commercial support.
          </p>
        </Reveal>

        {/* Cards grid */}
        <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5" gap={0.12}>
          {cards.map((c, i) => (
            <motion.div
              key={i}
              variants={staggerItem}
              className="relative h-[400px] sm:h-[340px] lg:h-[447px] cursor-pointer"
              style={{ perspective: "1200px" }}
              onTouchStart={onTouchStart}
              onMouseEnter={() => onMouseEnter(i)}
              onMouseLeave={onMouseLeave}
              onClick={() => onCardClick(i)}
            >
              {/* Flip container */}
              <div
                className="relative w-full h-full transition-transform duration-700 ease-in-out"
                style={{
                  transformStyle: "preserve-3d",
                  transform: flippedCard === i ? "rotateY(180deg)" : "rotateY(0deg)",
                }}
              >

                {/* ── FRONT ── */}
                <div
                  className="absolute inset-0 rounded-[20px] overflow-hidden"
                  style={{ backfaceVisibility: "hidden" }}
                >
                  <img
                    src={c.img}
                    alt={c.label}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  {/* Bottom label bar */}
                  <div className="absolute bottom-0 left-0 right-0 h-[90px] backdrop-blur-[9px] bg-black/30 flex items-center justify-center">
                    <p
                      className="text-white text-[18px] sm:text-[20px] font-normal text-center px-4"
                      style={{ fontFamily: "'Open Sans', sans-serif" }}
                    >
                      {c.label}
                    </p>
                  </div>
                  {/* Arrow */}
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white flex items-center justify-center">
                    <ArrowRight size={18} className="text-black" />
                  </div>
                </div>

                {/* ── BACK — blue glass blur ── */}
                <div
                  className="absolute inset-0 rounded-[20px] overflow-hidden flex flex-col"
                  style={{
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                >
                  {/* Blurred image underneath */}
                  <img
                    src={c.img}
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover scale-110"
                    style={{ filter: "blur(6px)", opacity: 0.35 }}
                  />
                  {/* Blue glass overlay */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background: "rgba(2, 12, 90, 0.72)",
                      backdropFilter: "blur(18px)",
                      WebkitBackdropFilter: "blur(18px)",
                      borderRadius: "20px",
                      border: "1px solid rgba(255,255,255,0.15)",
                    }}
                  />
                  {/* Content */}
                  <div className="relative z-10 flex flex-col h-full overflow-y-auto p-5 lg:p-6">
                    <h3
                      className="text-white text-[17px] sm:text-[18px] font-semibold mb-3 leading-snug"
                      style={{ fontFamily: "'Raleway', sans-serif" }}
                    >
                      {c.hover.title}
                    </h3>
                    <p
                      className="text-white/90 text-[13px] sm:text-[13.5px] leading-[1.65]"
                      style={{ fontFamily: "'Open Sans', sans-serif" }}
                    >
                      {c.hover.desc}
                    </p>
                    {"subDesc" in c.hover && (
                      <p
                        className="text-white/90 text-[13px] sm:text-[13.5px] leading-[1.65] mt-3"
                        style={{ fontFamily: "'Open Sans', sans-serif" }}
                      >
                        {c.hover.subDesc}
                      </p>
                    )}
                    {"bulletPrefix" in c.hover && (
                      <p
                        className="text-white/90 text-[13px] sm:text-[13.5px] leading-[1.65] mt-3 font-semibold"
                        style={{ fontFamily: "'Open Sans', sans-serif" }}
                      >
                        {c.hover.bulletPrefix}
                      </p>
                    )}
                    {"bullets" in c.hover && (
                      <ul className="mt-2 space-y-1.5">
                        {(c.hover.bullets as string[]).map((b, j) => (
                          <li
                            key={j}
                            className="text-white/90 text-[12.5px] sm:text-[13px] leading-snug flex items-start gap-2"
                            style={{ fontFamily: "'Open Sans', sans-serif" }}
                          >
                            <span className="mt-[5px] w-1.5 h-1.5 rounded-full bg-[#00aeee] shrink-0" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

// ─── Our Sectors ──────────────────────────────────────────────────────────────
function OurSectors() {
  const [activeIndex, setActiveIndex] = useState(0);

  const sectors = [
    {
      num: "01",
      title: "Medical, Veterinary & Dental",
      desc: "ATG supports healthcare initiatives by working with manufacturers, distributors and institutional partners involved in medical supply and healthcare projects across global markets.",
      img: imgSectorMedical,
    },
    {
      num: "02",
      title: "Ultra-Tech Infection Control",
      desc: "Supporting organisations requiring advanced infection control solutions across healthcare, hospitality and public spaces — from UV technology to antimicrobial products.",
      img: imgCard2,
    },
    {
      num: "03",
      title: "High-Tech Sportswear",
      desc: "ATG partners with advanced sportswear manufacturers combining performance fabrics, sustainable materials and patented technologies for global distribution.",
      img: imgCard1,
    },
    {
      num: "04",
      title: "Nano & Green Technology",
      desc: "Supporting the development and distribution of advanced nanotechnology and sustainable agricultural solutions across international markets.",
      img: imgCard4,
    },
  ];

  const active = sectors[activeIndex];

  // Track the vertical centre of the active row so the floating image follows it
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const [imgY, setImgY] = useState(0);
  useLayoutEffect(() => {
    const el = rowRefs.current[activeIndex];
    const cont = containerRef.current;
    if (el && cont) {
      const center = el.offsetTop + el.offsetHeight / 2;
      const half = 220; // ~ half the image card height — keeps it fully visible
      const clamped = Math.min(Math.max(center, half), cont.offsetHeight - half);
      setImgY(clamped);
    }
  }, [activeIndex]);

  return (
    <section className="bg-[#0b1f3a] py-16 lg:py-20 overflow-hidden">
      {/* Header */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <SectionLabel text="What We Do" dark />
          <BlurHeading
            className="atg-gradient-animate mt-3 text-[28px] sm:text-[36px] lg:text-[45px] font-medium leading-[1.2] bg-clip-text text-transparent"
            style={{
              fontFamily: "'Raleway', sans-serif",
              backgroundImage: "linear-gradient(90deg, #ffffff, #c8a96a, #ffffff)",
            }}
          >
            Our Sectors
          </BlurHeading>
          <p
            className="mt-4 text-white/70 text-sm leading-relaxed max-w-[680px] mx-auto"
            style={{ fontFamily: "'Open Sans', sans-serif" }}
          >
            ATG operates across four specialist sectors, connecting manufacturers, distributors and institutional partners with market access, project coordination and commercial support.
          </p>
        </div>
      </div>

      {/* Rows (full-bleed active band) + floating image popup */}
      <div className="relative" ref={containerRef}>
        {/* Full-width sector rows */}
        {sectors.map((s, i) => {
          const isActive = activeIndex === i;
          const showDivider = i > 0 && activeIndex !== i && activeIndex !== i - 1;
          return (
            <div
              key={i}
              ref={(el) => (rowRefs.current[i] = el)}
              className={`w-full cursor-default transition-colors duration-300 ${
                isActive ? "bg-[#fff3d9]" : "hover:bg-white/[0.04]"
              }`}
              onMouseEnter={() => setActiveIndex(i)}
            >
              <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
                {showDivider && <div className="h-px w-full bg-white/15" />}
                <div className="py-8 flex gap-6 sm:gap-10 items-start lg:pr-[420px]">
                  {/* Number column */}
                  <div className="flex flex-col min-w-[70px] sm:min-w-[90px] shrink-0">
                    <span
                      className={`text-[12px] sm:text-[14px] transition-colors duration-300 ${
                        isActive ? "text-black/40" : "text-white/30"
                      }`}
                      style={{ fontFamily: "'Open Sans', sans-serif" }}
                    >
                      Sector
                    </span>
                    <span
                      className={`text-[52px] sm:text-[68px] lg:text-[72px] font-normal leading-none transition-colors duration-300 ${
                        isActive ? "text-[#0b1f3a]" : "text-white"
                      }`}
                      style={{ fontFamily: "'Open Sans', sans-serif" }}
                    >
                      {s.num}
                    </span>
                  </div>

                  {/* Title + description */}
                  <div className="flex-1 min-w-0">
                    <h3
                      className={`text-[20px] sm:text-[24px] lg:text-[26px] font-normal leading-[1.3] transition-colors duration-300 ${
                        isActive ? "text-[#0b1f3a]" : "text-white"
                      }`}
                      style={{ fontFamily: "'Open Sans', sans-serif" }}
                    >
                      {s.title}
                    </h3>
                    <p
                      className={`mt-3 text-sm lg:text-[16px] leading-relaxed lg:leading-[1.6] max-w-[540px] transition-colors duration-300 ${
                        isActive ? "text-black/60" : "text-white/60"
                      }`}
                      style={{ fontFamily: "'Open Sans', sans-serif" }}
                    >
                      {s.desc}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Floating image popup — follows & centres on the active row */}
        <div className="hidden lg:block pointer-events-none absolute inset-0 z-30">
          <div className="max-w-[1280px] mx-auto px-8 h-full relative">
            <motion.div
              className="absolute right-8 -translate-y-1/2 w-[340px] pointer-events-auto"
              animate={{ top: imgY }}
              transition={{ type: "spring", stiffness: 130, damping: 22 }}
            >
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="relative rounded-[24px] overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.6)] ring-1 ring-white/10"
              >
                <img
                  src={active.img}
                  alt={active.title}
                  className="w-full h-[420px] object-cover"
                />
                {/* Full-width Know More button */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <button
                    className="w-full bg-white text-black text-sm font-semibold rounded-full py-3.5 transition-colors duration-300 hover:bg-[#c8a96a] hover:text-white"
                    style={{ fontFamily: "'Open Sans', sans-serif" }}
                  >
                    Know More
                  </button>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Why Choose Athos ─────────────────────────────────────────────────────────
function WhyAthosCard({
  img,
  title,
  desc,
  className = "",
}: {
  img: string;
  title: string;
  desc: string;
  className?: string;
}) {
  return (
    <div
      className={`group relative rounded-[20px] overflow-hidden bg-[#e8f1fb] border border-[#d6e3f2]
                  shadow-[0_2px_16px_-8px_rgba(2,8,106,0.15)] will-change-transform
                  transition-all duration-500 ease-out
                  hover:scale-[1.02] hover:border-[#00aeee]/60
                  hover:shadow-[0_20px_50px_-18px_rgba(0,174,238,0.55)] ${className}`}
    >
      <img
        src={img}
        alt={title}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
      />
      {/* Bottom fade for text legibility */}
      <div
        className="absolute inset-x-0 bottom-0 h-2/3 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, rgba(255,255,255,0.97) 0%, rgba(255,255,255,0.9) 28%, rgba(255,255,255,0) 100%)",
        }}
      />
      {/* Text */}
      <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-6">
        <h3
          className="text-[#02086a] text-[15px] sm:text-[16px] lg:text-[18px] font-semibold leading-tight"
          style={{ fontFamily: "'Raleway', sans-serif" }}
        >
          {title}
        </h3>
        <p
          className="mt-1.5 text-[#2c2c2c]/70 text-[11.5px] lg:text-[12px] leading-relaxed max-w-[340px]"
          style={{ fontFamily: "'Open Sans', sans-serif" }}
        >
          {desc}
        </p>
      </div>
    </div>
  );
}

function WhyAthos() {
  const networkDesc =
    "A connected network of suppliers, distributors and institutions across five regions, giving partners reliable reach into markets that are hard to enter alone.";
  const partnershipsDesc =
    "We connect innovative products with trusted partners and tailored strategies to help businesses expand globally and succeed internationally.";

  // The dedicated PartnershipNetwork section is disabled, so the nav's
  // "Partnership Network" link targets this one — it carries the global
  // network / strategic partnership content.
  return (
    <section id="partnership-network" data-section className="bg-white py-16 lg:py-20">
      <div className="max-w-[1080px] mx-auto px-4 sm:px-8">
        {/* Header */}
        <Reveal className="text-center mb-12">
          <SectionLabel text="Partnership Network" />
          <BlurHeading
            className="atg-gradient-animate mt-3 text-[28px] sm:text-[34px] lg:text-[40px] font-medium leading-[1.3] bg-clip-text text-transparent"
            style={{
              fontFamily: "'Raleway', sans-serif",
              backgroundImage: "linear-gradient(90deg, #02086a, #00aeee, #02086a)",
            }}
          >
            Why Choose Athos Trading Group
          </BlurHeading>
          <p
            className="mt-4 text-[#2c2c2c] text-sm leading-relaxed max-w-[840px] mx-auto"
            style={{ fontFamily: "'Open Sans', sans-serif" }}
          >
            Athos Trading Group supports organisations with reliable partnerships, global market access and practical solutions across healthcare, technology, Infrastructure projects and international trade.
          </p>
        </Reveal>

        {/* 2-card grid */}
        <Stagger className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6" gap={0.15}>
          <motion.div variants={staggerItem}>
            <WhyAthosCard
              img={imgWhyNetwork}
              title="Strong Global Network"
              desc={networkDesc}
              className="min-h-[340px] lg:min-h-[500px]"
            />
          </motion.div>
          <motion.div variants={staggerItem}>
            <WhyAthosCard
              img={imgWhyPartnerships}
              title="Strategic Partnerships"
              desc={partnershipsDesc}
              className="min-h-[340px] lg:min-h-[500px]"
            />
          </motion.div>
        </Stagger>

      </div>
    </section>
  );
}

// ─── How We Work ──────────────────────────────────────────────────────────────
function HowWeWork() {
  const steps = [
    {
      num: "01", icon: Search,
      title: "Discovery",
      desc: "Understand goals, target markets and requirements.",
      accent: "#00aeee",
    },
    {
      num: "02", icon: Users,
      title: "Partner Matching",
      desc: "Identify the right manufacturers, distributors or institutions.",
      accent: "#00aeee",
    },
    {
      num: "03", icon: ShieldCheck,
      title: "Compliance & Due Diligence",
      desc: "Verify standards, licensing and documentation.",
      accent: "#00aeee",
    },
    {
      num: "04", icon: Truck,
      title: "Coordination",
      desc: "Manage sourcing, logistics and cross-border movement.",
      accent: "#00aeee",
    },
    {
      num: "05", icon: HeartHandshake,
      title: "Ongoing Support",
      desc: "Maintain the relationship and support future growth.",
      accent: "#00aeee",
    },
  ];

  return (
    <section
      id="how-we-work"
      data-section
      className="py-16 lg:py-24 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #02086a 0%, #041a7a 50%, #061f94 100%)" }}
    >
      {/* Decorative blurred orbs — gently floating */}
      <div className="atg-float absolute top-[-80px] left-[-80px] w-[320px] h-[320px] rounded-full opacity-20 pointer-events-none"
        style={{ background: "radial-gradient(circle, #00aeee, transparent 70%)" }} />
      <div className="atg-float-slow absolute bottom-[-60px] right-[-60px] w-[280px] h-[280px] rounded-full opacity-15 pointer-events-none"
        style={{ background: "radial-gradient(circle, #00aeee, transparent 70%)" }} />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 relative z-10">

        {/* Header */}
        <Reveal className="text-center mb-14 lg:mb-20">
          <span
            className="inline-block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#00aeee] mb-3"
            style={{ fontFamily: "'Open Sans', sans-serif" }}
          >
            How We Work
          </span>
          <BlurHeading
            className="text-[28px] sm:text-[34px] lg:text-[42px] font-medium leading-[1.25] text-white"
            style={{
              fontFamily: "'Raleway', sans-serif",
              letterSpacing: "-0.01em",
              textShadow: "0 0 34px rgba(0,174,238,0.3)",
            }}
          >
            A Clear Path From First Contact to Delivery
          </BlurHeading>
        </Reveal>

        {/* Cards grid */}
        <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-3" gap={0.1}>
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={i}
                variants={staggerItem}
                className="group relative rounded-2xl p-6 flex flex-col gap-4 will-change-transform
                           transition-all duration-400 ease-out
                           hover:-translate-y-2 hover:scale-[1.03]
                           hover:border-[#00aeee]/50
                           hover:shadow-[0_18px_44px_-16px_rgba(0,174,238,0.6)]"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                }}
              >
                {/* Step number — top right */}
                <span
                  className="absolute top-4 right-5 text-[11px] font-bold tracking-widest opacity-40 text-white"
                  style={{ fontFamily: "'Raleway', sans-serif" }}
                >
                  {s.num}
                </span>

                {/* Icon circle */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `linear-gradient(135deg, ${s.accent}55, ${s.accent}22)`, border: `1px solid ${s.accent}66` }}
                >
                  <Icon size={22} color={s.accent} strokeWidth={1.8} />
                </div>

                {/* Text */}
                <div>
                  <h3
                    className="text-white text-[15px] font-semibold mb-2 leading-snug"
                    style={{ fontFamily: "'Raleway', sans-serif" }}
                  >
                    {s.title}
                  </h3>
                  <p
                    className="text-white/60 text-[13px] leading-[1.65]"
                    style={{ fontFamily: "'Open Sans', sans-serif" }}
                  >
                    {s.desc}
                  </p>
                </div>

                {/* Bottom accent line — grows on hover */}
                <div
                  className="absolute bottom-0 left-6 right-6 h-[2px] rounded-full origin-left scale-x-0 opacity-0
                             transition-all duration-500 ease-out group-hover:scale-x-100 group-hover:opacity-100"
                  style={{ background: `linear-gradient(90deg, ${s.accent}, transparent)` }}
                />

              </motion.div>
            );
          })}
        </Stagger>

      </div>
    </section>
  );
}

// ─── Partnership Network ───────────────────────────────────────────────────────
function RegionCard({ r }: { r: { flag: string; region: string; type: string } }) {
  return (
    <div className="h-full bg-white/22 border border-white rounded-[11px] p-4 flex flex-col gap-3">
      <div className="w-[52px] h-[32px] rounded-[3px] overflow-hidden">
        <img src={r.flag} alt={r.region} className="w-full h-full object-cover" />
      </div>
      <p
        className="text-white text-[13px] font-semibold leading-tight"
        style={{ fontFamily: "'Open Sans', sans-serif" }}
      >
        {r.region}
      </p>
      <p
        className="text-white/70 text-[11px] leading-tight"
        style={{ fontFamily: "'Open Sans', sans-serif" }}
      >
        {r.type}
      </p>
    </div>
  );
}

function PartnershipNetwork() {
  const regions = [
    { flag: imgFlag1, region: "Middle East", type: "Healthcare & Trade Partnerships" },
    { flag: imgFlag2, region: "Middle East", type: "Healthcare & Trade Partnerships" },
    { flag: imgFlag3, region: "Middle East", type: "Healthcare & Trade Partnerships" },
    { flag: imgFlag4, region: "Middle East", type: "Healthcare & Trade Partnerships" },
    { flag: imgFlag5, region: "Middle East", type: "Healthcare & Trade Partnerships" },
  ];

  // Looping autoplay carousel (mobile only)
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });
  useEffect(() => {
    if (!emblaApi) return;
    const id = setInterval(() => emblaApi.scrollNext(), 2500);
    return () => clearInterval(id);
  }, [emblaApi]);

  return (
    <section className="relative py-16 lg:py-24 overflow-hidden">
      {/* Background */}
      <img src={imgPartnerBg} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-black/27" />

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <SectionLabel text="Partnership Network" dark />
          <BlurHeading
            className="mt-3 text-[28px] sm:text-[34px] lg:text-[40px] font-medium leading-[1.3] text-white"
            style={{ fontFamily: "'Raleway', sans-serif" }}
          >
            A Global Network Built on Trusted Partnerships
          </BlurHeading>
          <p
            className="mt-4 text-white/80 text-sm leading-relaxed max-w-[660px] mx-auto"
            style={{ fontFamily: "'Open Sans', sans-serif" }}
          >
            Athos Trading Group collaborates with a network of partners across healthcare supply, technology services and international trade.
          </p>
        </div>

        {/* Region cards — looping carousel on mobile, grid on larger screens */}
        <div className="sm:hidden overflow-hidden px-1" ref={emblaRef}>
          <div className="flex py-1">
            {regions.map((r, i) => (
              <div key={i} className="flex-[0_0_100%] min-w-0 px-2">
                <RegionCard r={r} />
              </div>
            ))}
          </div>
        </div>

        <div className="hidden sm:grid grid-cols-3 lg:grid-cols-5 gap-4">
          {regions.map((r, i) => (
            <RegionCard key={i} r={r} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 flex justify-center">
          <GoldButton>Explore Partnerships</GoldButton>
        </div>
      </div>
    </section>
  );
}

// ─── Insights ─────────────────────────────────────────────────────────────────
function Insights() {
  const posts = [
    {
      img: imgInsight1,
      category: "Healthcare Supply",
      date: "Jun 12, 2026",
      title: "Building Resilient Healthcare Supply Partnerships",
      excerpt:
        "How ATG connects manufacturers, distributors and institutions to strengthen medical supply across global markets.",
    },
    {
      img: imgInsight2,
      category: "International Trade",
      date: "Jun 05, 2026",
      title: "Navigating Cross-Border Trade and Logistics",
      excerpt:
        "Practical strategies for expanding into new markets while managing logistics, compliance and commercial risk.",
    },
    {
      img: imgInsight3,
      category: "Technology",
      date: "May 28, 2026",
      title: "The Rise of Nano & Green Technology in Trade",
      excerpt:
        "Sustainable innovation is reshaping global supply chains — here's what it means for forward-looking partners.",
    },
  ];

  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <SectionLabel text="Insights" />
          <BlurHeading
            className="atg-gradient-animate mt-3 text-[28px] sm:text-[34px] lg:text-[40px] font-medium leading-[1.3] bg-clip-text text-transparent"
            style={{
              fontFamily: "'Raleway', sans-serif",
              backgroundImage: "linear-gradient(90deg, #02086a, #00aeee, #02086a)",
            }}
          >
            Insights That Drive Growth
          </BlurHeading>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {posts.map((p, i) => (
            <article
              key={i}
              className="group flex flex-col border border-[#8e8e8e]/30 rounded-[18px] overflow-hidden bg-white hover:shadow-[0_18px_40px_-18px_rgba(2,8,106,0.35)] hover:border-[#00aeee]/50 transition-all duration-300"
            >
              {/* Image with category chip */}
              <div className="relative h-[190px] sm:h-[200px] overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span
                  className="absolute top-4 left-4 px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wide text-[#0b1f3a]"
                  style={{ background: "#c8a96a", fontFamily: "'Open Sans', sans-serif" }}
                >
                  {p.category}
                </span>
              </div>

              {/* Body */}
              <div className="flex flex-col flex-1 p-6">
                {/* Date */}
                <div className="flex items-center gap-2 text-[#818181] text-[12px] mb-3">
                  <Calendar size={14} className="text-[#00aeee]" />
                  <span style={{ fontFamily: "'Open Sans', sans-serif" }}>{p.date}</span>
                </div>

                {/* Title */}
                <h3
                  className="text-[#0b1f3a] font-semibold text-[19px] leading-snug mb-3 group-hover:text-[#02086a] transition-colors"
                  style={{ fontFamily: "'Raleway', sans-serif" }}
                >
                  {p.title}
                </h3>

                {/* Excerpt */}
                <p
                  className="text-black/65 text-[13.5px] leading-relaxed mb-5"
                  style={{ fontFamily: "'Open Sans', sans-serif" }}
                >
                  {p.excerpt}
                </p>

                {/* Read More */}
                <a
                  href="#"
                  className="mt-auto inline-flex items-center gap-2 text-[#02086a] text-[13px] font-semibold group-hover:text-[#00aeee] transition-colors"
                  style={{ fontFamily: "'Open Sans', sans-serif" }}
                >
                  Read More
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* View all */}
        <div className="mt-12 flex justify-center">
          <GoldButton>View All Insights</GoldButton>
        </div>
      </div>
    </section>
  );
}

// ─── Contact modal ────────────────────────────────────────────────────────────
const ContactModalContext = createContext<() => void>(() => {});
const useContactModal = () => useContext(ContactModalContext);

type Fields = {
  name: string;
  email: string;
  company: string;
  interest: string;
  message: string;
};
const EMPTY: Fields = { name: "", email: "", company: "", interest: "", message: "" };

// Mirrors the four Core Activities sectors, plus a general fallback.
const INTEREST_OPTIONS = [
  "Healthcare Partnerships",
  "Technology Services",
  "International Trade",
  "Partnership Network",
  "General enquiry",
];

// Formspree endpoint for the contact form. This ID is public by design — it
// only accepts submissions, and the destination inbox is configured in the
// Formspree dashboard, not here. Override at build time with
// VITE_FORMSPREE_ENDPOINT if the form is ever swapped out.
const FORM_ENDPOINT =
  import.meta.env.VITE_FORMSPREE_ENDPOINT || "https://formspree.io/f/xljrrwne";

function validate(f: Fields) {
  const e: Partial<Record<keyof Fields, string>> = {};
  if (!f.name.trim()) e.name = "Please enter your name.";
  if (!f.email.trim()) e.email = "Please enter your email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim()))
    e.email = "Please enter a valid email address.";
  if (!f.message.trim()) e.message = "Please tell us how we can help.";
  return e;
}

const FIELD_BASE =
  "w-full rounded-xl border bg-white px-4 py-3 text-[14px] text-[#0b1f3a] outline-none " +
  "transition-all duration-300 placeholder:text-[#9aa5b8] " +
  "focus:border-[#00aeee] focus:shadow-[0_0_0_4px_rgba(0,174,238,0.15)]";

function ContactModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const reduce = useReducedMotion();
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);

  const panelRef = useRef<HTMLDivElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);
  // Honeypot — hidden from real users, so anything in it means a bot.
  const honeypotRef = useRef<HTMLInputElement>(null);
  const restoreFocusTo = useRef<HTMLElement | null>(null);

  // Reset back to a blank form whenever the dialog is reopened.
  useEffect(() => {
    if (open) {
      setFields(EMPTY);
      setErrors({});
      setSending(false);
      setSent(false);
      setSendError(null);
      restoreFocusTo.current = document.activeElement as HTMLElement;
      // Wait for the panel to mount before moving focus into it.
      const t = setTimeout(() => firstFieldRef.current?.focus(), 60);
      return () => clearTimeout(t);
    }
    restoreFocusTo.current?.focus?.();
  }, [open]);

  // Lock background scroll while the dialog is up.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // Esc to dismiss, Tab cycles within the dialog.
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  function setField(key: keyof Fields, value: string) {
    setFields((f) => ({ ...f, [key]: value }));
    // Clear a field's error as soon as the user starts correcting it.
    setErrors((e) => (e[key] ? { ...e, [key]: undefined } : e));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length) {
      const firstBad = Object.keys(found)[0];
      panelRef.current
        ?.querySelector<HTMLElement>(`[name="${firstBad}"]`)
        ?.focus();
      return;
    }
    setSending(true);
    setSendError(null);
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...fields,
          // Formspree reads these: _subject sets the email subject line, and
          // _gotcha is its built-in honeypot — filled means the submission is
          // silently discarded.
          _subject: `New enquiry — ${fields.name}${fields.company ? ` (${fields.company})` : ""}`,
          _gotcha: honeypotRef.current?.value ?? "",
        }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as
          | { errors?: Array<{ message?: string }> }
          | null;
        const detail = data?.errors?.map((x) => x.message).filter(Boolean).join(" ");
        throw new Error(detail || "We couldn't send your message.");
      }
      setSent(true);
    } catch (err) {
      setSendError(
        err instanceof Error && err.message
          ? err.message
          : "We couldn't send your message. Please email menaka@athostrades.com directly.",
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.button
            type="button"
            aria-label="Close contact form"
            onClick={onClose}
            className="absolute inset-0 cursor-default"
            style={{ background: "rgba(4,10,44,0.62)", backdropFilter: "blur(6px)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.28, ease: EASE }}
          />

          {/* Panel */}
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
            className="relative w-full max-w-[520px] max-h-[90vh] overflow-y-auto rounded-[22px] bg-white shadow-[0_30px_80px_-24px_rgba(2,8,106,0.55)]"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 26, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: reduce ? 0 : 0.38, ease: EASE }}
          >
            {/* Header */}
            <div
              className="relative px-6 sm:px-8 pt-7 pb-6 rounded-t-[22px]"
              style={{ background: "linear-gradient(135deg, #02086a 0%, #061f94 100%)" }}
            >
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="atg-focus absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center
                           text-white/80 transition-all duration-200 hover:bg-white/15 hover:text-white active:scale-90"
              >
                <X size={18} />
              </button>
              <p
                className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#00aeee]"
                style={{ fontFamily: "'Open Sans', sans-serif" }}
              >
                Get in Touch
              </p>
              <h2
                id="contact-modal-title"
                className="mt-2 text-white text-[22px] sm:text-[25px] font-medium leading-snug pr-8"
                style={{ fontFamily: "'Raleway', sans-serif" }}
              >
                Let's start a conversation
              </h2>
            </div>

            {/* Body */}
            <div className="px-6 sm:px-8 py-7">
              {sent ? (
                <motion.div
                  className="text-center py-6"
                  initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  <div
                    className="mx-auto w-14 h-14 rounded-full flex items-center justify-center mb-4"
                    style={{ background: "linear-gradient(135deg, #00aeee33, #00aeee11)", border: "1px solid #00aeee66" }}
                  >
                    <HeartHandshake size={26} color="#00aeee" strokeWidth={1.8} />
                  </div>
                  <h3
                    className="text-[#02086a] text-[18px] font-semibold"
                    style={{ fontFamily: "'Raleway', sans-serif" }}
                  >
                    Thank you — message received
                  </h3>
                  <p
                    className="mt-2 text-[14px] leading-relaxed text-[#555]"
                    style={{ fontFamily: "'Open Sans', sans-serif" }}
                  >
                    A member of the Athos team will get back to you at{" "}
                    <span className="font-semibold text-[#02086a]">{fields.email}</span> shortly.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="atg-focus mt-6 px-7 py-2.5 rounded-full text-white text-sm font-semibold
                               transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98]"
                    style={{ background: "#c8a96a", fontFamily: "'Raleway', sans-serif" }}
                  >
                    Close
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                  {/* Honeypot: off-screen and hidden from assistive tech, so only bots fill it. */}
                  <input
                    ref={honeypotRef}
                    type="text"
                    name="_gotcha"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="absolute left-[-9999px] h-px w-px opacity-0"
                  />
                  <Field
                    label="Full name"
                    name="name"
                    required
                    inputRef={firstFieldRef}
                    value={fields.name}
                    error={errors.name}
                    onChange={(v) => setField("name", v)}
                    placeholder="Jane Doe"
                  />
                  <Field
                    label="Email address"
                    name="email"
                    type="email"
                    required
                    value={fields.email}
                    error={errors.email}
                    onChange={(v) => setField("email", v)}
                    placeholder="jane@company.com"
                  />
                  <Field
                    label="Company"
                    name="company"
                    value={fields.company}
                    error={errors.company}
                    onChange={(v) => setField("company", v)}
                    placeholder="Company name (optional)"
                  />
                  <Field
                    label="Partnership interest"
                    name="interest"
                    options={INTEREST_OPTIONS}
                    value={fields.interest}
                    error={errors.interest}
                    onChange={(v) => setField("interest", v)}
                    placeholder="Select an area of interest"
                  />
                  <Field
                    label="How can we help?"
                    name="message"
                    textarea
                    required
                    value={fields.message}
                    error={errors.message}
                    onChange={(v) => setField("message", v)}
                    placeholder="Tell us about your project or partnership enquiry…"
                  />

                  {sendError && (
                    <p
                      role="alert"
                      className="rounded-xl px-4 py-3 text-[13px] leading-relaxed"
                      style={{
                        background: "#fdf2f2",
                        border: "1px solid #f3c9c9",
                        color: "#a03434",
                        fontFamily: "'Open Sans', sans-serif",
                      }}
                    >
                      {sendError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={sending}
                    className="atg-shine atg-focus relative overflow-hidden mt-1 w-full px-8 py-3.5 rounded-full text-white text-sm font-semibold
                               transition-all duration-300 ease-out
                               hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-10px_rgba(200,169,106,0.8)]
                               active:translate-y-0 active:scale-[0.99]
                               disabled:opacity-70 disabled:cursor-not-allowed disabled:translate-y-0 disabled:shadow-none"
                    style={{ background: "#c8a96a", fontFamily: "'Raleway', sans-serif" }}
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      {sending && (
                        <span
                          className="atg-spin w-4 h-4 rounded-full"
                          style={{ border: "2px solid rgba(255,255,255,0.4)", borderTopColor: "#fff" }}
                        />
                      )}
                      {sending ? "Sending…" : "Send message"}
                    </span>
                  </button>

                  <p
                    className="text-[11.5px] leading-relaxed text-[#8a93a5] text-center"
                    style={{ fontFamily: "'Open Sans', sans-serif" }}
                  >
                    We'll only use your details to respond to this enquiry.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  error,
  placeholder,
  type = "text",
  required = false,
  textarea = false,
  options,
  inputRef,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  placeholder?: string;
  type?: string;
  required?: boolean;
  textarea?: boolean;
  options?: string[];
  inputRef?: React.RefObject<HTMLInputElement | null>;
}) {
  const id = `contact-${name}`;
  const errorId = `${id}-error`;
  const borderClass = error ? "border-[#d93a3a]" : "border-[#dbe3ee]";

  return (
    <div>
      <label
        htmlFor={id}
        className="block mb-1.5 text-[12.5px] font-semibold text-[#0b1f3a]"
        style={{ fontFamily: "'Open Sans', sans-serif" }}
      >
        {label}
        {required && <span className="text-[#d93a3a] ml-0.5">*</span>}
      </label>

      {options ? (
        <div className="relative">
          <select
            id={id}
            name={name}
            value={value}
            aria-invalid={!!error}
            aria-describedby={error ? errorId : undefined}
            onChange={(e) => onChange(e.target.value)}
            className={`${FIELD_BASE} ${borderClass} appearance-none pr-10 cursor-pointer ${
              value ? "text-[#0b1f3a]" : "text-[#9aa5b8]"
            }`}
            style={{ fontFamily: "'Open Sans', sans-serif" }}
          >
            <option value="">{placeholder ?? "Select an option"}</option>
            {options.map((o) => (
              <option key={o} value={o} className="text-[#0b1f3a]">
                {o}
              </option>
            ))}
          </select>
          {/* Chevron — the native arrow is hidden by appearance-none */}
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7688]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M5 7.5 10 12.5 15 7.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      ) : textarea ? (
        <textarea
          id={id}
          name={name}
          rows={4}
          value={value}
          placeholder={placeholder}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          onChange={(e) => onChange(e.target.value)}
          className={`${FIELD_BASE} ${borderClass} resize-none`}
          style={{ fontFamily: "'Open Sans', sans-serif" }}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          ref={inputRef}
          value={value}
          placeholder={placeholder}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          onChange={(e) => onChange(e.target.value)}
          className={`${FIELD_BASE} ${borderClass}`}
          style={{ fontFamily: "'Open Sans', sans-serif" }}
        />
      )}

      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 text-[12px] text-[#d93a3a]"
          style={{ fontFamily: "'Open Sans', sans-serif" }}
        >
          {error}
        </p>
      )}
    </div>
  );
}

// ─── CTA Banner ───────────────────────────────────────────────────────────────
function CtaBanner() {
  return (
    <section className="py-16 lg:py-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        <div className="group relative rounded-[43px] overflow-hidden min-h-[420px] sm:min-h-[520px] lg:min-h-[640px]">
          <img
            src={imgCta}
            alt=""
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-[1200ms] ease-out group-hover:scale-105"
          />
          {/* Light gradient behind the text for readability */}
          <div
            className="absolute inset-x-0 top-0 h-3/5 pointer-events-none"
            style={{
              background:
                "linear-gradient(to bottom, rgba(225,237,250,0.92) 0%, rgba(225,237,250,0.7) 35%, rgba(225,237,250,0) 100%)",
            }}
          />

          <Stagger className="relative z-10 px-6 sm:px-10 pt-10 sm:pt-12 lg:pt-16 flex flex-col items-center text-center" gap={0.12}>
            <motion.h2
              variants={staggerHeading}
              className="text-[#0b1f3a] text-[24px] sm:text-[32px] lg:text-[38px] font-semibold leading-[1.25] max-w-[900px]"
              style={{ fontFamily: "'Raleway', sans-serif", letterSpacing: "-0.01em" }}
            >
              Let's Build Strong Global Partnerships Together
            </motion.h2>
            <motion.p
              variants={staggerItem}
              className="mt-4 text-[#0b1f3a]/80 text-[13px] sm:text-sm leading-relaxed max-w-[680px]"
              style={{ fontFamily: "'Open Sans', sans-serif" }}
            >
              Connect with Athos Trading Group to explore collaboration opportunities across healthcare, technology and international trade. We support organisations in expanding into new markets and building reliable global partnerships.
            </motion.p>
            <motion.div variants={staggerItem} className="mt-7 flex flex-wrap justify-center gap-4">
              <GoldButton>Get in Touch</GoldButton>
              <WhiteButton>Explore Partnerships</WhiteButton>
            </motion.div>
          </Stagger>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer id="contact" data-section className="bg-[#0b1f3a] pt-12 pb-6">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        {/* Top row */}
        <div className="flex flex-col lg:flex-row lg:items-start gap-10 lg:gap-24 pb-8 border-b border-white/20">
          {/* Logo + description */}
          <div className="w-full lg:max-w-[460px]">
            <div className="h-[55px] w-[118px] mb-5">
              <img src={imgFooterLogo} alt="Athos Trading Group" className="h-full w-full object-contain" />
            </div>
            <p
              className="text-white text-sm leading-relaxed"
              style={{ fontFamily: "'Open Sans', sans-serif" }}
            >
              Athos Trading Group is an international trading and services organisation supporting partnerships across healthcare supply, technology services, and global trade.
            </p>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4 lg:ml-auto">
            <div className="flex items-start gap-3">
              <MapPin size={18} className="text-white shrink-0 mt-0.5" />
              <p
                className="text-white text-sm leading-relaxed max-w-[240px]"
                style={{ fontFamily: "'Open Sans', sans-serif" }}
              >
                Athos Trading Group, Dubai, United Arab Emirates
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Mail size={18} className="text-white shrink-0" />
              <p
                className="text-white text-sm"
                style={{ fontFamily: "'Open Sans', sans-serif" }}
              >
                <a href="mailto:menaka@athostrades.com" className="text-white hover:underline">info@athostrades.com</a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-5">
          <p
            className="text-white/70 text-[13px]"
            style={{ fontFamily: "'Open Sans', sans-serif" }}
          >
            © Copyright 2026 - Athos Trading Group&nbsp;&nbsp;All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const reduce = useReducedMotion();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Hold the preloader ~1s, or skip it entirely under reduced motion.
    const t = setTimeout(() => setLoaded(true), reduce ? 0 : 1000);
    return () => clearTimeout(t);
  }, [reduce]);

  // Lock scroll while the preloader is up so nothing jumps behind it.
  useEffect(() => {
    document.body.style.overflow = loaded ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [loaded]);

  const [contactOpen, setContactOpen] = useState(false);
  const openContact = useCallback(() => setContactOpen(true), []);
  const closeContact = useCallback(() => setContactOpen(false), []);

  return (
    <ContactModalContext.Provider value={openContact}>
      <Preloader done={loaded} />
      <ContactModal open={contactOpen} onClose={closeContact} />
      {/* Content is never opacity-gated behind JS: if an animation frame never
          runs (hidden tab, motion failure) the page must still be readable. */}
      <div className="min-h-screen bg-white font-sans antialiased">
        <Navbar />
        <Hero />

        <About />
        <CoreActivities />
        {/* <OurSectors /> */}
        <WhyAthos />
        <HowWeWork />
        {/* <PartnershipNetwork /> */}
        {/* <Insights /> */}
        <CtaBanner />
        <Footer />
      </div>
    </ContactModalContext.Provider>
  );
}
