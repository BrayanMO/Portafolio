import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  ArrowDownRight,
  Clock,
  Database,
  Download,
  Layers,
  Mail,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { cvData } from '../data/cvData';

const focusModes = [
  {
    id: 'arquitectura',
    label: 'Arquitectura',
    icon: Layers,
    headline: 'Evolutivos End-to-End',
    detail:
      'Construcción de flujos empresariales (pedidos y Order Tracking) con C#/.NET y React desde diseños en Figma hasta producción.',
    tags: ['C# / .NET', 'React', 'RESTful', 'Figma'],
  },
  {
    id: 'datos',
    label: 'Datos',
    icon: Database,
    headline: 'Optimización SQL & Oracle',
    detail:
      'Refactorización de Stored Procedures críticos en SQL Server (T-SQL), diseño de índices y validación de integridad en Oracle (PL/SQL).',
    tags: ['SQL Server', 'T-SQL', 'Oracle PL/SQL', 'Índices'],
  },
  {
    id: 'observabilidad',
    label: 'Nivel 3',
    icon: Activity,
    headline: 'Estabilidad & Trazas',
    detail:
      'Resolución de incidencias críticas analizando logs y trazas en MongoDB y Elasticsearch/Kibana, con despliegues seguros vía SonarQube.',
    tags: ['Elasticsearch', 'Kibana', 'MongoDB', 'SonarQube'],
  },
] as const;

export function Hero() {
  const { personal, metrics } = cvData;
  const [activeMode, setActiveMode] = useState<(typeof focusModes)[number]['id']>('arquitectura');
  const [peruTime, setPeruTime] = useState<string>('');
  const [pointer, setPointer] = useState({ x: 65, y: 30 });

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('es-PE', {
          timeZone: 'America/Lima',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setPeruTime(`${formatted} PET`);
      } catch {
        setPeruTime('PET (UTC-5)');
      }
    };
    updateClock();
    const interval = setInterval(updateClock, 30000);
    return () => clearInterval(interval);
  }, []);

  const currentFocus = focusModes.find((m) => m.id === activeMode) ?? focusModes[0];

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPointer({ x, y });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-24 px-6 md:px-10 bg-pastel-grid"
    >
      {/* Interactive pastel mist spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(620px circle at ${pointer.x}% ${pointer.y}%, var(--spotlight-rgba), transparent 65%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[-8%] w-[520px] h-[520px] rounded-full bg-pastel-strong/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-canvas to-transparent"
      />

      <div className="relative max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-ink-muted bg-card/80 backdrop-blur-sm border border-line px-4 py-2 rounded-full mb-7"
            >
              <span className="inline-flex items-center gap-2 text-accent font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
                </span>
                En activo
              </span>
              <span className="text-line">/</span>
              <span>{personal.cip}</span>
              <span className="text-line hidden sm:inline">/</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3 h-3 text-accent" />
                Piura, Perú
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-5xl sm:text-6xl md:text-[4.5rem] leading-[1.02] tracking-[-0.025em] text-ink font-light"
            >
              Brayan{' '}
              <span className="italic text-accent">Martínez</span>{' '}
              Ojeda
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 font-serif text-2xl sm:text-[1.75rem] leading-[1.35] text-ink-secondary font-light"
            >
              Ingeniero de Sistemas &amp; Full Stack{' '}
              <span className="text-ink font-normal">.NET / React</span> — diseño, rendimiento en base de datos y estabilidad crítica.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 text-sm sm:text-[15px] leading-relaxed text-ink-secondary max-w-xl font-light"
            >
              {personal.summary}
            </motion.p>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#contacto"
                className="inline-flex items-center gap-2.5 bg-accent text-accent-fg px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.15em] font-medium hover:bg-accent-hover hover:-translate-y-0.5 transition-all duration-300 shadow-md shadow-accent/20"
              >
                <Mail className="w-3.5 h-3.5" />
                Contactar
              </a>
              <a
                href={personal.cvUrl}
                download="CV_Brayan_Martinez_Ojeda.pdf"
                className="inline-flex items-center gap-2.5 bg-card/85 backdrop-blur-sm border border-line text-ink px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.15em] hover:border-accent/60 hover:bg-pastel-soft hover:-translate-y-0.5 transition-all duration-300"
              >
                <Download className="w-3.5 h-3.5 text-accent" />
                Descargar CV
              </a>
              <a
                href="#experiencia"
                className="editorial-link ml-1 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-ink-muted hover:text-accent transition-colors py-2"
              >
                Ver trayectoria
                <ArrowDownRight className="w-3.5 h-3.5" />
              </a>
            </motion.div>
          </div>

          {/* Right Signature Interactive Engineering Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative bg-card/80 backdrop-blur-md border border-line rounded-3xl p-6 sm:p-7 shadow-[0_20px_50px_-24px_rgba(79,116,155,0.28)] dark:shadow-[0_20px_50px_-24px_rgba(0,0,0,0.55)]">
              {/* Top Card Header */}
              <div className="flex items-center justify-between gap-3 pb-5 border-b border-line/80">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-pastel flex items-center justify-center font-serif text-lg text-accent border border-line">
                    {personal.initials}
                  </div>
                  <div>
                    <p className="text-xs font-medium text-ink">Rol actual</p>
                    <p className="font-mono text-[11px] text-ink-muted">
                      TISMART Perú · Belcorp
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-accent bg-pastel-soft border border-line px-2.5 py-1 rounded-full">
                  <ShieldCheck className="w-3 h-3" />
                  Colegiado
                </span>
              </div>

              {/* Interactive Focus Tabs */}
              <div className="mt-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted mb-2.5">
                  Explorar enfoque técnico
                </p>
                <div className="grid grid-cols-3 gap-1.5 bg-surface/90 p-1 rounded-2xl border border-line/70">
                  {focusModes.map((mode) => {
                    const Icon = mode.icon;
                    const isSelected = activeMode === mode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setActiveMode(mode.id)}
                        className={`relative flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-[11px] font-medium transition-colors ${
                          isSelected ? 'text-ink' : 'text-ink-muted hover:text-ink-secondary'
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="heroFocusPill"
                            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                            className="absolute inset-0 bg-card rounded-xl shadow-sm border border-line/80"
                          />
                        )}
                        <Icon className={`relative z-10 w-3.5 h-3.5 ${isSelected ? 'text-accent' : ''}`} />
                        <span className="relative z-10">{mode.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Tab Panel */}
                <div className="mt-5 min-h-[146px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentFocus.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22 }}
                      className="space-y-3"
                    >
                      <h2 className="font-serif text-2xl text-ink font-normal">
                        {currentFocus.headline}
                      </h2>
                      <p className="text-xs leading-relaxed text-ink-secondary font-light">
                        {currentFocus.detail}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {currentFocus.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono text-[10px] text-accent bg-pastel-soft border border-line/90 px-2.5 py-1 rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Card Footer with Live Peru Time */}
              <div className="mt-5 pt-4 border-t border-line/80 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3 h-3 text-accent" />
                  {peruTime || 'Piura, PE'}
                </span>
                <span>Full Stack · Nivel 3</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Pastel Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 md:mt-18 grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {metrics.map((metric) => (
            <div
              key={metric.value}
              className="bg-card/75 backdrop-blur-sm border border-line/85 rounded-2xl p-5 sm:p-6 space-y-1.5 hover:border-accent/45 hover:bg-card transition-all duration-300"
            >
              <p className="font-serif text-3xl text-ink tracking-tight font-normal">
                {metric.value}
              </p>
              <p className="text-xs leading-relaxed text-ink-muted">
                {metric.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
