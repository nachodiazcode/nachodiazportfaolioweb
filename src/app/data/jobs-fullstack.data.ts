import { Job } from '../models/job.model';

/**
 * Misma trayectoria real que JOBS (mismos cargos, empresas y fechas),
 * pero con las descripciones reenfocadas hacia backend, datos,
 * arquitectura e infraestructura.
 */
export const JOBS_FULLSTACK: Job[] = [
  { title: "Desarrollador FullStack", company: "Ideatech", dates: "dic. 2025 – feb. 2026", duration: "3 meses", isDesign: false,
    description: "Desarrollador full-stack a cargo de la digitalización operativa de planta para Agrosuper. Diseñé una arquitectura escalable con Next.js 16, dividida en 4 módulos y 10 submódulos operacionales. Resolví la visualización de datos de alto volumen con ECharts, modelé esquemas en PostgreSQL y construí servicios REST desacoplados en Node.js para garantizar alta disponibilidad en piso industrial.",
    tech: ["Node.js", "Next.js 16", "PostgreSQL", "REST APIs", "TypeScript", "ECharts"], logoUrl: "ideatech-logo.png" },

  { title: "Líder de Desarrollo Full-Stack", company: "BrainTech", dates: "feb. 2025 – nov. 2025", duration: "10 meses", isDesign: false,
    description: "Liderazgo técnico de plataformas SaaS: definición de la arquitectura de servicios, contratos de API, estándares de código y pipelines de CI/CD sobre Docker y AWS. Mentoría al equipo, revisión de código y decisiones técnicas discutidas directamente con los stakeholders del negocio.",
    tech: ["NestJS", "Node.js", "PostgreSQL", "Docker", "AWS", "CI/CD"] },

  { title: "Desarrollador Front-end", company: "Imagemaker", dates: "sept. 2024 – ene. 2025", duration: "5 meses", isDesign: false,
    description: "Especialista frontend en el producto de inversión y APV de Santander Chile. Lideré la implementación de vistas críticas en Angular 15, coordinando contratos de API con el equipo backend de Spring Boot. Prioricé la predictibilidad del software mediante arquitectura reactiva con RxJS y una cultura de pruebas con Jest al 85 % de cobertura.",
    tech: ["Angular 15", "Spring Boot", "RxJS", "REST APIs", "Jest", "TypeScript"], logoUrl: "im-cyan.png", projectImageUrl: "santander-apv.png", projectTitle: "Santander APV Móvil" },

  { title: "Desarrollador Front-end", company: "Orbis Data", dates: "jun. 2024 – ago. 2024", duration: "3 meses", isDesign: false,
    description: "Desarrollo del microfrontend de liquidez empresarial (Confirming) en Angular 14. Responsable del algoritmo de cálculo y profiling financiero en cliente para evaluación de facturas en tiempo real. Colaboración directa con UX/UI para traducir flujos de Figma a componentes modulares y entrega continua sobre Jenkins.",
    tech: ["Angular 14", "TypeScript", "Microfrontends", "REST APIs", "Jenkins"], logoUrl: "orbisdata.png", projectImageUrl: "orbisdata-project.png", projectTitle: "Bci Confirming" },

  { title: "Diseñador UI/UX", company: "BC Tecnología", dates: "nov. 2022 – oct. 2023", duration: "1 año", isDesign: true,
    description: "Diseño de experiencias para productos bancarios y financieros, definiendo flujos, estados de datos y casos de error junto a los equipos de desarrollo. Una etapa que me dejó el hábito de pensar el sistema desde la persona que lo va a usar.",
    tech: ["Figma", "UX Research", "Design System"], logoUrl: "bctecnologia.png", projectImageUrl: "bctecnologia-consorcio.png", projectTitle: "Consorcio - Proyecto iCambios" },

  { title: "Diseñador UI/UX", company: "BC Tecnología", dates: "jun. 2023 – ago. 2023", duration: "3 meses", isDesign: true,
    description: "Diseño de interfaces y flujos para nuevas funcionalidades, con entrega de prototipos y assets listos para desarrollo.",
    tech: ["Figma", "Prototyping", "UI Design"], logoUrl: "bctecnologia.png" },

  { title: "Analista de software", company: "Grupo MOK", dates: "abr. 2022 – ago. 2022", duration: "5 meses", isDesign: false,
    description: "Análisis funcional y técnico: levantamiento de requerimientos, modelado de procesos y consultas SQL para validar datos y respaldar decisiones. Fui el puente entre negocio y desarrollo para dejar claro el alcance de cada entrega.",
    tech: ["SQL", "UML", "Análisis funcional", "Documentación"], logoUrl: "mok.png", projectImages: ['mok-1.jpg', 'mok-2.png', 'mok-3.png', 'mok-4.png'], projectTitle: "Plataformas Digitales MOK" },

  { title: "Desarrollador Full-Stack", company: "BC Tecnología", dates: "may. 2021 – feb. 2022", duration: "10 meses", isDesign: false,
    description: "Desarrollo full-stack de aplicaciones empresariales en Java: servicios REST, integración con sistemas internos y bases de datos relacionales, y mantenimiento de aplicaciones en producción para clientes corporativos. Aquí aprendí lo que cuesta cambiar un sistema que ya está vivo.",
    tech: ["Java", "Spring", "REST APIs", "SQL", "Angular"], logoUrl: "bctecnologia.png" },

  { title: "Desarrollador Front-end (React Native)", company: "Walmart Chile", dates: "abr. 2019 – jul. 2019", duration: "4 meses", isDesign: false,
    description: "Aplicaciones móviles para el ecosistema retail de Walmart, integradas a sus servicios backend: consumo de APIs, manejo de estado con Redux y control de errores de red en escenarios de tráfico alto y conectividad irregular.",
    tech: ["React Native", "Redux", "REST APIs", "JavaScript"], logoUrl: "walmart.png", projectImages: ['walmart-1.png', 'walmart-2.png', 'walmart-3.png'], projectTitle: "Proyectos Walmart" },

  { title: "Desarrollador front-end", company: "Cursor S.A.", dates: "dic. 2015 – mar. 2016", duration: "4 meses", isDesign: false,
    description: "Desarrollo de sitios y aplicaciones web con consumo de APIs vía AJAX, trabajo con metodologías ágiles y foco en dejar código mantenible para quien viniera después.",
    tech: ["JavaScript", "AJAX", "HTML", "CSS"], logoUrl: "cursor.png" },

  { title: "Desarrollador de WordPress", company: "BLANCO ESTUDIO", dates: "oct. 2015 – dic. 2015", duration: "3 meses", isDesign: false,
    description: "Desarrollo de temas a medida en PHP sobre WordPress, con consultas a MySQL y optimización de tiempos de carga para clientes corporativos.",
    tech: ["PHP", "WordPress", "MySQL"], logoUrl: "blanco.png" },

  { title: "Desarrollador de WordPress", company: "RAYA", dates: "jul. 2015 – sept. 2015", duration: "3 meses", isDesign: false,
    description: "Construcción de sitios en WordPress: desarrollo en PHP, integración de plugins y ajustes sobre la base de datos del sitio.",
    tech: ["PHP", "WordPress", "MySQL"], logoUrl: "raya.jpg" },

  { title: "Desarrollador Angular", company: "Toteat", dates: "mar. 2015 – jun. 2015", duration: "4 meses", isDesign: false,
    description: "Funcionalidades para una plataforma de gestión gastronómica: vistas conectadas a APIs REST que sostenían la operación diaria de los locales, con foco en que nada se cayera en hora punta.",
    tech: ["Angular", "TypeScript", "REST APIs"], logoUrl: "toteat.jpg" },

  { title: "Diseñador y Desarrollador Web", company: "TMN Consultores", dates: "mar. 2014 – abr. 2014", duration: "2 meses", isDesign: false,
    description: "Sitios corporativos de punta a punta: desde la conceptualización visual hasta la implementación y publicación.",
    tech: ["HTML", "CSS", "WordPress", "PHP"], logoUrl: "tmnconsultores.png" },

  { title: "Práctica profesional", company: "Advante Digital", dates: "ene. 2014 – mar. 2014", duration: "3 meses", isDesign: false,
    description: "Primeros pasos en proyectos reales: apoyo en desarrollo web y maquetación bajo la supervisión del equipo senior.",
    tech: ["HTML", "CSS", "JavaScript"], logoUrl: "advante.png" }
];
