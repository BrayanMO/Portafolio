import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { cvData } from '../data/cvData';
import { Reveal } from './Reveal';

type FilterType = 'todas' | 'empresarial' | 'independiente';

const filters: { id: FilterType; label: string }[] = [
  { id: 'todas', label: 'Todas (5)' },
  { id: 'empresarial', label: 'Empresarial' },
  { id: 'independiente', label: 'Freelance' },
];

export function Experience() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('todas');

  const filteredExperiences =
    activeFilter === 'todas'
      ? cvData.experiences
      : cvData.experiences.filter((exp) => exp.category === activeFilter);

  return (
    <section id="experiencia" className="py-20 md:py-28 px-6 md:px-10 border-t border-line bg-canvas">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                02 / Experiencia
              </p>
              <h2 className="mt-3 font-serif text-3xl md:text-5xl text-ink leading-tight font-light">
                Trayectoria <span className="italic text-accent">profesional</span>
              </h2>
            </div>

            {/* Interactive Pastel Filter Pills */}
            <div className="inline-flex items-center gap-1 bg-surface border border-line p-1 rounded-full w-fit">
              {filters.map((filter) => {
                const isSelected = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setActiveFilter(filter.id)}
                    className={`relative px-4 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                      isSelected ? 'text-accent-fg font-medium' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="expFilterPill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 bg-accent rounded-full"
                      />
                    )}
                    <span className="relative z-10">{filter.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Vertical Timeline Rail */}
        <div className="relative md:pl-8 md:border-l md:border-line space-y-6">
          <AnimatePresence mode="popLayout">
            {filteredExperiences.map((exp) => (
              <motion.article
                key={exp.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="relative group"
              >
                {/* Timeline Dot (Desktop) */}
                <span
                  aria-hidden="true"
                  className={`hidden md:flex absolute -left-[37px] top-8 w-2.5 h-2.5 rounded-full border-2 border-canvas transition-colors duration-300 ${
                    exp.current
                      ? 'bg-accent ring-4 ring-pastel-strong/70'
                      : 'bg-line group-hover:bg-accent'
                  }`}
                />

                <div className="bg-card/75 backdrop-blur-sm border border-line rounded-2xl p-6 sm:p-8 hover:border-accent/45 hover:bg-card hover:shadow-[0_12px_36px_-18px_rgba(79,116,155,0.22)] dark:hover:shadow-[0_12px_36px_-18px_rgba(0,0,0,0.45)] transition-all duration-300 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
                  {/* Left Meta Column */}
                  <div className="md:col-span-4 space-y-2">
                    <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-accent bg-pastel-soft border border-line/80 px-3 py-1 rounded-full">
                      {exp.current && (
                        <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 animate-pulse" />
                      )}
                      <span>{exp.period}</span>
                    </div>
                    <p className="pt-1 text-sm font-semibold text-ink">
                      {exp.company}
                    </p>
                    {exp.location && (
                      <p className="text-xs text-ink-muted font-light">
                        {exp.location}
                      </p>
                    )}
                  </div>

                  {/* Right Content Column */}
                  <div className="md:col-span-8 space-y-4">
                    <h3 className="font-serif text-2xl md:text-[1.65rem] leading-snug text-ink font-normal group-hover:text-accent transition-colors duration-300">
                      {exp.role}
                    </h3>

                    <ul className="space-y-2.5">
                      {exp.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary font-light"
                        >
                          <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-accent/45 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-2 flex flex-wrap gap-2">
                      {exp.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[11px] text-accent bg-pastel-soft border border-line/90 px-2.5 py-1 rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
