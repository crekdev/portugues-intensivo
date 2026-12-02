# Português em 16 semanas

Sitio estático con un programa intensivo de 16 semanas para que hispanohablantes aprendan a escuchar y hablar portugués de Brasil desde cero.

## Estructura

```
portugues-intensivo/
├── index.html          Programa de 16 semanas
├── frases.html         Frases para repetir: conversaciones con audio y role-play
├── css/style.css       Estilos (tema claro y oscuro, responsive, impresión)
├── js/data.js          Contenido: semanas, videos, lecturas, series, recursos
├── js/app.js           Lógica: renderizado, avance, filtros, reproductor
├── js/frases-data.js   Contenido de Frases: respuestas, conversaciones, bloques, muletillas
├── js/frases.js        Lógica de Frases: audio pt-BR, repetir, role-play, avance
└── assets/img/         Logo y favicon (SVG)
```

## Cómo usarlo

- **Abrir directo:** doble clic en `index.html`. Todo funciona; si un video no se reproduce dentro del sitio, usa «Abrir en YouTube».
- **Con servidor local (recomendado):** en esta carpeta ejecuta `python3 -m http.server 8000` y abre http://localhost:8000
- **Publicarlo:** sube la carpeta a GitHub Pages o arrástrala a Netlify Drop.

## Personalizar

El contenido del programa vive en `js/data.js` y el de la página de frases en `js/frases-data.js`. Puedes cambiar tareas, agregar videos (solo necesitas el ID de YouTube) o sumar lecturas sin tocar el HTML.

## Avance

Las tareas marcadas y la fecha de inicio se guardan en el `localStorage` del navegador. No se envía nada a ningún servidor. El botón «Borrar mi avance» limpia las tareas.

## Frases para repetir

La página `frases.html` usa la voz en portugués de Brasil del navegador (Web Speech API), así que no necesita archivos de audio. El sonido depende del dispositivo: Chrome trae «Google português do Brasil», Safari/iOS trae «Luciana» y Edge trae voces «Natural». Si no hay voz pt-BR instalada, la página lo avisa.

Modos de práctica en cada conversación: escuchar, repetir frase a frase, role-play (el audio dice la otra parte y te deja tu turno) y ocultar el portugués para decirlo mirando solo el español. Las conversaciones completadas se cuentan en `localStorage`.
