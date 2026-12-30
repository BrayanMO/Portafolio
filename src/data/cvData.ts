export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location?: string;
  period: string;
  current?: boolean;
  category: 'empresarial' | 'independiente';
  highlights: string[];
  stack: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  title: string;
  institution: string;
  period: string;
  detail: string;
}

export const cvData = {
  personal: {
    name: 'Brayan Martínez Ojeda',
    shortName: 'Brayan Martínez',
    initials: 'BM',
    title: 'Ingeniero de Sistemas & Desarrollador Full Stack',
    subtitle: 'Full Stack .NET / React · Optimización SQL Server · Soporte Nivel 3',
    location: 'Sullana, Piura, Perú',
    cip: 'CIP N.° 326883',
    phone: '+51 988 182 681',
    phoneHref: 'tel:+51988182681',
    whatsappHref: 'https://wa.me/51988182681',
    email: 'brayanmartinezojeda0@gmail.com',
    linkedin: 'https://www.linkedin.com/in/',
    cvUrl: '/CV_Brayan_Martinez_Ojeda.pdf',
    summary:
      'Ingeniero de Sistemas colegiado (CIP N.° 326883) con más de 5 años de experiencia en desarrollo full stack y soporte de nivel 3 en aplicaciones empresariales. Actualmente desarrollo evolutivos end-to-end con C#/.NET y React a partir de historias de usuario y diseños en Figma, optimizo el rendimiento de bases de datos SQL Server (T-SQL) y resuelvo incidencias críticas mediante análisis de logs con MongoDB y Elasticsearch/Kibana.',
    extendedSummary:
      'Cuento con experiencia previa en gestión de pases a producción y detección de vulnerabilidades con SonarQube en el sector financiero, complementada con un stack versátil que abarca Java (Spring Boot), Angular, PHP (Laravel), Oracle, MySQL, PostgreSQL, Git, Redis y Postman.',
  },
  metrics: [
    {
      value: '+5 años',
      label: 'Experiencia profesional en desarrollo Full Stack y entornos empresariales',
    },
    {
      value: '.NET & React',
      label: 'Arquitectura end-to-end, optimización T-SQL y observabilidad crítica',
    },
    {
      value: 'CIP 326883',
      label: 'Ingeniero de Sistemas Colegiado — Colegio de Ingenieros del Perú',
    },
  ],
  pillars: [
    {
      number: '01',
      title: 'Desarrollo End-to-End',
      description:
        'Implementación completa de funcionalidades empresariales con C#/.NET y React, desde diseños en Figma e historias de usuario hasta lógica de negocio, APIs RESTful y acceso a datos.',
    },
    {
      number: '02',
      title: 'Rendimiento & Observabilidad',
      description:
        'Refactorización de Stored Procedures críticos en SQL Server (T-SQL), diseño de índices e investigación de causas raíz en Nivel 3 mediante MongoDB y Elasticsearch/Kibana.',
    },
    {
      number: '03',
      title: 'Integración & Calidad',
      description:
        'Gestión controlada de pases entre ambientes, revisión de integridad en Oracle, control de seguridad con SonarQube y mantenimiento evolutivo con Git y feature flags.',
    },
  ],
  experiences: [
    {
      id: 'tismart-belcorp',
      role: 'Desarrollador Full Stack .NET / Soporte Nivel 3 — Cliente: Belcorp',
      company: 'TISMART Perú',
      period: 'Jul. 2025 – Actualidad',
      current: true,
      category: 'empresarial',
      highlights: [
        'Desarrollo end-to-end de nuevas funcionalidades y evolutivos en aplicaciones web empresariales con C#/.NET y React, cubriendo frontend, lógica de negocio, servicios y acceso a datos (flujos de pedidos y Order Tracking).',
        'Implementación de interfaces a partir de diseños en Figma e historias de usuario con criterios de aceptación definidos, bajo metodología ágil.',
        'Optimización de rendimiento en SQL Server (T-SQL): refactorización de Stored Procedures críticos, diseño de índices y elaboración de scripts de despliegue y pruebas de validación en iniciativas de estabilidad (Stability).',
        'Mantenimiento evolutivo y correctivo: implementación de hotfixes, pruebas unitarias y funcionales, gestión de feature flags e integración de cambios en ramas productivas con Git.',
        'Atención y resolución de incidencias de Nivel 3 con análisis técnico y troubleshooting, apoyado en consultas SQL/T-SQL y Oracle/PL-SQL.',
        'Análisis de logs y trazas con MongoDB y Elasticsearch/Kibana para identificar causas raíz y dar soporte a la resolución de incidentes en ambientes empresariales.',
        'Mantenimiento y actualización de componentes de aplicaciones, incluyendo atención de observaciones de seguridad.',
      ],
      stack: ['C# / .NET', 'React', 'SQL Server (T-SQL)', 'Oracle (PL/SQL)', 'MongoDB', 'Elasticsearch / Kibana', 'Figma', 'Git'],
    },
    {
      id: 'freelance',
      role: 'Freelance / Desarrollo Independiente',
      company: 'Autónomo',
      location: 'Piura – Perú',
      period: 'Ene. 2021 – Actualidad',
      current: true,
      category: 'independiente',
      highlights: [
        'Desarrollo de soluciones web a medida para negocios y clientes individuales.',
        'Creación de sistemas de gestión (ventas, pedidos, inventario, reportes) con Java (Spring Boot), ASP.NET, C#, Angular, Oracle y SQL.',
        'Desarrollo de sitios web con Laravel, PHP, Tailwind CSS, Bootstrap y Alpine.js.',
        'Integración de pasarelas de pago, autenticación y paneles administrativos.',
        'Comunicación directa con clientes y gestión completa del ciclo de desarrollo.',
      ],
      stack: ['Java (Spring Boot)', 'ASP.NET / C#', 'Angular', 'Laravel / PHP', 'Tailwind CSS', 'Alpine.js', 'Oracle', 'SQL'],
    },
    {
      id: 'caja-sullana',
      role: 'Gestor de Integración en Producción – TI',
      company: 'Caja Municipal de Ahorro y Crédito Sullana',
      location: 'Sullana – Perú',
      period: 'Dic. 2022 – Nov. 2024',
      category: 'empresarial',
      highlights: [
        'Coordinación y gestión de pases entre ambientes (Pruebas, Preproducción y Producción), asegurando implementaciones estables y controladas.',
        'Revisión técnica de estructuras de base de datos (Oracle) bajo estándares institucionales para garantizar integridad en producción.',
        'Ensamblaje y despliegue de aplicativos desarrollados en Java (Spring Boot), ASP.NET, Angular y JavaScript.',
        'Uso de SonarQube para la detección de vulnerabilidades y cumplimiento de protocolos de seguridad internos.',
      ],
      stack: ['Oracle', 'SonarQube', 'Java (Spring Boot)', 'ASP.NET', 'Angular', 'JavaScript', 'Release Management'],
    },
    {
      id: 'segas-automotores',
      role: 'Desarrollador Web',
      company: 'Segas Automotores',
      location: 'Piura – Perú',
      period: 'Abr. 2022 – Jul. 2022',
      category: 'empresarial',
      highlights: [
        'Desarrollo de un sistema web que automatiza y digitaliza áreas clave, mejorando procesos operativos y la experiencia del usuario.',
      ],
      stack: ['ASP.NET', 'C#', 'Spring Framework', 'Angular', 'Tailwind CSS', 'Alpine.js'],
    },
    {
      id: 'rest-mi-alexia',
      role: 'Desarrollador Web',
      company: 'Rest. Mi Alexia',
      location: 'Piura – Perú',
      period: 'Set. 2021 – Feb. 2022',
      category: 'empresarial',
      highlights: [
        'Desarrollo de un sistema web para gestionar pedidos del área administrativa y de atención al cliente.',
      ],
      stack: ['ASP.NET', 'C#', 'Spring Framework', 'Angular', 'Tailwind CSS', 'Alpine.js'],
    },
  ] as ExperienceItem[],
  skills: [
    {
      category: 'Backend',
      items: [
        'C#',
        '.NET',
        'ASP.NET',
        'Java (Spring Boot)',
        'PHP (Laravel)',
        'Servicios web RESTful',
        'MVC',
        'Frameworks ORM',
        'Maven',
      ],
    },
    {
      category: 'Frontend',
      items: [
        'React',
        'Angular',
        'JavaScript',
        'Tailwind CSS',
        'Bootstrap',
        'Alpine.js',
        'Figma',
      ],
    },
    {
      category: 'Bases de Datos',
      items: [
        'SQL Server (T-SQL)',
        'Oracle (PL/SQL)',
        'MySQL',
        'PostgreSQL',
        'MongoDB',
        'Optimización de consultas e índices',
      ],
    },
    {
      category: 'Herramientas & Metodología',
      items: [
        'Git',
        'GitHub',
        'SVN',
        'Postman',
        'Redis',
        'Elasticsearch / Kibana',
        'SonarQube',
        'Historias de usuario',
        'Debug',
      ],
    },
  ] as SkillGroup[],
  softSkills: [
    'Gestión del tiempo',
    'Pensamiento crítico',
    'Comunicación',
    'Liderazgo',
    'Multitarea',
  ],
  education: [
    {
      title: 'Ingeniería de Sistemas',
      institution: 'Universidad César Vallejo',
      period: '2017 – 2022',
      detail: 'Bachiller en Ingeniería de Sistemas (2022).',
    },
    {
      title: 'Ingeniero de Sistemas Colegiado',
      institution: 'Colegio de Ingenieros del Perú',
      period: '2023',
      detail: 'Registro profesional CIP N.° 326883.',
    },
  ] as EducationItem[],
};
