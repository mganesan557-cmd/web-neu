import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Priya S.",
    role: "Boutique Owner",
    location: "Salem",
    text: "Web Neu transformed our online presence completely. Our website looks premium and our sales have grown significantly since launch.",
  },
  {
    name: "Ravi K.",
    role: "Retail Store Owner",
    location: "Erode",
    text: "Professional, fast, and incredibly affordable. They understood exactly what our business needed and delivered beyond expectations.",
  },
  {
    name: "Anitha M.",
    role: "Fashion Designer",
    location: "Coimbatore",
    text: "The attention to detail is remarkable. Our website feels like a luxury brand experience and our customers love it.",
  },
];

const TestimonialsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding relative bg-background/58 backdrop-blur-[3px]">
      <div className="container-tight" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <span className="text-xs font-semibold tracking-widest uppercase gradient-text font-sans">Testimonials</span>
          <h2 className="mt-3 font-display text-3xl font-bold text-foreground md:text-4xl">
            What Clients Notice After Launch
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="relative overflow-hidden rounded-[1.75rem] border border-border/70 bg-card/85 p-6 shadow-[var(--shadow-card)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]"
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-[var(--gradient-accent)]" />
              <div className="mb-5 flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--gradient-accent)] text-lg font-semibold text-white shadow-lg font-sans">
                    {t.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground font-sans">{t.name}</p>
                    <p className="text-xs text-muted-foreground font-sans">{t.role}</p>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-accent font-sans">{t.location}</p>
                  </div>
                </div>
                <Quote size={24} className="text-accent/20" />
              </div>

              <div className="mb-4 flex gap-0.5">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={14} className="fill-accent text-accent" />
                ))}
              </div>

              <p className="text-sm leading-relaxed text-muted-foreground italic font-sans">"{t.text}"</p>

              <div className="mt-5 border-t border-border/60 pt-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground font-sans">
                    Verified Client
                  </p>
                  <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-600 font-sans">
                    5.0 Rating
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
