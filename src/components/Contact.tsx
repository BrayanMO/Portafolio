import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Mail, Phone } from 'lucide-react';
import { cvData } from '../data/cvData';
import { Reveal } from './Reveal';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const { personal } = cvData;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${personal.email}`;
    }
  };

  return (
    <footer id="contacto" className="pt-20 pb-12 md:pt-28 md:pb-16 px-6 md:px-10 border-t border-line bg-pastel text-ink">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
            05 / Contacto
          </p>
          <h2 className="mt-4 font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.08] text-ink max-w-3xl font-light">
            ¿Tienes un proyecto o reto técnico en mente?{' '}
            <span className="italic text-accent">Conversemos.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 pb-16 border-b border-line">
            {/* Primary Email Action */}
            <div className="md:col-span-7 space-y-5">
              <p className="text-sm text-ink-secondary font-light max-w-md leading-relaxed">
                Disponible para oportunidades de desarrollo Full Stack, optimización de sistemas empresariales y proyectos web a medida.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={`mailto:${personal.email}`}
                  className="inline-flex items-center gap-2.5 bg-accent text-accent-fg font-medium px-6 py-3 rounded-full text-xs uppercase tracking-[0.15em] hover:bg-accent-hover transition-colors shadow-sm shadow-accent/15"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Escribir correo
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 bg-card/80 border border-line text-ink px-5 py-3 rounded-full text-xs uppercase tracking-[0.15em] hover:border-accent/50 hover:bg-card transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-accent" />
                      Copiar correo
                    </>
                  )}
                </button>
              </div>
              <p className="font-mono text-xs text-ink-muted select-all">
                {personal.email}
              </p>
            </div>

            {/* Direct Channels */}
            <div className="md:col-span-5 flex flex-col justify-between gap-6">
              <div className="space-y-3 bg-card/65 backdrop-blur-sm border border-line rounded-2xl p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                  Canales directos
                </p>
                <div className="flex flex-col divide-y divide-line/80">
                  <a
                    href={personal.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-between py-3 text-sm text-ink-secondary hover:text-accent transition-colors group"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Phone className="w-3.5 h-3.5 text-accent/80" />
                      {personal.phone} (WhatsApp)
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </a>
                  <a
                    href={personal.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-between py-3 text-sm text-ink-secondary hover:text-accent transition-colors group"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </a>
                  <a
                    href={personal.cvUrl}
                    download="CV_Brayan_Martinez_Ojeda.pdf"
                    className="inline-flex items-center justify-between pt-3 text-sm text-ink-secondary hover:text-accent transition-colors group"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Download className="w-3.5 h-3.5 text-accent/80" />
                      Descargar Currículum (PDF)
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
          <span>{personal.name} · {personal.cip}</span>
          <span>{personal.location} · © {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}
