import { CvData } from './cv-fullstack.data';

export const CV_UXUI: CvData = {
  name: 'Ignacio Díaz',
  role: 'Diseñador UI/UX · Product Design, Design Systems & Frontend Handoff',

  summary:
    'Diseñador de interfaces y productos digitales con más de 12 años de trayectoria en la web para banca, seguros, industria y SaaS. Formado en Diseño y Desarrollo Web (UDLA) y en Programación Computacional (IPSS, titulado con distinción), combino investigación con usuarios, arquitectura de información, prototipado interactivo en Figma y sistemas de diseño escalables con dominio real de código (HTML5, CSS/SCSS, Angular y React), logrando entregas con estados completos y handoff sin fricción con ingeniería.',

  skills: [
    { title: 'UX & Discovery', items: 'Investigación con usuarios · Arquitectura de información · User Flows · Wireframing · Pruebas de usabilidad · Benchmarking' },
    { title: 'UI & Sistemas', items: 'Figma (Auto Layout, Variantes, Variables/Tokens) · Design Systems · Prototipado Hi-Fi · Diseño responsive · Accesibilidad (WCAG)' },
    { title: 'Herramientas', items: 'Figma · FigJam · Adobe XD · Illustrator · Photoshop · Storybook · Dev Mode' },
    { title: 'Puente Técnico', items: 'HTML5 · CSS3 / SCSS · Angular · React / Next.js · TypeScript · Trabajo ágil en células Scrum' }
  ],

  roles: [
    {
      title: 'Diseñador UI/UX',
      company: 'BC Tecnología · Banco Consorcio (Proyecto iCambios)',
      dates: 'nov. 2022 – oct. 2023',
      bullets: [
        'Diseño end-to-end de la plataforma transaccional de compra y venta de divisas iCambios dentro de la célula ágil Dune.',
        'Investigación con usuarios, arquitectura de información, mapeo de flujos, wireframing y prototipado interactivo de alta fidelidad en Figma.',
        'Evolución y aplicación del Design System corporativo, documentando variantes, estados de borde y especificaciones para handoff con ingeniería.'
      ],
      tech: ['Figma', 'UX Research', 'Design System', 'Prototipado Hi-Fi', 'User Flows', 'Handoff']
    },
    {
      title: 'Diseñador UI/UX',
      company: 'Agilesoft · ESVAL',
      dates: 'jun. 2023 – ago. 2023',
      bullets: [
        'Rediseño de experiencia de usuario para plataformas internas de gestión operativa en proceso de transformación digital.',
        'Definición de flujos de interacción y construcción de componentes modulares en Figma enfocados en claridad visual y eficiencia de tarea.'
      ],
      tech: ['Figma', 'UI Modular', 'Diseño de Interacción', 'Usabilidad']
    },
    {
      title: 'Arquitectura de Interfaz & Data Viz (UI / Frontend)',
      company: 'Ideatech · Agrosuper (SID)',
      dates: 'dic. 2025 – feb. 2026',
      bullets: [
        'Diseño de la arquitectura de pantallas y experiencia operativa para planta industrial: 4 módulos principales y 10 submódulos.',
        'Diseño de dashboards de visualización de datos de alta densidad con ECharts y sistema de vistas modulares sobre MUI y Next.js 16.'
      ],
      tech: ['Arquitectura UI', 'Data Visualization', 'MUI Design System', 'ECharts', 'Next.js 16']
    },
    {
      title: 'Líder de Producto, UI & Frontend',
      company: 'BrainTech (SaaS Telemetría y Flotas)',
      dates: 'feb. 2025 – nov. 2025',
      bullets: [
        'Definición de experiencia de usuario y diseño de interfaz para dashboards B2B de operación, telemetría y costos.',
        'Alineación directa con stakeholders y liderazgo del paso de prototipo a código productivo en Next.js y TypeScript.'
      ],
      tech: ['Product Design', 'Dashboards B2B', 'Design-to-Code', 'Next.js']
    },
    {
      title: 'Especialista UI & Frontend Bancario',
      company: 'Imagemaker (Banco Santander) & Orbis Data (Banco BCI)',
      dates: 'jun. 2024 – ene. 2025',
      bullets: [
        'Traducción rigurosa de flujos complejos en Figma (inversión APV en Santander y factoraje Confirming en BCI) a interfaces modulares en Angular.',
        'Cuidado de jerarquía visual, microinteracciones, estados de validación financiera en tiempo real y consistencia con sistemas de diseño bancarios.'
      ],
      tech: ['Figma a Código', 'Design Systems Bancarios', 'UI Pixel-Perfect', 'Angular', 'SCSS']
    }
  ],

  earlier: [
    { label: 'Analista UX / Funcional & Prototipado UI · Grupo MOK', detail: 'abr. 2022 – ago. 2022 · Prototipado en Figma y Adobe XD y workshops para HDI Seguros, Entel, Cardiff, Magalu y Scotia.' },
    { label: 'Diseñador de Componentes UI & Full-Stack · BC Tecnología (BanChile Inversiones)', detail: 'may. 2021 – feb. 2022 · Componentes UI en Angular/Modyo y co-construcción del sistema de diseño.' },
    { label: 'UI Mobile (React Native) · Walmart Chile', detail: 'abr. 2019 – jul. 2019 · Experiencia móvil y ergonomía de uso para operación retail en tienda.' },
    { label: 'Diseñador & Maquetador Web · RAYA, BLANCO ESTUDIO, Cursor S.A., Toteat, TMN, Advante', detail: '2014 – 2016 · Diseño digital corporativo, dirección visual, identidad y maquetación responsive.' }
  ],

  projects: [
    {
      title: 'Consorcio · Plataforma iCambios',
      description: 'Caso fintech de compra y venta de divisas en tiempo real: investigación, arquitectura de flujos, prototipo interactivo de alta fidelidad en Figma y handoff sobre Design System.',
      tech: 'Figma · UX Research · Design System · Prototipado Hi-Fi'
    },
    {
      title: 'Colegio London · Plataforma Institucional & Admisión',
      description: 'Experiencia multi-dispositivo (Desktop, Tablet, Mobile) para comunidad de 550+ familias, con jerarquía editorial accesible y asistente conversacional.',
      tech: 'Responsive UI/UX · Accesibilidad · Arquitectura de Información · React 19'
    },
    {
      title: 'LearningMusicPlus · Plataforma de Aprendizaje Musical',
      description: 'Sistema de diseño adaptable con modo claro/oscuro basado en tokens CSS y seguimiento visual de progreso orientado a retención.',
      tech: 'Design Tokens · Dark/Light Theme · UI Design · Angular'
    }
  ],

  education: [
    {
      title: 'Técnico Nivel Superior en Desarrollo & Diseño Web',
      institution: 'Universidad de Las Américas',
      dates: '2011 – 2015'
    },
    {
      title: 'Técnico en Programación Computacional (Titulado con Distinción)',
      institution: 'Instituto Profesional San Sebastián / CIISA',
      dates: '2016 – 2020'
    }
  ],

  languages: []
};
