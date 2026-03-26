import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Target, TrendingUp, Zap } from "lucide-react";

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    { icon: Target, title: "Simplicity", desc: "Clean designs that communicate your brand clearly", color: "hsl(215 60% 50%)" },
    { icon: Zap, title: "Performance", desc: "Lightning-fast websites that keep visitors engaged", color: "hsl(250 50% 55%)" },
    { icon: TrendingUp, title: "Conversion", desc: "Strategic layouts that turn visitors into customers", color: "hsl(180 50% 45%)" },
  ];

  return (
    <section id="about" className="section-padding relative bg-background/60 backdrop-blur-[3px]">
      <div className="container-tight" ref={ref}>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="gradient-text text-xs font-semibold uppercase tracking-widest font-sans">About Us</span>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-foreground md:text-4xl">
              Helping Local Businesses Thrive Online
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground font-sans">
              We're a focused web development studio that partners with local businesses -
              clothing stores, boutiques, and retail shops - to create digital experiences that
              drive real results. No templates. No generic solutions. Every website we build
              is crafted with your brand and customers in mind.
            </p>
          </motion.div>

          <div className="space-y-5">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: 40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="glass-card flex gap-4 rounded-xl p-5 transition-all duration-300 hover:scale-[1.02] hover:shadow-[var(--shadow-card)]"
              >
                <div
                  className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg"
                  style={{ background: `${feature.color}15` }}
                >
                  <feature.icon size={20} style={{ color: feature.color }} />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground">{feature.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground font-sans">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
