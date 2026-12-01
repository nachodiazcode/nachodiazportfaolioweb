# Portafolio

Portafolio de desarrollo de interfaces web y móviles, hecho con Angular 18.

El sitio en producción es https://nachodiazcode.netlify.app/. Netlify compila este repo.

La portada `/` es el único perfil publicado. Las antiguas rutas de perfil y de CV redirigen a `/`.

## Dónde se edita el texto

Los textos de la portada están en `src/app/data/`.

- `profiles/frontend.profile.ts`: portada, manifiesto, sobre mí, stack y pie.
- `jobs.data.ts` y `projects.data.ts`: experiencia profesional y proyectos.
- `tech-tracks.data.ts`: línea de tiempo de tecnologías (`TRACKS_FRONTEND`).
- `contact.data.ts`: correo, ciudad y redes.

La educación, los certificados y los testimonios se editan en `education.component.ts` y `testimonials.component.ts`.

El botón de CV descarga `public/cv-ignacio-diaz.pdf`. Para actualizarlo, edita `herramientas/cv/cv.html`, imprime en A4 con los fondos activados y reemplaza el PDF público y la copia en `herramientas/cv/cv.pdf`.

## Temas

La paleta magenta y violeta de la portada vive en `:root` en `src/styles.css`. Los componentes leen esos tokens.

`hero-background` y `stack-background` son canvas. No pueden usar `var(--token)`, así que al iniciar leen el color ya computado del `<body>`.

## Navegación

Los enlaces a secciones usan `routerLink` con `fragment` para respetar la base de la aplicación.

El scroll lo hace `ScrollService`. La sección Stack no se pega arriba. Queda bajo el navbar, con un tercio del aire libre sobre el contenido. El spy del navbar usa el mismo cálculo. Si se desfasan, Stack se marca activa cuando todavía no llegó.

`public/_redirects` usa `/* /index.html 200` para que Angular reciba las rutas antiguas y pueda redirigirlas a la portada.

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

Compila con `--base-href /portfolio2026/`, copia `index.html` sobre `404.html` y empuja la rama `gh-pages`. El `404.html` permite que Angular reciba las rutas antiguas. El enlace al PDF es relativo para que apunte al archivo dentro del subdirectorio.
