export interface CvRole {
  title: string;
  company: string;
  dates: string;
  bullets: string[];
  tech: string[];
}

export interface CvData {
  name: string;
  role: string;
  summary: string;
  skills: { title: string; items: string }[];
  roles: CvRole[];
  earlier: { label: string; detail: string }[];
  projects: { title: string; description: string; tech: string }[];
  education: { title: string; institution: string; dates: string }[];
  languages: { name: string; level: string }[];
}

export const CV_FULLSTACK: CvData = {
  name: 'Ignacio Díaz',
  role: 'Desarrollador Full-Stack · Node.js · Java · Angular',

  summary:
    'Técnico en programación y desarrollador full-stack con más de 8 años en la industria digital y experiencia liderando técnicamente un equipo. Diseño y construyo APIs REST en Node.js y Java (Spring Boot), modelo datos en PostgreSQL y MongoDB, y despliego con Docker, AWS y pipelines de CI/CD. Mi background en diseño UX me hace obsesivo con los contratos claros y la documentación: una API que otro equipo puede usar sin preguntarme nada.',

  skills: [
    { title: 'Backend & APIs', items: 'Node.js · Express · NestJS · Java 17 · Spring Boot 3 · REST · JWT · Socket.IO' },
    { title: 'Datos', items: 'PostgreSQL · MongoDB · SQL · Spring Data JPA · Mongoose · Modelado de datos' },
    { title: 'Infra & Calidad', items: 'Docker · AWS · CI/CD · Git · Jest · TDD · Swagger / OpenAPI' },
    { title: 'Frontend', items: 'Angular · TypeScript · RxJS · React · React Native · SCSS' },
    { title: 'Otros', items: 'Metodologías ágiles · Liderazgo técnico · Mentoría · Figma · UX Research' }
  ],

  roles: [
    {
      title: 'Desarrollador Full-Stack',
      company: 'Ideatech · Agrosuper (SID)',
      dates: 'dic. 2025 – feb. 2026',
      bullets: [
        'Arquitectura y desarrollo de la interfaz del Sistema Integrado Digital (SID) con Next.js 16: 4 módulos principales y +10 submódulos para trazabilidad y control de producción industrial.',
        'Implementación de dashboards analíticos en tiempo real con Apache ECharts, servicios backend en Node.js y diseño de base de datos relacional en PostgreSQL.',
        'Coordinación de contratos de API y entregas críticas en ciclos ágiles de alta exigencia operacional.'
      ],
      tech: ['Next.js 16', 'React', 'Node.js', 'PostgreSQL', 'ECharts', 'TypeScript']
    },
    {
      title: 'Desarrollador Front-end',
      company: 'Imagemaker · Banco Santander',
      dates: 'sept. 2024 – ene. 2025',
      bullets: [
        'Desarrollo de la experiencia digital del producto APV (Ahorro Previsional Voluntario) y vistas transaccionales en Angular 15.',
        'Integración con microservicios bancarios en Spring Boot, gestión de flujos reactivos con RxJS y autenticación segura.',
        'Aseguramiento de calidad mediante pruebas unitarias en Jest alcanzando un 85% de cobertura en célula Scrum.'
      ],
      tech: ['Angular 15', 'TypeScript', 'Spring Boot', 'RxJS', 'Jest (85% cov)', 'SCSS']
    },
    {
      title: 'Desarrollador Front-end',
      company: 'Orbis Data · Banco BCI',
      dates: 'jun. 2024 – ago. 2024',
      bullets: [
        'Desarrollo del microfrontend de Confirming para BCI con Angular 14 bajo arquitectura desacoplada.',
        'Implementación de la lógica de perfilamiento de clientes y motor de cálculo en tiempo real para anticipo y cesión de facturas.',
        'Integración rigurosa de APIs REST bancarias, apego pixel-perfect a Figma y despliegues automatizados con Jenkins.'
      ],
      tech: ['Angular 14', 'TypeScript', 'Microfrontends', 'REST APIs', 'Jenkins', 'Figma']
    },
    {
      title: 'Analista de software',
      company: 'Grupo MOK',
      dates: 'abr. 2022 – ago. 2022',
      bullets: [
        'Levantamiento de requerimientos, modelado de procesos y consultas SQL para validar datos y respaldar decisiones.',
        'Puente entre negocio y desarrollo para dejar explícito el alcance de cada entrega.'
      ],
      tech: ['SQL', 'UML', 'Análisis funcional']
    },
    {
      title: 'Desarrollador Full-Stack',
      company: 'BC Tecnología',
      dates: 'may. 2021 – feb. 2022',
      bullets: [
        'Desarrollo de aplicaciones empresariales en Java: servicios REST e integración con sistemas internos y bases relacionales.',
        'Mantenimiento y evolución de sistemas ya en producción para clientes corporativos.'
      ],
      tech: ['Java', 'Spring', 'SQL', 'Angular']
    },
    {
      title: 'Desarrollador Front-end (React Native)',
      company: 'Walmart Chile',
      dates: 'abr. 2019 – jul. 2019',
      bullets: [
        'Apps móviles del ecosistema retail integradas a los servicios backend de Walmart.',
        'Manejo de estado con Redux y control de errores de red en escenarios de tráfico alto y conectividad irregular.'
      ],
      tech: ['React Native', 'Redux', 'REST APIs']
    }
  ],

  earlier: [
    { label: 'Diseñador UI/UX · BC Tecnología', detail: 'nov. 2022 – oct. 2023 · Productos bancarios y financieros: flujos, estados de datos y design system.' },
    { label: 'Desarrollador Angular · Toteat', detail: 'mar. 2015 – jun. 2015 · Vistas conectadas a APIs REST para gestión gastronómica.' },
    { label: 'Desarrollador web · Cursor S.A., BLANCO ESTUDIO, RAYA, TMN, Advante', detail: '2014 – 2016 · Desarrollo en PHP/WordPress con MySQL y front-end con JavaScript.' }
  ],

  projects: [
    {
      title: 'Colegio London · Plataforma Web & Admisión',
      description: 'Plataforma web institucional con React 19 y WordPress headless (comunidad de 550+ alumnos). Arquitectura responsive (Desktop, Tablet, Mobile), SEO técnico avanzado con metadatos por ruta, Schema.org y asistente conversacional con IA.',
      tech: 'React 19 · Vite · TypeScript · WordPress Headless · SEO · Asistente IA'
    },
    {
      title: 'Vibratto · Red social musical',
      description: 'API en Node.js con JWT, modelo de datos en MongoDB, chat y presencia en vivo con Socket.IO, recomendaciones por similitud semántica con OpenAI y cobros vía Mercado Pago.',
      tech: 'Node.js · Express · MongoDB · Socket.IO · OpenAI API'
    },
    {
      title: 'Lúpulos App · API REST documentada',
      description: 'CRUD con validación, subida de imágenes a Cloudinary, chat en tiempo real y rutina automática de "Cerveza del Día". Documentada en Swagger y cubierta con tests en Jest.',
      tech: 'Node.js · Express · MongoDB · Swagger · Jest'
    }
  ],

  // TODO: completar con tu formación real. Si queda vacío, la sección no se muestra.
  education: [],

  // TODO: completar niveles de idioma. Si queda vacío, la sección no se muestra.
  languages: []
};
