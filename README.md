# ¡Felices 51 años, papá! · Antony Nativel Salcedo Chávez

Este proyecto es un regalo web interactivo hecho con todo mi corazón para celebrar el cumpleaños número 51 de mi papá, **Antony Nativel Salcedo Chávez**, el **11 de diciembre de 2026** (nacido en 1975 en el campo del Sur de Nariño).

La página está diseñada como un libro ilustrado del campo nariñense lleno de color, movimiento y naturaleza viva. Todo está redactado desde mi voz como su hijo, Antony Stiven Salcedo Rodríguez, junto a mi mamá Maricel, mi hermana Sara Sofía, mi abuela Elba y nuestros animales de la casa: Blue, Rafa, Luna, Aurora y el recuerdo de Gary.

## Qué hay dentro de este regalo

- **Portada de bienvenida en ventana ilustrada:** nubes en movimiento, montañas verdes de Nariño, stickers botánicos y festivos, chibi familiar con torta 51, lluvia de confeti y entrada opcional escuchando *Mi Viejo* de Piero.
- **Cursor de hoja estacional:** una hoja dibujada que cambia de color según la estación (Primavera, Verano Cafetal, Otoño e Invierno Andino) y va soltando hojitas animadas mientras mueves el cursor o tocas la pantalla. Puedes cambiar de estación en la barra superior cuando quieras.
- **Inicio tipo scrapbook:** Polaroids inclinadas con cinta washi, tarjeta giratoria 3D entre tu foto de joven y tu foto en moto Honda, contador animado de 0 a 51 años y línea de tiempo de 1975 a 2026.
- **Tu historia y nuestra familia:** línea de tiempo ilustrada con seis capítulos y tarjetas Polaroid clicables para ampliar de toda la familia y las mascotas.
- **Álbum de 97 fotografías reales:** todas renombradas y optimizadas en WebP, con visor interactivo de postales favoritas, filtros por etapa y por persona, y visor ampliado global accesible desde cualquier foto del sitio.
- **Videos caseros:** tres grabaciones optimizadas con póster WebP que pausan automáticamente la música de fondo al reproducirse.
- **51 razones por las que te amo, papá:** buscador, filtros por tema, botón sorpresa y tarjetas numeradas una por cada año de tu vida.
- **Sobre con sello y carta abierta:** al abrirse despliega mi carta escrita sobre papel rayado de cuaderno.
- **Radio Cafetal con 29 portadas reales:** reproductor completo y mini-reproductor fijo en la esquina inferior izquierda, mostrando la portada original extraída de los metadatos de cada MP3, ecualizador en vivo, modo aleatorio, repetición y dedicatoria por pista.

## Tecnologías utilizadas

- **React 19** y **TypeScript** sobre **Vite 6**
- **Tailwind CSS v4** con estética de cuento ilustrado y bordes cálidos
- **Framer Motion** y **Canvas 2D** para animaciones de resorte, naturaleza ambiental y lluvia de hojas
- **Canvas Confetti** y **Lucide React**
- **Python (Pillow)** y **FFmpeg** para optimizar las 97 fotos, los 3 videos, las 29 pistas MP3 y extraer las 29 portadas originales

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

## Despliegue en GitHub Pages y Vercel

El proyecto usa rutas relativas (`base: './'` en `vite.config.ts` y `import.meta.env.BASE_URL`), así que funciona igual en la raíz de Vercel y en la subcarpeta de GitHub Pages.

- **GitHub Pages:** al hacer `git push` a `main`, el flujo `.github/workflows/deploy.yml` compila y publica `dist/` automáticamente.
- **Vercel:** importa el repositorio y Vercel toma la configuración de `vercel.json`.

Hecho con todo mi amor para el mejor papá del mundo, Antony Nativel Salcedo Chávez.
