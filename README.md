# zarzmra

Landing page responsive en español para zarzmra, enfocada en vender páginas web para negocios. Está construida con React, Vite, Tailwind CSS y `lucide-react`.

## Edición rápida

La mayoría de los cambios de contenido se hacen en [`src/data/siteContent.ts`](src/data/siteContent.ts). Ahí puedes editar:

- textos del hero, navegación y llamadas a la acción;
- enlaces de correo o anclas;
- imágenes de la sección de presentación;
- videos, descripciones, nombres y botones de los casos de estudio.

La estructura visual está separada en `src/App.tsx` y los componentes reutilizables viven en `src/components/`. Los colores y animaciones globales se encuentran en `src/styles/index.css`.

## Desarrollo

```bash
npm install
npm run dev
```

El build de producción se genera con `npm run build`.
