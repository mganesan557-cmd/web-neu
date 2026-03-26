import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Mail, MessageCircle, Phone } from "lucide-react";

const FinalCTA = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="section-padding relative overflow-hidden" style={{ background: "var(--gradient-cta)" }}>
      <div
        className="absolute left-1/4 top-0 h-96 w-96 rounded-full opacity-10"
        style={{ background: "radial-gradient(circle, hsl(21 86% 56%), transparent 70%)" }}
      />
      <div
        className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full opacity-10"
        style={{ background: "radial-gradient(circle, hsl(217 78% 64%), transparent 70%)" }}
      />

      <div className="container-tight relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="font-display text-3xl font-bold leading-tight text-primary-foreground md:text-4xl lg:text-5xl">
            Let's Build Your Business Website
          </h2>
          <p className="mt-5 leading-relaxed text-primary-foreground/70 font-sans">
            Ready to take your business online? Get a premium website that converts at a price that makes sense.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="https://wa.me/919361414860"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-2xl bg-primary-foreground px-8 py-4 text-sm font-semibold text-primary transition-all duration-300 hover:scale-105 hover:shadow-xl font-sans"
            >
              <MessageCircle size={16} />
              WhatsApp Us
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="mailto:webneuofficial@gmail.com"
              className="group inline-flex items-center gap-2 rounded-2xl border border-primary-foreground/20 px-8 py-4 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:scale-105 hover:bg-primary-foreground/10 font-sans"
            >
              <Mail size={16} />
              Email Us
            </a>
          </div>

          <div className="mt-12 flex flex-col items-center justify-center gap-6 text-sm font-sans sm:flex-row">
            <a href="tel:+919361414860" className="flex items-center gap-2 text-primary-foreground/60 transition-colors hover:text-primary-foreground/85">
              <Phone size={14} />
              +91 93614 14860
            </a>
            <span className="hidden text-primary-foreground/20 sm:block">|</span>
            <a href="mailto:webneuofficial@gmail.com" className="flex items-center gap-2 text-primary-foreground/60 transition-colors hover:text-primary-foreground/85">
              <Mail size={14} />
              webneuofficial@gmail.com
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
