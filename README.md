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
