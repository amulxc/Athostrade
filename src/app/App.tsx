import { useState, useRef, useLayoutEffect, useEffect } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Menu, X, MapPin, Mail, Phone, ArrowRight, Calendar } from "lucide-react";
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

// Why Athos — new images
import imgWhyNetwork from "@/imports/MacBookAir5/imgInsight1.png"; // globe + medical supplies
import imgWhyPartnerships from "@/imports/MacBookAir5/imgGlobe.png"; // handshake over globe
import imgWhyExpertise from "@/imports/MacBookAir5/imgSectorMedical.png"; // microscope / lab

// ─── Design tokens ────────────────────────────────────────────────────────────
// navy: #0b1f3a  dark-blue: #02086a  sky: #00aeee  gold: #c8a96a  cream: #fff3d9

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

function GoldButton({ children }: { children: React.ReactNode }) {
  return (
    <button
      className="px-8 py-3 rounded-full text-white text-sm font-semibold whitespace-nowrap transition-opacity hover:opacity-90 active:opacity-80"
      style={{ background: "#c8a96a", fontFamily: "'Raleway', sans-serif" }}
    >
      {children}
    </button>
  );
}

function WhiteButton({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <button
      className={`px-8 py-3 rounded-full text-sm font-semibold whitespace-nowrap transition-opacity hover:opacity-90 active:opacity-80 ${dark ? "bg-white text-[#202151]" : "bg-white text-black"}`}
      style={{ fontFamily: "'Raleway', sans-serif" }}
    >
      {children}
    </button>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [open, setOpen] = useState(false);
  const links = ["Home", "About", "Core Activities", "Partnership Network", "Contact"];

  return (
    <header className="bg-white">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 flex items-center justify-between h-[80px]">
        {/* Logo */}
        <div className="h-[48px] w-[110px] shrink-0">
          <img src={imgLogo} alt="Athos Trading Group" className="h-full w-full object-contain" />
        </div>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l}
              href="#"
              className="text-[#0b1f3a] text-sm font-medium hover:text-[#c8a96a] transition-colors"
              style={{ fontFamily: "'Raleway', sans-serif" }}
            >
              {l}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <GoldButton>Get in Touch</GoldButton>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden text-[#0b1f3a] p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-4 py-6 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l}
              href="#"
              className="text-[#0b1f3a] text-base font-medium py-2 border-b border-gray-100"
              style={{ fontFamily: "'Raleway', sans-serif" }}
              onClick={() => setOpen(false)}
            >
              {l}
            </a>
          ))}
          <div className="pt-2">
            <GoldButton>Get in Touch</GoldButton>
          </div>
        </div>
      )}
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <div className="px-3 sm:px-5 lg:px-6 pb-0">
      <section className="relative min-h-[440px] sm:min-h-[520px] lg:min-h-0 lg:h-[calc(100vh-80px)] overflow-hidden flex flex-col rounded-[20px] sm:rounded-[30px] lg:rounded-[43px]">
        {/* Background */}
        <img
          src={imgHeroRef}
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Bottom fade overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, rgba(5,10,40,0.72) 0%, rgba(5,10,40,0.35) 45%, rgba(5,10,40,0.10) 100%)",
          }}
        />

        {/* Content distributed top → bottom */}
        <div className="relative z-10 flex-1 flex flex-col justify-between px-6 sm:px-10 lg:px-14 pt-9 sm:pt-12 lg:pt-14 pb-9 sm:pb-12 lg:pb-14">

          {/* Headline near the top */}
          <h1
            className="text-white text-[30px] sm:text-[44px] lg:text-[54px] font-medium leading-[1.12] max-w-[440px] lg:max-w-[720px]"
            style={{ fontFamily: "'Raleway', sans-serif", letterSpacing: "-0.015em" }}
          >
            International Trade &amp; Strategic Partnerships
          </h1>

          {/* Bottom block: divider + subtitle + button */}
          <div>
            <div className="mb-5 w-full h-px bg-white/30" />
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 sm:gap-10">
              <p
                className="text-white/85 text-[13px] sm:text-[15px] leading-relaxed max-w-[420px]"
                style={{ fontFamily: "'Open Sans', sans-serif" }}
              >
                Athos Trading Group (ATG) is an international trading and services organisation supporting partnerships across healthcare supply, technology services and global trade. Through a network of partners across the Middle East, Europe, Africa, Asia and USA. Athos connects organisations seeking reliable collaboration, market development and project support.
              </p>

              <div className="shrink-0">
                <WhiteButton dark>Explore Partnerships</WhiteButton>
              </div>
            </div>
          </div>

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
    <motion.span style={{ color }} className="transition-colors">
      {children}{" "}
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
    <section className="bg-white py-16 lg:py-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">

        {/* Top row: label + heading on left, description on right */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start">
          {/* Left: label + heading */}
          <div className="lg:w-[45%]">
            <SectionLabel text="About Athos Trading Group" />
            <h2
              className="mt-4 text-[28px] sm:text-[32px] lg:text-[35px] font-medium leading-[1.3] bg-clip-text text-transparent"
              style={{
                fontFamily: "'Raleway', sans-serif",
                backgroundImage: "linear-gradient(90deg, #02086a, #00aeee)",
              }}
            >
              Practical Solutions for International Markets
            </h2>
          </div>

          {/* Right: description — animated gray → navy reveal on scroll */}
          <div className="lg:w-[55%] lg:pt-1">
            <ScrollReveal
              text="Athos Trading Group supports organisations looking to develop opportunities across international markets. The group works with manufacturers, service providers and institutional partners to facilitate collaboration and coordinate projects."
              className="text-[17px] sm:text-[20px] lg:text-[22px] leading-[1.6] font-medium flex flex-wrap"
              style={{ fontFamily: "'Open Sans', sans-serif" }}
            />
          </div>
        </div>

        {/* Stats — 2 cols on mobile, 4 across on larger screens */}
        <div className="mt-12 lg:mt-14 grid grid-cols-2 sm:flex sm:flex-row">
          {stats.map((s, i) => (
            <div
              key={i}
              className={`flex sm:flex-1 items-start py-6 sm:py-0 ${
                i % 2 === 0
                  ? "pr-5 border-r border-[#e5e5e5] sm:border-r-0 sm:pr-0"
                  : "pl-5 sm:pl-0"
              } ${i < 2 ? "border-b border-[#e5e5e5] sm:border-b-0" : ""}`}
            >
              {/* Vertical divider before each item (except the first) — desktop */}
              {i > 0 && (
                <div className="hidden sm:block w-px self-stretch bg-[#d0d0d0] mx-6 lg:mx-10 shrink-0" />
              )}
              <div className="flex flex-col gap-2">
                <span
                  className="text-sm font-semibold text-black whitespace-nowrap"
                  style={{ fontFamily: "'Open Sans', sans-serif" }}
                >
                  {s.label}
                </span>
                <span
                  className="text-[72px] sm:text-[80px] lg:text-[90px] font-medium leading-none text-[#02086a]"
                  style={{ fontFamily: "'Raleway', sans-serif", letterSpacing: "-0.02em" }}
                >
                  {s.value}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

// ─── Core Activities ──────────────────────────────────────────────────────────
function CoreActivities() {
  const cards = [
    { img: imgCard1, label: "Healthcare Partnerships" },
    { img: imgCard2, label: "Technology Services" },
    { img: imgCard3, label: "International Trade" },
    { img: imgCard4, label: "Strategic Partnerships" },
  ];

  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <SectionLabel text="Core Activities" />
          <h2
            className="mt-3 text-[28px] sm:text-[34px] lg:text-[40px] font-medium leading-[1.3] bg-clip-text text-transparent"
            style={{
              fontFamily: "'Raleway', sans-serif",
              backgroundImage: "linear-gradient(90deg, #02086a, #00aeee)",
              letterSpacing: "-0.01em",
            }}
          >
            Building Strong Partnerships<br className="hidden sm:block" /> Across Global Sectors
          </h2>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {cards.map((c, i) => (
            <div key={i} className="relative rounded-[20px] overflow-hidden h-[280px] sm:h-[340px] lg:h-[447px] group">
              <img
                src={c.img}
                alt={c.label}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Bottom blur overlay */}
              <div className="absolute bottom-0 left-0 right-0 h-[90px] backdrop-blur-[9px] bg-black/30 flex items-center justify-center">
                <p
                  className="text-white text-[18px] sm:text-[20px] font-normal text-center px-4"
                  style={{ fontFamily: "'Open Sans', sans-serif" }}
                >
                  {c.label}
                </p>
              </div>
              {/* Arrow circle */}
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white flex items-center justify-center transition-colors duration-300 group-hover:bg-[rgb(200,169,106)]">
                <ArrowRight
                  size={18}
                  className="text-black transition-all duration-300 group-hover:-rotate-45 group-hover:text-white"
                />
              </div>
            </div>
          ))}
        </div>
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
          <h2
            className="mt-3 text-[28px] sm:text-[36px] lg:text-[45px] font-medium leading-[1.2] bg-clip-text text-transparent"
            style={{
              fontFamily: "'Raleway', sans-serif",
              backgroundImage: "linear-gradient(90deg, #ffffff, #c8a96a)",
            }}
          >
            Our Sectors
          </h2>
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
    <div className={`group relative rounded-[20px] overflow-hidden bg-[#e8f1fb] border border-[#d6e3f2] shadow-[0_2px_16px_-8px_rgba(2,8,106,0.15)] ${className}`}>
      <img
        src={img}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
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
  const desc =
    "Access a trusted network of partners across key international regions, enabling seamless collaboration and market entry.";

  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="max-w-[1080px] mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <SectionLabel text="Why Athos" />
          <h2
            className="mt-3 text-[28px] sm:text-[34px] lg:text-[40px] font-medium leading-[1.3] bg-clip-text text-transparent"
            style={{
              fontFamily: "'Raleway', sans-serif",
              backgroundImage: "linear-gradient(90deg, #02086a, #00aeee)",
            }}
          >
            Why Choose Athos Trading Group
          </h2>
          <p
            className="mt-4 text-[#2c2c2c] text-sm leading-relaxed max-w-[840px] mx-auto"
            style={{ fontFamily: "'Open Sans', sans-serif" }}
          >
            Athos Trading Group supports organisations with reliable partnerships, global market access and practical solutions across healthcare, technology and international trade.
          </p>
        </div>

        {/* Bento image grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:grid-rows-2 gap-5 lg:gap-6">
          {/* Left tall card */}
          <WhyAthosCard
            img={imgWhyNetwork}
            title="Strong Global Network"
            desc={desc}
            className="lg:row-span-2 min-h-[340px] lg:min-h-[600px]"
          />
          {/* Top-right card */}
          <WhyAthosCard
            img={imgWhyPartnerships}
            title="Strategic Partnerships"
            desc={desc}
            className="min-h-[260px] lg:min-h-[288px]"
          />
          {/* Bottom-right card */}
          <WhyAthosCard
            img={imgWhyExpertise}
            title="Multi-Sector Expertise"
            desc={desc}
            className="min-h-[260px] lg:min-h-[288px]"
          />
        </div>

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
          <h2
            className="mt-3 text-[28px] sm:text-[34px] lg:text-[40px] font-medium leading-[1.3] text-white"
            style={{ fontFamily: "'Raleway', sans-serif" }}
          >
            A Global Network Built on Trusted Partnerships
          </h2>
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
          <h2
            className="mt-3 text-[28px] sm:text-[34px] lg:text-[40px] font-medium leading-[1.3] bg-clip-text text-transparent"
            style={{
              fontFamily: "'Raleway', sans-serif",
              backgroundImage: "linear-gradient(90deg, #02086a, #00aeee)",
            }}
          >
            Insights That Drive Growth
          </h2>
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

// ─── CTA Banner ───────────────────────────────────────────────────────────────
function CtaBanner() {
  return (
    <section className="py-16 lg:py-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        <div className="relative rounded-[43px] overflow-hidden min-h-[420px] sm:min-h-[520px] lg:min-h-[640px]">
          <img src={imgCta} alt="" className="absolute inset-0 w-full h-full object-cover object-center" />
          {/* Light gradient behind the text for readability */}
          <div
            className="absolute inset-x-0 top-0 h-3/5 pointer-events-none"
            style={{
              background:
                "linear-gradient(to bottom, rgba(225,237,250,0.92) 0%, rgba(225,237,250,0.7) 35%, rgba(225,237,250,0) 100%)",
            }}
          />

          <div className="relative z-10 px-6 sm:px-10 pt-10 sm:pt-12 lg:pt-16 flex flex-col items-center text-center">
            <h2
              className="text-[#0b1f3a] text-[24px] sm:text-[32px] lg:text-[38px] font-semibold leading-[1.25] max-w-[900px]"
              style={{ fontFamily: "'Raleway', sans-serif", letterSpacing: "-0.01em" }}
            >
              Let's Build Strong Global Partnerships Together
            </h2>
            <p
              className="mt-4 text-[#0b1f3a]/80 text-[13px] sm:text-sm leading-relaxed max-w-[680px]"
              style={{ fontFamily: "'Open Sans', sans-serif" }}
            >
              Connect with Athos Trading Group to explore collaboration opportunities across healthcare, technology and international trade. We support organisations in expanding into new markets and building reliable global partnerships.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <GoldButton>Get in Touch</GoldButton>
              <WhiteButton>Explore Partnerships</WhiteButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="bg-[#0b1f3a] pt-12 pb-6">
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
                Athos Trading Group - FZCO IFZA Properties DDP, Building A1 Dubai Silicon Oasis Dubai UA
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Mail size={18} className="text-white shrink-0" />
              <p
                className="text-white text-sm"
                style={{ fontFamily: "'Open Sans', sans-serif" }}
              >
                menaka@athostrades.com
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Phone size={16} className="text-white shrink-0" />
              <p
                className="text-white text-sm"
                style={{ fontFamily: "'Open Sans', sans-serif" }}
              >
                +44 7595732976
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
  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Navbar />
      <Hero />

      <About />
      <CoreActivities />
      <OurSectors />
      <WhyAthos />
      <PartnershipNetwork />
      <Insights />
      <CtaBanner />
      <Footer />
    </div>
  );
}
