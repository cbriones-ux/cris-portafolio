# Portafolio de Cristian Briones

Vercel publica la carpeta `Portafolio_Cristian_v10_ComoyComo_NUEVO` como sitio estático.
El contenido se prepara con Node.js sin paquetes externos.

- Los proyectos de portada y sus filas de imágenes se editan en `obras.mjs`.
- Las cinco muestras conceptuales están en `muestras.json`.
- `medidas.json` contiene los anchos y altos originales para reservar espacio y alinear los pares.
- `generar.mjs` contiene la navegación, presentación, selección de miniaturas, pies de página y plantillas.
- Los medios se guardan en la carpeta `assets` del sitio. El CSS y JavaScript también se editan en la carpeta pública.

Desde la raíz del repositorio, ejecuta `node fuente/generar.mjs` al cambiar las plantillas o los datos.
Guarda los HTML generados junto a los cambios de fuente. Para comprobar el sitio, ejecuta
`python3 -m http.server 8080 --directory Portafolio_Cristian_v10_ComoyComo_NUEVO` y abre http://localhost:8080/.
