import { cvData } from '../data/cvData';
import { Reveal } from './Reveal';

export function About() {
  return (
    <section id="perfil" className="py-20 md:py-28 px-6 md:px-10 border-t border-line bg-surface/65">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12">
          {/* Left Label Column */}
          <div className="md:col-span-4">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                01 / Perfil
              </p>
              <h2 className="mt-3 font-serif text-3xl md:text-4xl text-ink leading-tight font-light">
                Ingeniería orientada a la{' '}
                <span className="italic text-accent">estabilidad</span> y el detalle.
              </h2>
            </Reveal>
          </div>

          {/* Right Narrative & Pillars */}
          <div className="md:col-span-8 space-y-10">
            <Reveal delay={0.08}>
              <p className="text-base leading-relaxed text-ink-secondary font-light">
                {cvData.personal.extendedSummary}
              </p>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2">
              {cvData.pillars.map((pillar, index) => (
                <Reveal key={pillar.number} delay={0.1 + index * 0.08}>
                  <div className="h-full bg-canvas/85 border border-line rounded-2xl p-5 space-y-3 hover:border-accent/40 transition-colors duration-300">
                    <span className="inline-block font-mono text-[11px] text-accent bg-pastel px-2.5 py-0.5 rounded-full tracking-[0.12em]">
                      {pillar.number}
                    </span>
                    <h3 className="font-serif text-xl text-ink leading-snug font-normal">
                      {pillar.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-ink-secondary font-light">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
