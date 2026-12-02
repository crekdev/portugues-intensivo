# Português em 16 semanas

Sitio estático con un programa intensivo de 16 semanas para que hispanohablantes aprendan a escuchar y hablar portugués de Brasil desde cero.

## Estructura

```
portugues-intensivo/
├── index.html          Estructura de la página
├── css/style.css       Estilos (tema claro y oscuro, responsive, impresión)
├── js/data.js          Contenido: semanas, videos, lecturas, series, recursos
├── js/app.js           Lógica: renderizado, avance, filtros, reproductor
└── assets/img/         Logo y favicon (SVG)
```

## Cómo usarlo

- **Abrir directo:** doble clic en `index.html`. Todo funciona; si un video no se reproduce dentro del sitio, usa «Abrir en YouTube».
- **Con servidor local (recomendado):** en esta carpeta ejecuta `python3 -m http.server 8000` y abre http://localhost:8000
- **Publicarlo:** sube la carpeta a GitHub Pages o arrástrala a Netlify Drop.

## Personalizar

Todo el contenido vive en `js/data.js`. Puedes cambiar tareas, agregar videos (solo necesitas el ID de YouTube) o sumar lecturas sin tocar el HTML.

## Avance

Las tareas marcadas y la fecha de inicio se guardan en el `localStorage` del navegador. No se envía nada a ningún servidor. El botón «Borrar mi avance» limpia las tareas.
