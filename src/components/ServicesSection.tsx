import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Palette, ShoppingCart, Smartphone, Sparkles } from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "Website Design",
    desc: "Custom-designed websites that reflect your brand identity and captivate your audience.",
    gradient: "from-blue-500/10 to-purple-500/10",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Development",
    desc: "Full-featured online stores with seamless checkout, inventory management, and payment integration.",
    gradient: "from-emerald-500/10 to-teal-500/10",
  },
  {
    icon: Smartphone,
    title: "Mobile Optimization",
    desc: "Responsive websites that look and perform beautifully on every device and screen size.",
    gradient: "from-orange-500/10 to-amber-500/10",
  },
  {
    icon: Sparkles,
    title: "UI/UX Improvement",
    desc: "Enhance your existing website with modern design patterns, better navigation, and improved user flow.",
    gradient: "from-pink-500/10 to-rose-500/10",
  },
];

const ServicesSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="services"
      className="section-padding relative backdrop-blur-[3px]"
      style={{ background: "linear-gradient(180deg, hsl(35 40% 96% / 0.82) 0%, hsl(0 0% 99% / 0.72) 100%)" }}
    >
      <div className="container-tight" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-xs font-semibold tracking-widest uppercase gradient-text font-sans">What We Do</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-3">
            Services Built for Growth
          </h2>
          <p className="mt-4 text-muted-foreground font-sans">
            Everything your business needs to establish a powerful online presence.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`group p-7 rounded-2xl bg-gradient-to-br ${s.gradient} border border-border/50 hover:shadow-[var(--shadow-card-hover)] hover:scale-[1.02] transition-all duration-500`}
            >
              <div className="w-12 h-12 rounded-xl glass-card flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <s.icon size={22} className="text-accent" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mt-5">{s.title}</h3>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed font-sans">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
