import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, MessageCircle, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { projects } from "@/data/projects";

const typeText = "We design websites that make small businesses look established.";

const HeroSection = () => {
  const [typedText, setTypedText] = useState("");
  const featuredProject = projects[0];

  useEffect(() => {
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setTypedText(typeText.slice(0, index));
      if (index >= typeText.length) {
        window.clearInterval(timer);
      }
    }, 38);

    return () => window.clearInterval(timer);
  }, []);

  const stats = [
    { number: `${projects.length}`, label: "Live Project" },
    { number: "98%", label: "Client Satisfaction" },
    { number: "24h", label: "Response Time" },
  ];

  const highlights = [
    "Custom website design for local brands",
    "Mobile-first layouts that feel premium",
    "Fast launch support with direct WhatsApp contact",
  ];

  return (
    <section
      className="relative overflow-hidden"
      style={{ background: "var(--hero-gradient)" }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,171,110,0.16),transparent_28%),radial-gradient(circle_at_85%_20%,rgba(87,128,255,0.10),transparent_26%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent" />
      <div className="container-tight relative z-10 px-4 pb-14 pt-24 sm:px-6 sm:pb-20 sm:pt-28 lg:pb-24">
        <div className="grid items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          <div className="max-w-3xl text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/78 px-4 py-1.5 text-xs font-medium text-muted-foreground shadow-[var(--shadow-soft)]"
            >
              <Sparkles size={12} className="text-accent" />
              Fast websites for local businesses
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="min-h-[6.5rem] font-display text-3xl font-bold leading-[1.05] tracking-tight text-foreground text-balance sm:min-h-[8rem] sm:text-5xl md:min-h-[10rem] md:text-6xl lg:min-h-[12rem] lg:text-7xl"
            >
              {typedText}
              <span className="blink-caret ml-1 inline-block h-[0.95em] w-[3px] translate-y-1 rounded-full bg-foreground/85 align-baseline" />
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground font-sans sm:text-lg lg:mx-0"
            >
              Web Neu builds polished business websites for boutiques, retail stores, and service brands
              that need a cleaner online presence, faster loading pages, and a better first impression on mobile.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.42 }}
              className="mt-8 grid gap-3 text-left sm:grid-cols-2"
            >
              {highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-white/75 bg-white/78 px-4 py-3 shadow-[var(--shadow-soft)]"
                >
                  <CheckCircle2 size={18} className="mt-0.5 flex-shrink-0 text-accent" />
                  <span className="text-sm text-foreground/80 font-sans">{item}</span>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center lg:justify-start"
            >
              <a
                href="https://wa.me/919361414860"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-2xl px-7 py-4 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:shadow-xl font-sans"
                style={{ background: "var(--gradient-cta)" }}
              >
                <MessageCircle size={16} />
                Start on WhatsApp
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#work"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/75 bg-white/82 px-7 py-4 text-sm font-semibold text-foreground transition-all duration-300 hover:shadow-lg font-sans"
              >
                View Our Work
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.62 }}
              className="mt-12 grid gap-4 sm:grid-cols-3"
            >
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/75 bg-white/82 px-4 py-5 text-center shadow-[var(--shadow-soft)]"
                >
                  <div className="font-display text-2xl font-bold gradient-text md:text-3xl">{stat.number}</div>
                  <div className="mt-1 text-xs text-muted-foreground font-sans">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28 }}
            className="mx-auto w-full max-w-xl"
          >
            <div className="rounded-[2rem] border border-white/75 bg-white/84 p-3 shadow-[var(--shadow-card)] backdrop-blur-xl sm:p-5">
              <div className="rounded-[1.5rem] border border-slate-200/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(247,249,252,0.92))] p-4 sm:p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground font-sans">
                      Featured Project {featuredProject.id}
                    </p>
                    <h3 className="mt-3 font-display text-2xl leading-tight text-foreground sm:text-3xl">
                      {featuredProject.title}
                    </h3>
                  </div>
                  <div className="rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-accent font-sans">
                    Live
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-foreground/82 font-sans sm:text-[15px]">
                  {featuredProject.description}
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground font-sans">Industry</p>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/85 font-sans">
                      Boutique fashion storefront with a polished shopping feel.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground font-sans">Mobile Focus</p>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/85 font-sans">
                      Clear browsing, quicker trust, and a stronger first impression on phones.
                    </p>
                  </div>
                </div>

                <div className="mt-5 rounded-2xl border border-accent/25 bg-accent/5 p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-accent font-sans">Project Advisory</p>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/82 font-sans">
                    {featuredProject.outcome}
                  </p>
                  <a
                    href={featuredProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-accent font-sans"
                  >
                    See project 01 live
                    <ArrowRight size={15} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
