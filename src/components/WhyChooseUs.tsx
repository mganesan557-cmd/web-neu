import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Clock, IndianRupee, Paintbrush, Smartphone } from "lucide-react";

const reasons = [
  { icon: Clock, title: "Fast Delivery", desc: "Your website goes live quickly with no endless waiting or delays.", color: "hsl(215 60% 50%)" },
  { icon: Paintbrush, title: "Clean Modern Design", desc: "Elegant, minimal aesthetics that feel premium and professional.", color: "hsl(250 50% 55%)" },
  { icon: Smartphone, title: "Mobile-First Approach", desc: "Built for mobile from day one because that is where your customers are.", color: "hsl(180 50% 45%)" },
  { icon: IndianRupee, title: "Affordable Pricing", desc: "High-quality websites at fair prices with no hidden costs or surprises.", color: "hsl(340 50% 50%)" },
];

const WhyChooseUs = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="why-us"
      className="section-padding relative backdrop-blur-[3px]"
      style={{ background: "linear-gradient(180deg, hsl(35 40% 96% / 0.78) 0%, hsl(0 0% 99% / 0.68) 100%)" }}
    >
      <div className="container-tight" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <span className="gradient-text text-xs font-semibold uppercase tracking-widest font-sans">Why Us</span>
          <h2 className="mt-3 font-display text-3xl font-bold text-foreground md:text-4xl">
            Why Businesses Choose Web Neu
          </h2>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card rounded-2xl p-6 text-center transition-all duration-500 hover:scale-105 hover:shadow-[var(--shadow-card-hover)]"
            >
              <div
                className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl"
                style={{ background: `${reason.color}12` }}
              >
                <reason.icon size={22} style={{ color: reason.color }} />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-foreground">{reason.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground font-sans">{reason.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
