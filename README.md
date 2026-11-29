# Valentina Creativa — Astro

Landing page de Valentina Creativa reconstruida a partir del PDF de referencia.

## Requisitos

- Node.js 20.3 o superior (recomendado: versión LTS).
- npm.

## Instalación

```bash
npm install
cp .env.example .env
npm run dev
```

Abrir la URL que muestra Astro (normalmente `http://localhost:4321`).

## Comandos

| Comando | Acción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run check` | Comprobación de tipos y componentes Astro |
| `npm run build` | Genera el sitio estático en `dist/` |
| `npm run preview` | Previsualiza la compilación |

## Arquitectura

El proyecto combina **arquitectura limpia** y **vertical slicing**:

```text
src/
├── app/                       # Composición de la aplicación
│   └── config/                # Configuración pública
├── features/                  # Funcionalidades organizadas por dominio
│   ├── home/
│   │   └── ui/                # Hero y composición de portada
│   ├── collection/
│   │   ├── domain/             # Tipos y reglas del catálogo
│   │   ├── application/        # Casos de uso
│   │   ├── infrastructure/     # Fuente de datos/repositorio
│   │   └── ui/                 # Tarjetas, filtros y carrusel
│   ├── benefits/
│   ├── how-to-buy/
│   ├── social/
│   └── call-to-action/
├── shared/                     # Elementos reutilizables y transversales
│   ├── domain/
│   ├── ui/
│   └── styles/
├── layouts/
└── pages/
```

### Reglas de dependencia

- `domain` no depende de Astro, del navegador ni de infraestructura.
- `application` depende de contratos y modelos del dominio.
- `infrastructure` implementa los contratos del dominio.
- `ui` consume casos de uso/datos preparados; no contiene reglas de negocio.
- `shared` contiene piezas realmente transversales, no lógica específica de una sección.
- `pages` compone funcionalidades; no implementa la lógica de cada una.

### Vertical slices

Cada carpeta de `features/` representa una capacidad funcional independiente. Se puede ampliar o extraer a otro proyecto sin reorganizar toda la aplicación.

## Personalización

### 1. Enlaces externos

Editar `.env` o las variables de entorno del despliegue. Los enlaces se centralizan en `src/app/config/site.ts`.

### 2. Productos

Editar `src/features/collection/infrastructure/data/products.ts`. El catálogo está desacoplado de las tarjetas y del carrusel.

### 3. Imágenes y marca

Los archivos SVG de `public/assets/` son recursos provisionales vectoriales creados para esta primera versión. Sustituirlos por los originales conservando sus nombres o actualizar las rutas en los componentes.

Para una reproducción realmente pixel-perfect hacen falta los archivos fuente del diseño: logotipo vectorial, tipografías y fotografías/ilustraciones originales. El PDF permite reconstruir la composición, pero no recuperar con fidelidad todos esos recursos.

### 4. Estilos

- Tokens globales: `src/shared/styles/tokens.css`
- Estilos globales: `src/shared/styles/global.css`
- Estilos de cada sección: junto a sus componentes Astro.

## Decisiones de diseño

- Sitio estático: no necesita servidor ni base de datos para esta landing.
- Los productos y enlaces se gestionan como datos, no están incrustados en la estructura visual.
- El filtrado de colección es progresivo y funciona en el navegador.
- No se introduce un framework de componentes cliente: Astro entrega HTML y CSS, con JavaScript nativo solo donde aporta interacción.
- Los botones externos abren Etsy/redes en una pestaña nueva con `rel="noopener noreferrer"`.

## Próximos pasos recomendados

1. Reemplazar los recursos provisionales por los originales.
2. Confirmar URL real de Etsy y redes.
3. Ajustar tipografías y medidas comparando en el navegador con el PDF.
4. Incorporar imágenes reales y metadatos/SEO definitivos.
5. Si el catálogo crece, sustituir el repositorio local por un CMS o API sin cambiar la UI.
