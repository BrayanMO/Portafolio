import { cvData } from '../data/cvData';
import { Reveal } from './Reveal';

export function Skills() {
  return (
    <section id="stack" className="py-20 md:py-28 px-6 md:px-10 border-t border-line bg-surface/75">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <div className="mb-14 md:mb-16">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
              03 / Stack &amp; Habilidades
            </p>
            <h2 className="mt-3 font-serif text-3xl md:text-5xl text-ink leading-tight font-light">
              Tecnologías y <span className="italic text-accent">competencias</span>
            </h2>
          </div>
        </Reveal>

        {/* Technical Stack Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cvData.skills.map((group, index) => (
            <Reveal key={group.category} delay={index * 0.07}>
              <div className="h-full bg-canvas/90 border border-line rounded-2xl p-7">
                <div className="flex items-baseline justify-between mb-5">
                  <h3 className="font-serif text-2xl text-ink font-normal">
                    {group.category}
                  </h3>
                  <span className="font-mono text-[11px] text-accent/80">
                    0{index + 1}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs sm:text-[13px] text-ink-secondary bg-pastel-soft border border-line/90 px-3.5 py-1.5 rounded-full hover:border-accent/50 hover:bg-pastel hover:text-ink transition-colors duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Soft Skills Strip */}
        <Reveal delay={0.18}>
          <div className="mt-10 bg-pastel/60 border border-line rounded-2xl px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent shrink-0">
              Competencias personales
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {cvData.softSkills.map((item) => (
                <span
                  key={item}
                  className="font-serif italic text-lg text-ink-secondary"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
