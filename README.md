# ¡Felices 51 años, papá! · Antony Nativel Salcedo Chávez

Este proyecto es un regalo web interactivo creado para celebrar el cumpleaños número 51 de mi papá, **Antony Nativel Salcedo Chávez**, el **11 de diciembre de 2026** (nacido en 1975 en el campo del Sur de Nariño).

La página reúne nuestra música, nuestras fotografías familiares, tres videos caseros muy queridos y una carta abierta escrita desde el corazón de su hijo, Antony Stiven Salcedo Rodríguez, junto a mamá Maricel, mi hermana Sara Sofía, la abuela Elba y nuestros animales de la casa: Blue, Rafa, Luna, Aurora y el recuerdo de Gary.

## Qué encontrarás en la página

- **Portada de obsequio independiente:** pantalla de bienvenida inspirada en el amanecer cafetero del Sur de Nariño, con chibis familiares animados, confeti al presionar el botón principal y entrada opcional con la canción *Mi Viejo* de Piero.
- **Inicio y contador de vida:** recorrido animado de 0 a 51 años y de 1975 a 2026, acompañado de una tarjeta 3D que gira entre su retrato actual y una foto de su juventud.
- **Raíces del campo y familia:** homenaje a su historia de esfuerzo en el campo desde niño, su rectitud y su sabiduría, seguido de las tarjetas de toda la familia y las mascotas.
- **Galería de 97 fotografías reales:** cada foto está optimizada en WebP, renombrada por momento y acompañada de una dedicatoria propia. Incluye carrusel de postales favoritas, filtros por capítulo y por persona, y visor ampliado con soporte táctil.
- **Cine familiar en casa:** tres videos transcodificados para carga rápida en web, pausando automáticamente la música de fondo cuando se reproduce alguno.
- **Sobre interactivo 3D y carta:** sobre sellado con lacre que se abre al tocarlo para mostrar la carta completa.
- **Reproductor completo y mini-reproductor fijo:** lista de 29 canciones dedicadas con control de volumen, modo aleatorio, repetición, ecualizador animado en vivo y acceso desde la esquina inferior izquierda en cualquier parte del recorrido.
- **Chibis arrastrables y cursor con partículas:** stickers ilustrados a partir de nuestras fotos reales que reaccionan al tacto o al clic, muestran mensajes rotativos y siguen el movimiento en computadora o celular.

## Tecnologías utilizadas

- **React 19** y **TypeScript** sobre **Vite 6**
- **Tailwind CSS v4** para diseño responsivo
- **Framer Motion** para animaciones de resorte y transiciones fluidas
- **Canvas 2D** para fondos vivos de cafetales, luciérnagas y estelas de partículas
- **Canvas Confetti** y **Lucide React**
- **Python (Pillow)** y **FFmpeg** para la optimización previa de las 97 fotos, los 3 videos y las 29 pistas de audio

## Estructura del proyecto

```text
Pagina proyecto/
├── .github/workflows/deploy.yml   # Despliegue automático en GitHub Pages
├── public/
│   ├── favicon.svg                # Ícono de pestaña y aplicación
│   └── media/
│       ├── canciones/             # 29 MP3 optimizados y numerados
│       ├── chibis/                # 6 stickers WebP transparentes de la familia
│       ├── fotos/
│       │   ├── full/              # 97 fotos WebP en alta definición
│       │   └── thumbs/            # 97 miniaturas WebP para carga veloz
│       └── videos/                # 3 videos MP4 H.264 con póster WebP
├── src/
│   ├── components/
│   │   ├── effects/               # Cursor, partículas, fondos 3D y chibis
│   │   ├── layout/                # Barra fija, divisores, pie y botón subir
│   │   ├── player/                # Mini-reproductor inferior izquierdo
│   │   ├── sections/              # Inicio, Raíces, Galería, Videos, Carta y Música
│   │   └── welcome/               # Portada inicial de regalo
│   ├── context/AudioContext.tsx   # Estado compartido de la música
│   ├── data/                      # Textos, familia, fotos, videos y canciones
│   └── utils/assets.ts            # Resolución de rutas relativas para Pages y Vercel
├── index.html
├── package.json
├── vercel.json
└── vite.config.ts
```

## Cómo ejecutarlo en local

1. Instala las dependencias dentro de `Pagina proyecto`:

```bash
npm install
```

2. Inicia el servidor de desarrollo:

```bash
npm run dev
```

3. Compila la versión de producción en `dist/`:

```bash
npm run build
```

## Despliegue en Vercel y GitHub Pages

El proyecto usa rutas relativas (`base: './'` en Vite y `import.meta.env.BASE_URL` en el código), por lo que funciona igual en la raíz de Vercel o en la subcarpeta del repositorio en GitHub Pages.

- **GitHub Pages:** al hacer `git push` a la rama `main`, el flujo `.github/workflows/deploy.yml` compila y publica la carpeta `dist/` automáticamente.
- **Vercel:** basta con importar el repositorio en Vercel; la configuración en `vercel.json` define `npm run build`, salida `dist/` y caché prolongado para `/media/*`.

Hecho con todo el amor del mundo para el mejor papá, Antony Nativel Salcedo Chávez.
