import { Project } from '../models/project.model';

export const PROJECTS: Project[] = [
  {
    title: 'Colegio London',
    tagline: 'Sitio institucional y admisión desde cualquier pantalla',
    description: 'Interfaz en React para consultar información del colegio y acceder a admisiones. Vistas adaptadas a escritorio, tablet y móvil, con metadatos por página para facilitar su indexación.',
    tech: ['React', 'Vite', 'TypeScript', 'Diseño adaptable', 'SEO técnico'],
    year: '2026',
    imageUrl: 'london-college.png'
  },
  {
    title: 'LearningMusicPlus',
    tagline: 'Aprende piano, guitarra y bajo a tu ritmo',
    description: 'Aplicación en Angular para recorrer cursos de música y retomar las lecciones donde quedaron. La interfaz usa variables CSS para cambiar entre modo claro y oscuro.',
    tech: ['Angular', 'Tailwind CSS', 'Angular Material', 'SCSS'],
    year: '2025',
    imageUrl: 'learningmusicplus.jpg'
  }
];
