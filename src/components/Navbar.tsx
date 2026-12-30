import { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { cvData } from '../data/cvData';
import { ThemeToggle } from './ThemeToggle';

const navLinks = [
  { id: 'perfil', label: 'Perfil', href: '#perfil' },
  { id: 'experiencia', label: 'Experiencia', href: '#experiencia' },
  { id: 'stack', label: 'Stack', href: '#stack' },
  { id: 'formacion', label: 'Formación', href: '#formacion' },
  { id: 'contacto', label: 'Contacto', href: '#contacto' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-canvas/85 backdrop-blur-md border-b border-line shadow-[0_4px_24px_-12px_rgba(30,41,59,0.08)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">
        <a
          href="#"
          className="inline-flex items-center gap-2.5 group"
        >
          <span className="w-8 h-8 rounded-full bg-pastel border border-line flex items-center justify-center font-serif text-sm text-accent group-hover:bg-accent group-hover:text-accent-fg group-hover:border-accent transition-all duration-300">
            {cvData.personal.initials}
          </span>
          <span className="font-serif text-xl tracking-tight text-ink group-hover:text-accent transition-colors">
            {cvData.personal.shortName}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`editorial-link text-xs uppercase tracking-[0.14em] transition-colors ${
                  isActive
                    ? 'text-accent font-medium'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <div className="flex items-center gap-2.5 pl-1">
            <ThemeToggle />
            <a
              href={cvData.personal.cvUrl}
              download="CV_Brayan_Martinez_Ojeda.pdf"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] px-4 py-2 bg-card/85 border border-line rounded-full text-ink hover:bg-accent hover:text-accent-fg hover:border-accent transition-all duration-300"
            >
              CV
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </nav>

        {/* Mobile Controls */}
        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-2 -mr-2 text-ink"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-canvas/95 backdrop-blur-md border-b border-line px-6 pb-6 pt-2">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`text-sm uppercase tracking-[0.14em] py-1 ${
                  activeSection === link.id
                    ? 'text-accent font-medium'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={cvData.personal.cvUrl}
              download="CV_Brayan_Martinez_Ojeda.pdf"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 text-xs uppercase tracking-[0.14em] px-4 py-3 mt-2 rounded-full bg-accent text-accent-fg hover:bg-accent-hover transition-colors"
            >
              Descargar CV (PDF)
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
