import { Profile } from '../../models/profile.model';
import { CONTACT } from '../contact.data';
import { JOBS } from '../jobs.data';
import { PROJECTS } from '../projects.data';
import { TRACKS_FRONTEND } from '../tech-tracks.data';

export const FRONTEND_PROFILE: Profile = {
  id: 'frontend',
  themeClass: '',

  meta: {
    title: 'Ignacio Díaz · Desarrollador Front-end',
    description: 'Portafolio de Ignacio Díaz, desarrollador front-end en Santiago de Chile. Interfaces para banca, industria y SaaS con React, Next.js, Angular y TypeScript.'
  },

  contact: CONTACT,

  nav: {
    brandName: 'Ignacio Díaz',
    role: 'Desarrollador Front-end',
    cvHref: 'cv-ignacio-diaz.pdf',
    cvLabel: 'Descargar CV',
    cvDownload: true
  },

  hero: {
    badge: 'Disponible para nuevos proyectos',
    firstName: 'Ignacio',
    lastName: 'Díaz',
    subtitleLead: 'Apasionado por el frontend',
    flipWords: ['React', 'Next.js', 'Angular', 'TypeScript', 'React'],
    bio: 'Interfaces para banca, industria y SaaS: desde flujos de inversión hasta paneles de planta y gestión de flotas. Componentes reutilizables, integración de APIs y pruebas de interfaz.',
    photo: 'ignacio.jpg',
    ctaPrimary: { label: 'Ver trayectoria', fragment: 'experiencia' },
    ctaSecondary: { label: 'Contacto', fragment: 'contacto' },
    floatingTitle: 'Interfaces web',
    floatingSubtitle: 'Angular · React'
  },

  marquee: ['Angular', 'TypeScript', 'React', 'CSS', 'RxJS', 'React Native', 'Componentes', 'Pruebas de interfaz'],

  manifesto: {
    watermark: 'Angular',
    eyebrow: 'Por qué Angular',
    quoteLead: 'Claro para quien lo usa. ',
    quoteAccent: 'Claro para quien lo mantiene',
    quoteTail: '.',
    narrative: 'Angular ofrece una estructura común para separar la lógica de la vista, reutilizar componentes y mantener aplicaciones a medida que crecen.',
    principles: [
      { title: 'Orden antes que magia', desc: 'Una estructura clara le gana a la solución ingeniosa que nadie entiende después.' },
      { title: 'Trabajo honesto', desc: 'Poner sobre la mesa lo que se sabe, lo que falta por resolver y lo que se puede entregar.' },
      { title: 'En equipo', desc: 'Compartir decisiones y dejar el código listo para que otra persona pueda seguir el trabajo.' }
    ],
    timeline: {
      titlebar: 'angular — timeline',
      icon: 'angular',
      label: 'Angular',
      subtitle: '2010 → hoy · hitos del framework',
      chips: [{ label: 'TypeScript', badge: 'TS' }, { label: 'RxJS' }, { label: 'Signals' }],
      versions: [
        { year: '2010', version: 'AngularJS', detail: 'El comienzo de todo. MVC en el cliente.' },
        { year: '2016', version: 'Angular 2+', detail: 'Reescritura total. TypeScript, componentes y RxJS.' },
        { year: '2020', version: 'Ivy Engine (v9)', detail: 'Compilador más rápido y bundles más pequeños.' },
        { year: '2023', version: 'Standalone (v15+)', detail: 'Adiós NgModules. Signals y arquitectura simple.' },
        { year: '2026', version: 'Angular 18+', detail: 'Control flow nativo, deferrable views, zoneless.' }
      ]
    }
  },

  about: {
    eyebrow: 'Enfoque',
    title: 'Perfil',
    bioHtml: 'Experiencia en <strong>desarrollo frontend con React, Next.js, Angular y TypeScript</strong>. La formación en diseño web complementa el trabajo con sistemas de diseño, componentes y estados de interfaz. La integración de servicios se aborda desde el cliente, con foco en los flujos que usa cada persona.',
    photo: 'sobre-mi.jpg',
    photoAlt: 'Ignacio trabajando en una reunión remota',
    hudTag: '● REC · CAM_01',
    photoBadge: 'Reunión de equipo',
    stats: [
      { value: 15, suffix: '+', label: 'años en la web' },
      { value: 15, label: 'roles en la trayectoria' }
    ],
    dualLeft: 'Vistas',
    dualRight: 'Código',
    dualLabel: 'De la pantalla al código reutilizable',
    statusTitle: 'Disponible',
    statusSub: 'para nuevos proyectos'
  },

  stack: {
    eyebrow: 'Herramientas',
    title: 'Stack técnico',
    description: 'Herramientas para desarrollar interfaces, conectarlas a servicios y probar su comportamiento.',
    cards: [
      {
        icon: 'code', title: 'Frameworks y lenguajes', tone: ['var(--accent-1)', 'var(--accent-soft)'],
        items: [
          { label: 'Angular', primary: true }, { label: 'TypeScript' }, { label: 'React' },
          { label: 'Next.js' }, { label: 'React Native' }
        ]
      },
      {
        icon: 'code', title: 'Estado e integración', tone: ['var(--accent-2)', 'var(--accent-mid)'],
        items: [
          { label: 'RxJS', primary: true }, { label: 'Signals' }, { label: 'Redux' },
          { label: 'Consumo de APIs REST' }, { label: 'Jest' }
        ]
      },
      {
        icon: 'design', title: 'Interfaz y estilos', tone: ['var(--accent-mid)', 'var(--accent-1)'],
        items: [
          { label: 'HTML y CSS', primary: true }, { label: 'SCSS' }, { label: 'Angular Material' },
          { label: 'Tailwind CSS' }, { label: 'Diseño adaptable' }
        ]
      }
    ]
  },

  projects: {
    eyebrow: 'Proyectos personales',
    title: 'Proyectos',
    description: 'Dos aplicaciones web para distintos usos: admisión escolar y cursos de música.',
    items: PROJECTS
  },

  experience: {
    eyebrow: 'Trayectoria',
    title: 'Experiencia Profesional',
    description: 'Experiencia en productos web y móviles. Cada tarjeta detalla las responsabilidades y las tecnologías del proyecto.',
    jobs: JOBS
  },

  techEvolution: { tracks: TRACKS_FRONTEND },

  footer: {
    headingLead: 'Proyectos y',
    headingAccent: 'colaboraciones',
    description: 'Contacto para proyectos de interfaces web y móviles, por correo o videollamada.',
    note: 'Hecho con Angular, café y pocas horas de sueño.'
  },

  crossLinks: []
};
