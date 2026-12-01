# Lanzamiento temporal — Valentina Creativa

La portada temporal está implementada en `src/pages/index.astro` y su diseño en `src/features/coming-soon/ui/ComingSoonPage.astro`.

- Se conserva el resto de funcionalidades y componentes actuales; no se han eliminado.
- Para volver a mostrar la landing completa, restaura el contenido anterior de `src/pages/index.astro` desde Git (o recupera el commit previo) y elimina la importación de `ComingSoonPage`.
- `astro.config.mjs` ya utiliza `https://valentinacreativa.es` como URL canónica del sitio.

Antes de desplegar: ejecutar `npm ci`, `npm run check` y `npm run build` en un entorno con Node.js 20.3 o superior (recomendado Node LTS compatible con las dependencias).
