# navidad-secreta

Experiencia web editorial para leer una historia navideña en 18 capítulos.

## Requisitos

- Node.js y npm

## Desarrollo

```sh
npm install
npm run dev
```

## Producción

```sh
npm run build
npm run preview
```

Los capítulos y sus páginas se gestionan desde `src/data/chapters.js`. El calendario usa la zona horaria `America/Santo_Domingo`; el progreso de lectura se guarda localmente en el navegador.

## Despliegue en Netlify

Conecta el repositorio de GitHub en Netlify y selecciona la rama `main`. La configuración de `netlify.toml` define:

- Build command: `npm run build`
- Publish directory: `dist`

La regla SPA de `netlify.toml` permite abrir y actualizar directamente rutas de React Router. La aplicación no requiere variables de entorno ni un servicio backend.
