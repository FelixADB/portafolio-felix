# Portafolio de Felix Díaz Bernabé

Desarrollado con **React 19**, **Vite 7**, **Tailwind CSS 4**, **Motion**, **Lucide React** y **React Icons**.

## Comandos

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # genera dist/
npm run preview # previsualiza dist/
```

## Estructura

```text
public/
├── favicon.svg
├── foto-felix2.webp       # retrato optimizado (768×1024)
├── img/esin/              # capturas WebP de ESIN GROUP
└── CV_Felix_Diaz.pdf      # pendiente de agregar para habilitar la descarga
src/
├── App.jsx
├── hooks.js               # useSeccionActiva
├── index.css              # tokens @theme, @layer base y @layer components
├── main.jsx
├── data/
│   ├── index.js           # perfil, redes sociales, secciones y datos de Sobre mí
│   └── esin.js            # datos de ESIN GROUP (Experiencia / Proyectos)
└── components/
    ├── layout/            # Header, Footer
    ├── sections/          # Hero, SobreMi, Experiencia
    └── ui/                # Logo, SocialLinks, Reveal, EtiquetaSeccion, Cursor,
                           # Modal, Galeria, ImagenConFallback
```

## Escala tipográfica de referencia

- **Título de sección**: `text-4xl sm:text-5xl`
- **Subtítulo o encabezado**: `text-xl sm:text-2xl`
- **Texto descriptivo**: `text-sm sm:text-base`
- **Texto complementario / metadatos**: `text-xs sm:text-sm`

## Estado actual

- Implementados: `Header`, `Hero`, `SobreMi`, `Experiencia` y `Footer`.
- Pendientes (marcadores): `Proyectos`, `Tecnologías`, `Formación` y `Contacto`.
