import { cvData } from '../data/cvData';
import { Reveal } from './Reveal';

export function Education() {
  return (
    <section id="formacion" className="py-20 md:py-28 px-6 md:px-10 border-t border-line bg-canvas">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12">
          <div className="md:col-span-4">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                04 / Formación
              </p>
              <h2 className="mt-3 font-serif text-3xl md:text-4xl text-ink leading-tight font-light">
                Educación &amp;{' '}
                <span className="italic text-accent">colegiatura</span>
              </h2>
            </Reveal>
          </div>

          <div className="md:col-span-8 space-y-4">
            {cvData.education.map((edu, index) => (
              <Reveal key={edu.title} delay={index * 0.08}>
                <div className="bg-white/75 border border-line rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-baseline justify-between gap-3">
                  <div className="space-y-1.5">
                    <h3 className="font-serif text-2xl text-ink font-normal">
                      {edu.title}
                    </h3>
                    <p className="text-sm text-ink-secondary font-medium">
                      {edu.institution}
                    </p>
                    <p className="text-xs text-ink-muted font-light">
                      {edu.detail}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent bg-pastel-soft border border-line px-3 py-1 rounded-full shrink-0 w-fit">
                    {edu.period}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
