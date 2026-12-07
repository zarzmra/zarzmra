# zarzmra

Landing page responsive en español para vender páginas web a negocios locales y proyectos remotos. La marca se escribe siempre como `zarzmra` y el identificador visual es `zz`.

Repositorio oficial: [github.com/zarzmra/zarzmra](https://github.com/zarzmra/zarzmra) · actualmente configurado como privado.

Para trabajar desde otra computadora:

```bash
git clone https://github.com/zarzmra/zarzmra.git
cd zarzmra
npm install
```

El proyecto está construido con React, Vite, TypeScript, Tailwind CSS y `lucide-react`. No tiene backend, base de datos ni formulario propio: las conversiones se realizan por correo y WhatsApp.

## Inicio rápido

Requisitos: Node.js y npm.

```bash
npm install
npm run dev
```

El servidor de desarrollo usa el puerto `3000`:

```text
http://localhost:3000
```

Para comprobar la versión de producción:

```bash
npm run build
npm run preview
```

El build genera la carpeta `dist/`. Esa carpeta es un resultado generado; no se edita manualmente ni se sube como fuente del proyecto.

## Cómo está estructurado

```text
zarzmra/
├── src/
│   ├── App.tsx                 # Estructura visual de toda la landing
│   ├── main.tsx                # Punto de entrada de React
│   ├── components/
│   │   ├── ActionButton.tsx    # Botón reutilizable de llamada a la acción
│   │   └── BrandMark.tsx       # Marca visual `zz`
│   ├── data/
│   │   └── siteContent.ts      # Textos, precios, enlaces, clientes y FAQ
│   └── styles/
│       └── index.css           # Estilos globales y animaciones
├── public/
│   ├── favicon.svg             # Favicon del navegador
│   ├── zarzmra-mark.svg        # Asset principal de la marca
│   └── manus-routes.json       # Ruta pública principal `/`
├── index.html                  # Metadata SEO y carga del favicon
├── package.json                # Scripts y dependencias directas
├── package-lock.json           # Versiones exactas instaladas
├── tailwind.config.js          # Configuración de Tailwind
├── vite.config.ts              # Configuración de Vite
├── tsconfig*.json              # Configuración de TypeScript
├── app.config.ts               # Configuración del proyecto para la plataforma
├── brand-spec.md               # Dirección visual de la marca
├── site-audit.md               # Notas de auditoría y referencias
├── TODO.md                     # Entregables y pendientes
└── README.md                   # Esta guía
```

## Dónde editar cada cosa

### Edición normal: `src/data/siteContent.ts`

Este es el archivo principal para editar contenido. Ahí se encuentran:

- nombre de marca y abreviatura visual;
- navegación y enlaces internos;
- precios y mensajes de venta;
- textos del hero;
- servicios;
- clientes y enlaces del portafolio;
- pasos del proceso y condiciones de pago;
- preguntas frecuentes;
- textos y botones de contacto;
- enlace de WhatsApp y asuntos de correo.

La intención es que los cambios comerciales y editoriales se hagan aquí, sin tocar la estructura de React.

### Cambios visuales: `src/App.tsx`

Este archivo contiene los componentes de la página:

- `Hero`: portada y primera llamada a la acción;
- `Services`: servicios principales y bloque de Apps y sistemas;
- `Portfolio`: lista de trabajos y clientes;
- `Process`: proceso, pagos y tiempos;
- `FAQ`: preguntas desplegables con `<details>` nativo;
- `Contact`: cierre de conversión con WhatsApp y correo;
- `Nav` y `MobileMenu`: navegación de escritorio y móvil;
- `MexicoCityTime`: reloj en hora de Ciudad de México.

Edita `App.tsx` sólo cuando necesites cambiar la composición, el layout, los componentes, los breakpoints o el comportamiento de la interfaz.

### Estilos globales: `src/styles/index.css`

Aquí se mantienen:

- tipografía base;
- fondo y selección de texto;
- degradados del hero;
- animación de entrada;
- optimización `content-visibility` para secciones fuera del primer viewport;
- estados del FAQ;
- reducción de movimiento para usuarios con `prefers-reduced-motion`.

Los estilos específicos de cada bloque están escritos principalmente como clases Tailwind dentro de `App.tsx`.

### Assets públicos

- `public/favicon.svg`: favicon que aparece en la pestaña del navegador.
- `public/zarzmra-mark.svg`: asset reutilizable del logotipo.
- `index.html`: contiene el `<title>`, metadata y referencia a `/favicon.svg`.

Si se reemplaza un asset, conserva el mismo nombre o actualiza todas sus referencias.

## Variables y reglas que deben respetarse

### Marca

- Usar `zarzmra` siempre en minúsculas.
- Usar `zz` en minúsculas como marca corta o icono.
- No reintroducir `Axion Studio`.
- No presentar el negocio como una plataforma de crecimiento de marcas. El foco es vender páginas web.

### Oferta y precios

La información comercial actual debe mantenerse consistente en hero, proceso, FAQ y contacto:

- `Desde $600 MXN al mes`.
- Primer periodo de 3 meses: `$1,800 MXN`.
- Primer pago: `$900 MXN` para iniciar y preparar la vista previa.
- Segundo pago: `$900 MXN` antes de publicar.
- Después del primer periodo: `$600 MXN al mes`.
- Hosting y ediciones mínimas incluidos.
- Se publica usando un subdominio.
- Un rediseño completo se cotiza aparte.
- No se integran pasarelas de pago en la oferta estándar.
- Los botones pueden dirigir a WhatsApp o redes sociales.
- Apps, sistemas, ecosistemas y automatizaciones se cotizan por separado.

Si cambia un precio o una condición, busca y actualiza todas sus apariciones, no sólo la tarjeta principal.

### Enlaces

- Los enlaces internos usan IDs como `#projects`, `#process`, `#faq` y `#contact`.
- Si cambias un ID en `App.tsx`, actualiza también `navigation` y cualquier botón que lo utilice.
- Los correos `mailto:` contienen asuntos codificados. Usa `%20` para espacios y conserva la codificación URL.
- El enlace de WhatsApp usa formato internacional sin espacios, paréntesis ni guiones:

```text
https://wa.me/525654731620?text=...
```

- Si se cambia el número, actualiza el valor de `links.whatsapp` y comprueba el enlace desde móvil y escritorio.
- Los enlaces externos del portafolio se abren en otra pestaña mediante `target="_blank"` y `rel="noreferrer"`.

### Hora de Ciudad de México

En `MexicoCityTime` debe conservarse:

```ts
timeZone: 'America/Mexico_City'
```

No sustituirlo por la hora del sistema, una zona fija como `UTC-6` ni una hora escrita manualmente. La zona IANA permite que el navegador calcule la hora correcta.

### Contenido editable y tipos

`siteContent.ts` usa tipos TypeScript como `NavigationItem`, `Service`, `PortfolioItem` y `FAQItem`. Si agregas o quitas propiedades de estos objetos, actualiza también el tipo y el componente que las renderiza.

La directiva `satisfies` ayuda a detectar errores sin perder la inferencia de tipos. No la elimines sin una razón clara.

## Qué se puede editar con libertad

- Textos de títulos, descripciones y etiquetas.
- Precios, siempre que se actualicen en todas las secciones relacionadas.
- Preguntas y respuestas del FAQ.
- Nombres, categorías, soluciones y enlaces del portafolio.
- Asuntos de correo y mensaje inicial de WhatsApp.
- Favicon y asset de marca, conservando sus referencias.
- Clases Tailwind para ajustar espaciado, tamaños y responsive, después de probar los breakpoints.

## Qué editar con cuidado

- `App.tsx`: cambiar el orden o eliminar una sección puede romper la navegación.
- IDs `top`, `projects`, `process`, `faq` y `contact`.
- La numeración visual de las secciones (`1` a `5`). Está escrita en los componentes.
- `siteContent.services.items`: actualmente los primeros tres servicios se muestran como ofertas principales y el cuarto como bloque destacado de “Apps y sistemas”. Si cambias el orden del array, cambiará esa jerarquía visual.
- `siteContent.process.steps`: el proceso espera pasos con `number`, `title` y `description`.
- `siteContent.portfolio.items`: cada cliente necesita `name`, `category`, `solution` y `href`.
- `siteContent.faq.items`: cada pregunta debe tener `question` y `answer`, y la pregunta debe ser única porque se usa como `key` de React.
- `src/styles/index.css`: cambios globales pueden afectar toda la página y el rendimiento.
- `package.json` y `package-lock.json`: no cambiar versiones o dependencias sin ejecutar instalación, build y pruebas.
- `public/manus-routes.json`: debe seguir declarando la ruta principal `/`.
- `app.config.ts`: pertenece a la configuración de la plataforma; no cambiarlo para editar contenido de la landing.

## Qué no editar manualmente

- `dist/`: se regenera con `npm run build`.
- `node_modules/`: se regenera con `npm install`.
- `.git/`: contiene el historial del repositorio.
- Archivos generados en caches o resultados temporales.
- El número de WhatsApp o correo sólo debe cambiarse cuando exista una instrucción explícita para actualizar los datos de contacto.

## Flujo seguro para hacer cambios

1. Edita primero `src/data/siteContent.ts` si el cambio es de texto, precio, enlace o cliente.
2. Edita `src/App.tsx` sólo si necesitas modificar estructura o comportamiento visual.
3. Ejecuta el servidor:

   ```bash
   npm run dev
   ```

4. Revisa desktop y móvil, especialmente los botones, el FAQ, la sección de contacto y los enlaces.
5. Ejecuta la validación:

   ```bash
   npm run build
   git diff --check
   ```

6. Comprueba que no haya errores en la consola del navegador.
7. Revisa el diff antes de guardar:

   ```bash
   git diff --stat
   git diff
   ```

8. Haz un commit descriptivo y sincroniza con la rama correspondiente:

   ```bash
   git add <archivos-modificados>
   git commit -m "Describe the change"
   git push origin main
   ```

   El comando `git add` debe incluir los archivos realmente modificados; el ejemplo anterior es sólo ilustrativo.

## Checklist antes de publicar

- [ ] La marca sigue escrita como `zarzmra`.
- [ ] El icono sigue siendo `zz`.
- [ ] Los precios son iguales en hero, proceso, FAQ y contacto.
- [ ] El flujo `$900 + $900` está explicado correctamente.
- [ ] El enlace de WhatsApp abre el número correcto.
- [ ] Los asuntos de correo siguen funcionando.
- [ ] La navegación lleva a secciones existentes.
- [ ] Las tarjetas del portafolio tienen enlaces válidos.
- [ ] La hora muestra Ciudad de México.
- [ ] La página funciona en móvil, tablet y escritorio.
- [ ] `npm run build` termina sin errores.
- [ ] `git diff --check` no muestra problemas.
- [ ] No se subieron secretos, tokens ni archivos generados.

## Nota sobre el comando de commit

Reemplaza `<archivos-modificados>` por las rutas que realmente hayan cambiado, por ejemplo:

```bash
git add src/data/siteContent.ts src/App.tsx
```
