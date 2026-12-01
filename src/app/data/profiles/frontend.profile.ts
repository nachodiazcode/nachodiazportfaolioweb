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
    quoteLead: 'Claro para quien lo usa. ',
    quoteAccent: 'Claro para quien lo mantiene',
    quoteTail: '.',
    narrative: 'Angular, en la web, y React Native, en el móvil, son la base: una estructura que otra persona puede seguir. React, Vue 3 y Next.js entran cuando el producto ya vive en ese ecosistema o cuando el encargo lo pide.',
    principles: [
      { title: 'Orden antes que magia', desc: 'Una estructura clara le gana a la solución ingeniosa que nadie entiende después.' },
      { title: 'Trabajo honesto', desc: 'Poner sobre la mesa lo que se sabe, lo que falta por resolver y lo que se puede entregar.' },
      { title: 'En equipo', desc: 'Compartir decisiones y dejar el código listo para que otra persona pueda seguir el trabajo.' }
    ],
    strengths: {
      featuredLabel: 'La base',
      secondaryLabel: 'También en el stack',
      principlesLabel: 'Principios',
      featured: [
        {
          name: 'Angular',
          realm: 'Web',
          note: 'Estructura para separar la lógica de la vista, reutilizar componentes y mantener aplicaciones a medida que crecen.'
        },
        {
          name: 'React Native',
          realm: 'Móvil',
          note: 'Componentes y estado con la misma disciplina, en aplicaciones para iOS y Android.'
        }
      ],
      secondary: [
        { name: 'React', note: 'Interfaces web cuando el equipo y el producto ya están en ese ecosistema.' },
        { name: 'Vue 3', note: 'Cuando el proyecto pide su reactividad y una entrada más directa.' },
        { name: 'Next.js', note: 'Aplicaciones React con enrutado, datos y render del lado del servidor.' }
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
      'El frontend es la parte de un producto digital que una persona ve y usa: pantallas, controles y la respuesta a cada gesto. Un flujo de inversión, un panel de planta o un formulario de admisión viven en esa capa.',
      'No se reduce al aspecto. También es la estructura de la página, los estilos, el estado que muestra la interfaz y el intercambio con los servicios. Si los datos cambian, la vista tiene que cambiar. Si alguien confirma una acción, esa acción tiene que llegar al sistema sin ambigüedad.'
    ],
    duelKicker: 'Misma capa, dos puntos de partida',
    duelIntro: 'Angular reúne la aplicación. React se concentra en la interfaz. Cuatro decisiones alcanzan para leer la diferencia.',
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
          text: 'Enrutado, formularios, llamadas HTTP y el CLI vienen en el mismo proyecto. La aplicación se compone con componentes autónomos: un módulo ya no es obligatorio.'
        },
        right: {
          title: 'Biblioteca',
          text: 'Resuelve la interfaz. El enrutado, los datos y la estructura de la aplicación se eligen aparte, a menudo dentro de un framework.'
        }
      },
      {
        left: {
          title: 'TypeScript',
          text: 'Es el lenguaje del framework. Los tipos acompañan al componente, a los servicios y a lo que recibe la plantilla.'
        },
        right: {
          title: 'JavaScript',
          text: 'La biblioteca parte de JavaScript. TypeScript es muy habitual en los proyectos y no es un requisito de la herramienta.'
        }
      },
      {
        left: {
          title: 'Plantillas',
          text: 'El marcado es HTML, separado de la clase. Los enlaces y el control de flujo se escriben en la plantilla.'
        },
        right: {
          title: 'JSX',
          text: 'El marcado vive en el componente, como una expresión del lenguaje. La vista y la lógica se leen juntas.'
        }
      },
      {
        left: {
          title: 'Signals',
          text: 'La plantilla lee señales. En un formulario, el enlace puede mantener al día la pantalla y el modelo a la vez.'
        },
        right: {
          title: 'Hooks',
          text: 'El estado se guarda con hooks, como useState, y baja a la vista por props. No hay un enlace de ida y vuelta integrado.'
        }
      }
    ],
    mobile: {
      realm: 'Móvil',
      name: 'React Native',
      text: 'El mismo modelo de componentes y de hooks, fuera del navegador. En iOS y Android dibuja vistas nativas, no HTML, y los datos siguen yendo en un solo sentido.'
    },
    companionsLabel: 'También en la web',
    companions: [
      {
        name: 'Vue 3',
        text: 'La vista va en una plantilla y el estado, en la Composition API. Se puede adoptar de a poco, sin traer todo el esqueleto de una aplicación grande.'
      },
      {
        name: 'Next.js',
        text: 'Framework sobre React. Suma enrutado por archivos, carga de datos y render en el servidor, en el cliente o generado de antemano.'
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
