import { Job } from './job.model';
import { Project } from './project.model';
import { BrandSlug } from '../components/brand-logo/brand-logo.component';

/** Iconos disponibles para las tarjetas de la sección Stack. */
export type StackIcon = 'code' | 'server' | 'database' | 'cloud' | 'design';

export interface StackCard {
  icon: StackIcon;
  title: string;
  /**
   * Marcas que encabezan la tarjeta, dibujadas en su color. Solo se pintan en
   * el tema cuaderno: es ahí donde el color de marca contrasta contra el
   * grafito. En los temas oscuros la tarjeta sigue con su icono de línea.
   */
  logos?: BrandSlug[];
  /** Par de colores de la tarjeta; se inyectan como --card-1 / --card-2. */
  tone: [string, string];
  /** El primero puede marcarse como destacado. */
  items: { label: string; primary?: boolean }[];
}

export interface TechVersion {
  year: string;
  version: string;
  detail: string;
}

/** Herramienta de la sección Filosofía. */
export interface ManifestoTool {
  name: string;
  /** Ámbito corto. Solo en las fortalezas, p. ej. "Web" o "Móvil". */
  realm?: string;
  note: string;
  /** Color de marca. Solo borde, icono y brillo, sobre el fondo oscuro. */
  tone?: string;
  /** Etiqueta corta, p. ej. "Principal" o "Móvil". */
  mark?: string;
  icon?: 'angular' | 'vue' | 'react' | 'native';
}

export interface TechTrack {
  name: string;
  color: string;
  versions: TechVersion[];
}

/** Un lado de una fila del duelo (Angular o React). */
export interface FrontendDuelSide {
  title: string;
  text: string;
}

/** Nota corta: React Native, Vue 3 o Next.js. */
export interface FrontendNote {
  name: string;
  text: string;
}

/**
 * Sección «¿Qué es frontend?»: explicación breve y comparación del stack.
 * Opcional: solo el perfil que la declara la muestra.
 */
export interface FrontendGuide {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  duelKicker: string;
  duelIntro: string;
  left: { name: string; logo: BrandSlug; realm: string; line: string };
  right: { name: string; logo: BrandSlug; realm: string; line: string };
  rows: { left: FrontendDuelSide; right: FrontendDuelSide }[];
  mobile: FrontendNote & { realm: string };
  companionsLabel: string;
  companions: FrontendNote[];
}

export interface SectionHeader {
  eyebrow: string;
  title: string;
  description: string;
}

export interface ContactInfo {
  email: string;
  location: string;
  linkedin: string;
  github: string;
}

/**
 * Todo el contenido de una versión del portafolio.
 * La plantilla es única: cambiar de perfil cambia el contenido y el tema.
 * Lo que es un hecho de vida (educación, certificados, testimonios) no vive
 * aquí: es igual en los tres perfiles y se queda en su componente.
 */
export interface Profile {
  id: 'frontend' | 'fullstack' | 'uxui';

  /** Clase de tema aplicada al <body>. Vacío = paleta por defecto. */
  themeClass: string;

  /**
   * Hoja de fuentes propia del perfil, cargada solo al visitarlo. El tema
   * cuaderno usa manuscritas que no aparecen en los otros dos; declararlas
   * aquí evita cobrarle esa descarga a todo el mundo.
   */
  fontsHref?: string;

  meta: { title: string; description: string };

  contact: ContactInfo;

  nav: {
    brandName: string;
    role: string;
    cvHref: string;
    cvLabel: string;
    /** true = descarga un archivo; false = navega a una ruta interna. */
    cvDownload: boolean;
  };

  hero: {
    badge: string;
    firstName: string;
    lastName: string;
    subtitleLead: string;
    /** Palabras que rotan en el hero. La primera se repite al final para cerrar el loop. */
    flipWords: string[];
    bio: string;
    photo: string;
    /** `fragment` y no href: con <base href> un "#id" suelto se resuelve contra
     *  el base y perdería la ruta actual (/fullstack → /). */
    ctaPrimary: { label: string; fragment: string };
    ctaSecondary: { label: string; fragment: string };
    floatingTitle: string;
    floatingSubtitle: string;
  };

  /** Cinta infinita bajo el hero. */
  marquee: string[];

  manifesto: {
    /** Palabra gigante de fondo. */
    watermark: string;
    eyebrow: string;
    quoteLead: string;
    quoteAccent: string;
    quoteTail: string;
    narrative: string;
    principles: { title: string; desc: string }[];
    /**
     * Cuando está, la sección muestra una fila de frameworks
     * en lugar de la línea de tiempo.
     */
    strengths?: {
      tools: ManifestoTool[];
    };
    /** Tarjeta de línea de tiempo. La usan los perfiles que cuentan una cronología. */
    timeline?: {
      /** Texto de la barra de título estilo macOS. */
      titlebar: string;
      icon: 'angular' | 'node';
      label: string;
      subtitle: string;
      /** Chips del pie de la tarjeta; `badge` dibuja el cuadradito de color. */
      chips: { label: string; badge?: string }[];
      versions: TechVersion[];
    };
  };

  about: {
    eyebrow: string;
    title: string;
    /** Admite HTML simple (<strong>). */
    bioHtml: string;
    photo: string;
    photoAlt: string;
    hudTag: string;
    photoBadge: string;
    stats: { value: number; suffix?: string; label: string }[];
    dualLeft: string;
    dualRight: string;
    dualLabel: string;
    statusTitle: string;
    statusSub: string;
  };

  stack: SectionHeader & { cards: StackCard[] };

  projects: SectionHeader & { items: Project[] };

  experience: SectionHeader & { jobs: Job[] };

  techEvolution: { tracks: TechTrack[] };

  /** Explicación de la capa frontend y comparación del stack. */
  frontendGuide?: FrontendGuide;

  footer: {
    headingLead: string;
    headingAccent: string;
    description: string;
    note: string;
  };

  /** Enlaces a los otros perfiles. Con tres universos, uno solo dejaba
   *  siempre a un tercero inalcanzable desde el pie de página. */
  crossLinks: { label: string; route: string }[];
}
