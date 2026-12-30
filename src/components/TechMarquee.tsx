const marqueeItems = [
  'C# / .NET',
  'React',
  'SQL Server (T-SQL)',
  'Oracle (PL/SQL)',
  'Java · Spring Boot',
  'Angular',
  'Elasticsearch / Kibana',
  'MongoDB',
  'SonarQube',
  'Redis',
  'PHP · Laravel',
  'Tailwind CSS',
  'Soporte Nivel 3',
  'Arquitectura RESTful',
];

export function TechMarquee() {
  return (
    <div
      aria-label="Tecnologías principales"
      className="relative overflow-hidden border-y border-line bg-white/55 backdrop-blur-sm py-4 select-none"
    >
      {/* Edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-canvas to-transparent z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-canvas to-transparent z-10"
      />

      <div className="animate-marquee">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0">
            {marqueeItems.map((item) => (
              <div key={`${dup}-${item}`} className="flex items-center">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-secondary px-5 hover:text-accent transition-colors">
                  {item}
                </span>
                <span className="w-1 h-1 rounded-full bg-accent/40" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
