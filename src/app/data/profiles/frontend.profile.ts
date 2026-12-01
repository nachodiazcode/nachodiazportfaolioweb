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

  marquee: ['Angular', 'TypeScript', 'React', 'Vue 3', 'Next.js', 'React Native', 'CSS', 'RxJS'],

  manifesto: {
    watermark: 'Oficio',
    eyebrow: 'El criterio',
    quoteLead: 'Simple. Claro.',
    quoteAccent: 'Mantenible',
    quoteTail: '.',
    narrative: 'Angular sostiene la web y React Native el móvil; Vue y React entran cuando el producto ya vive ahí.',
    principles: [
      { title: 'Orden antes que magia', desc: 'Una estructura que se puede seguir.' },
      { title: 'Trabajo honesto', desc: 'Lo que se sabe, lo que falta y lo que se puede entregar.' },
      { title: 'En equipo', desc: 'Código listo para que otra persona continúe.' }
    ],
    strengths: {
      tools: [
        { name: 'Angular', icon: 'angular', tone: '#DD0031', mark: 'Principal', note: 'La base de la web.' },
        { name: 'Vue', icon: 'vue', tone: '#42b883', note: 'Reactividad, cuando hace falta.' },
        { name: 'React', icon: 'react', tone: '#61dafb', note: 'Si el producto ya está ahí.' },
        { name: 'React Native', icon: 'native', tone: '#8ae7ff', mark: 'Móvil', note: 'iOS y Android, mismo criterio.' }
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
          { label: 'Vue 3' }, { label: 'Next.js' }, { label: 'React Native' }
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

  frontendGuide: {
    eyebrow: 'La interfaz',
    title: '¿Qué es frontend?',
    paragraphs: [
      'Lo que una persona ve y usa: pantallas, estado y la conexión con los servicios.'
    ],
    duelKicker: 'Misma capa, dos puntos de partida',
    duelIntro: '',
    left: {
      name: 'Angular',
      logo: 'angular',
      realm: 'Web',
      line: 'Framework · TypeScript'
    },
    right: {
      name: 'React',
      logo: 'react',
      realm: 'Web',
      line: 'Biblioteca · JavaScript'
    },
    rows: [
      {
        left: {
          title: 'Framework',
          text: 'Todo en el proyecto.'
        },
        right: {
          title: 'Biblioteca',
          text: 'Solo la interfaz.'
        }
      },
      {
        left: {
          title: 'TypeScript',
          text: 'Lenguaje de serie.'
        },
        right: {
          title: 'JavaScript',
          text: 'Lenguaje de partida.'
        }
      },
      {
        left: {
          title: 'Plantillas',
          text: 'HTML aparte.'
        },
        right: {
          title: 'JSX',
          text: 'Marcado y lógica.'
        }
      },
      {
        left: {
          title: 'Signals',
          text: 'La vista lee el estado.'
        },
        right: {
          title: 'Hooks',
          text: 'El estado baja a la vista.'
        }
      }
    ],
    mobile: {
      realm: 'Móvil',
      name: 'React Native',
      text: 'Vistas nativas, no HTML.'
    },
    companionsLabel: 'También en la web',
    companions: [
      {
        name: 'Vue 3',
        text: 'Plantilla y reactividad.'
      },
      {
        name: 'Next.js',
        text: 'React, rutas y servidor.'
      }
    ]
  },

  footer: {
    headingLead: 'Proyectos y',
    headingAccent: 'colaboraciones',
    description: 'Contacto para proyectos de interfaces web y móviles, por correo o videollamada.',
    note: 'Hecho con Angular, café y pocas horas de sueño.'
  },

  crossLinks: []
};
