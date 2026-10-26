# Portafolio

Angular 18. Una plantilla, tres portafolios y un CV.

El sitio en producción es https://nachodiazcode.netlify.app/. Netlify compila este repo.

| Ruta | Qué es | Tema en el `<body>` |
|---|---|---|
| `/` | Frontend | el de `:root`, magenta / violeta |
| `/fullstack` | Full-stack | `theme-node` |
| `/uxui` | UX/UI, tema cuaderno | `theme-sketch` |
| `/cv-fullstack` | CV en A4, para imprimir a PDF | `theme-node` |

Cualquier otra ruta vuelve a `/`.

`/`, `/fullstack` y `/uxui` montan el mismo componente, `src/app/pages/portfolio/`. Lo que cambia es el `Profile` que cada ruta pone en `data`, en `src/app/app.routes.ts`. El CV es otra página.

## Dónde se edita el texto

Lo que cambia entre perfiles está en `src/app/data/`, no en las plantillas.

- `profiles/frontend.profile.ts`, `profiles/fullstack.profile.ts`, `profiles/uxui.profile.ts`. Hero, cinta, manifiesto, sobre mí, stack, títulos de sección y pie. Cada perfil trae sus cargos y sus proyectos.
- `jobs.data.ts` y `jobs-fullstack.data.ts`. La misma trayectoria. En fullstack está contada desde el servidor. Cargos, empresas y fechas son los mismos.
- `projects.data.ts` y `projects-fullstack.data.ts`.
- `tech-tracks.data.ts`. La línea de tiempo de evolución tecnológica. `TRACKS_FRONTEND` y `TRACKS_FULLSTACK`.
- `cv-fullstack.data.ts`. El contenido de `/cv-fullstack`.
- `contact.data.ts`. Mail, ciudad y redes. Lo usan los tres perfiles y el CV.

Educación, certificados y testimonios no van en el perfil. Son iguales en los tres. Están en `education.component.ts` y `testimonials.component.ts`.

Hay dos CV, y no son lo mismo:

- Frontend y UX/UI descargan `public/cv-ignacio-diaz.pdf`. El HTML que lo arma está en `herramientas/cv/cv.html`, con las fuentes al lado. No entra al build de Angular. Si cambia el currículum, se regenera el PDF y se reemplaza ese archivo.
- `/cv-fullstack` es una hoja A4 en el propio sitio. Imprimir y guardar como PDF. El texto sale de `cv-fullstack.data.ts`.

## Temas

Los colores viven en `src/styles.css`.

`:root` es Frontend. `body.theme-node` lo reemplaza para Full-stack. `body.theme-sketch`, más abajo en el mismo archivo, es el cuaderno de `/uxui`: papel, grafito, el único tema claro. Las manuscritas de ese perfil (`Patrick Hand`, `Dancing Script`) se piden en `fontsHref` del perfil UX/UI, así las otras dos rutas no las descargan.

Los componentes leen tokens. Un color que se ve mal en un solo perfil se corrige en el bloque de ese tema, no en el componente.

`hero-background` y `stack-background` son canvas. No pueden usar `var(--token)`, así que al iniciar leen el color ya computado del `<body>`.

## Navegación

Los anclas no van con `href="#id"`. Hay un `<base href="/">`, y un fragmento suelto se resuelve contra esa base: desde `/fullstack`, `#inicio` te saca a `/`. Los links usan `routerLink` con `fragment`.

El scroll lo hace `ScrollService`. La sección Stack no se pega arriba. Queda bajo el navbar, con un tercio del aire libre sobre el contenido. El spy del navbar usa el mismo cálculo. Si se desfasan, Stack se marca activa cuando todavía no llegó.

`public/_redirects` tiene `/* /index.html 200`. Netlify es estático. Sin esa regla, entrar directo a `/fullstack` o refrescar ahí devuelve 404 y el router no arranca.

## Cómo correrlo

Node 22. Es la versión que fija `netlify.toml`.

```bash
npm install
npm start
```

http://localhost:4200/

`npm run build` deja el sitio en `dist/portfolio/browser`. Eso es lo que publica Netlify (`netlify.toml`: `npm run build`, carpeta `dist/portfolio/browser`).

## GitHub Pages

`npm run deploy` no es el deploy de producción. Sigue en `package.json` por si hay que volver a publicar el subdirectorio.

Compila con `--base-href /portfolio2026/`, copia `index.html` sobre `404.html` y empuja la rama `gh-pages`. Pages no entiende las rutas de Angular: el `404.html` es el fallback para que `/portfolio2026/fullstack` cargue igual. Con ese `base href`, el PDF del CV no puede empezar con `/`. Una barra inicial apunta a la raíz del dominio, no a la carpeta del sitio.
