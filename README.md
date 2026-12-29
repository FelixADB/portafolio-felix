# Portafolio de Felix Díaz Bernabé

Desarrollado con **React 19**, **Vite 7**, **Tailwind CSS 4**, **Motion**, **Lucide React**, **React Icons** y **country-flag-icons**.

## Comandos

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # genera dist/
npm run preview # previsualiza dist/
```

## Variables de entorno

Copia `.env.example` a `.env` y define tu clave para el formulario de contacto:

```bash
VITE_WEB3FORMS_KEY=tu_clave_de_web3forms
```

Configura la misma variable en tu plataforma de despliegue (Vercel, Netlify, Cloudflare Pages, etc.).

## Estructura

```text
public/
├── docs/                  # CV y certificados PDF descargables
├── img/                   # capturas WebP de proyectos, ESIN GROUP y logo TECSUP
├── logo/                  # fd-logo-transparente.svg y fd-favicon-32.svg
└── foto-felix2.webp       # retrato optimizado (768×1024)
src/
├── App.jsx
├── hooks.js               # useSeccionActiva
├── index.css              # tokens @theme, @layer base y @layer components
├── main.jsx
├── data/
│   ├── index.js           # perfil, redes sociales, secciones y datos de Sobre mí
│   ├── esin.js            # datos de ESIN GROUP (Experiencia)
│   ├── proyectos.js       # proyectos principales y complementarios
│   ├── tecnologias.js     # categorías e iconos del cubo 3D
│   ├── formacion.js       # formación académica y certificaciones
│   └── contacto.js        # asuntos, ubicación y disponibilidad
└── components/
    ├── layout/            # Header (barra fija + drawer móvil), Footer
    ├── sections/          # Hero, SobreMi, Experiencia, Proyectos,
    │                      # Tecnologias (cubo 3D), Formacion, Contacto
    └── ui/                # Logo, SocialLinks, Reveal, Cursor, Chips,
                           # Modal, ProyectoModal, ProyectoEnlaces,
                           # Galeria, ImagenConFallback
```

## Escala tipográfica de referencia

- **Título de sección**: `text-4xl sm:text-5xl`
- **Subtítulo o encabezado**: `text-xl sm:text-2xl`
- **Texto descriptivo**: `text-sm sm:text-base`
- **Texto complementario / metadatos**: `text-xs sm:text-sm`

## Estado actual

Todas las secciones están implementadas y listas para producción: `Hero`, `SobreMi`, `Experiencia`, `Proyectos`, `Tecnologias`, `Formacion`, `Contacto`, `Header` y `Footer`.
