import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { projects } from "@/data/projects";

const OurWorkSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="work" className="section-padding relative bg-background/55 backdrop-blur-[3px]">
      <div className="container-tight" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-accent font-sans">Portfolio</span>
          <h2 className="mt-3 font-display text-3xl font-bold text-foreground md:text-4xl">
            Selected Work That Already Feels Like a Brand
          </h2>
          <p className="mt-4 text-muted-foreground font-sans">
            A focused portfolio beats filler. Each project is presented as a real business experience,
            not just a template screenshot.
          </p>
        </motion.div>

        <div className="grid gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group grid overflow-hidden rounded-[2rem] border border-border/70 bg-card shadow-[var(--shadow-card)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)] lg:grid-cols-[1.15fr_0.85fr]"
            >
              <div className="relative overflow-hidden aspect-[16/10] lg:aspect-auto">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,16,28,0.02),rgba(9,16,28,0.4))]" />
                <div className="absolute left-5 top-5 rounded-full border border-white/30 bg-black/25 px-4 py-1 text-xs font-semibold tracking-[0.24em] text-white backdrop-blur-md">
                  PROJECT {project.id}
                </div>
              </div>

              <div className="flex flex-col justify-between p-6 md:p-8">
                <div>
                  <div className="mb-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-secondary px-2.5 py-1 text-[10px] font-semibold tracking-wide uppercase text-muted-foreground font-sans"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-foreground md:text-3xl">{project.title}</h3>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground font-sans">
                        {project.description}
                      </p>
                    </div>
                    <span className="hidden font-display text-5xl text-accent/25 sm:block">{project.id}</span>
                  </div>

                  <div className="mt-6 rounded-2xl border border-border/60 bg-secondary/40 p-4">
                    <p className="text-xs font-semibold tracking-[0.22em] uppercase text-muted-foreground font-sans">
                      Project Profile
                    </p>
                    <p className="mt-2 text-sm text-foreground/80 font-sans">{project.outcome}</p>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="inline-flex items-center gap-2 text-sm font-medium text-foreground font-sans">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    Live website
                  </div>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-accent font-sans"
                  >
                    View Project
                    <ExternalLink size={14} />
                    <ArrowUpRight size={14} className="-ml-1" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurWorkSection;
