# Meliben Donitas 🍩

Landing page para **Meliben Donitas**, una pastelería artesanal de Gregorio de Laferrere, Buenos Aires. Muestra sus productos y permite hacer pedidos por WhatsApp.

Es un proyecto real que desarrollé para aprender React mientras estudio Desarrollo de páginas web y aplicaciones.

## 🔗 Ver la página

**[Abrir Meliben Donitas](https://meliben.donitas.workers.dev)**

## Qué tiene

- Menú que en el celular se convierte en menú hamburguesa
- Portada y cartel de promociones de temporada
- Productos, combos para eventos y bombones
- Galería de fotos con visor para ampliarlas
- Guía de cómo pedir y pie con los datos de contacto
- Botones de WhatsApp con el mensaje ya escrito
- Diseño adaptado a computadora y celular

## Tecnologías

- [React](https://react.dev) y [Vite](https://vite.dev)
- JavaScript (JSX)
- CSS con variables, Flexbox y Grid
- ESLint
- Publicado en Cloudflare Workers

## Cómo correrlo en tu computadora

Se necesita [Node.js](https://nodejs.org) 22.12 o superior.

```bash
git clone https://github.com/TU-USUARIO/meliben-donitas.git
cd meliben-donitas
npm install
npm run dev
```

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Levanta el servidor de desarrollo |
| `npm run build` | Genera la versión final en `dist/` |
| `npm run preview` | Muestra la versión final en local |
| `npm run lint` | Revisa el código |

## Estructura

```
src/
├── assets/       Logo, fotos y galería
├── components/   Las partes de la página
├── data/         Textos, productos y contacto
├── App.jsx       Arma la página
└── index.css     Colores y estilos generales
```

## Cómo actualizar el contenido

- **Productos, combos, bombones, promo y pasos:** archivos de `src/data/`
- **WhatsApp:** `src/data/contacto.js` (y el número visible en `src/components/Pie.jsx`)
- **Galería:** copiar las fotos en `src/assets/galeria/`

Con cada `git push` a `main`, Cloudflare publica los cambios.

## Autor

Desarrollado por **Enzo Nicolás Parise**.

Las fotos, el logo y la marca pertenecen a Meliben Donitas.
