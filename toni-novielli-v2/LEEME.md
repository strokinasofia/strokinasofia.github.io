# Web de Toni Novielli

Versión con la cadena 3D. Sitio estático, sin instalación ni dependencias externas. `index.html` va en la raíz, junto a la carpeta `assets/`.

La portada ocupa una sola pantalla. Trabajo, vídeo, sobre mí y contacto son páginas aparte, y cada una tiene su enlace, por ejemplo `toninovielli.com/#trabajo` o `toninovielli.com/#solace`.

- `index.html`: los textos, las tarjetas de trabajo y de vídeo, y los enlaces del pie. Para añadir otra red, copia un enlace de `<p class="links">`.
- `assets/style.css`: todo el diseño (colores, tipografía, espacios).
- `assets/projects.js`: las fotos y los vídeos de cada proyecto.
- `assets/site.js`: el comportamiento (páginas, luz clara u oscura, visor, formulario).
- `assets/3d/cadena.js`: la cadena. La lista `COLGANTES` dice qué cuelga, en qué orden y adónde lleva.
- `assets/3d/colgantes.js`, `toni.glb` (el muñeco de Toni) y `gorra.glb` (su gorra): los modelos 3D. `three.*` y `GLTFLoader.js` son la librería three.js (licencia MIT).
- `assets/fotos`: cada foto en dos tamaños, `nombre.webp` y `nombre-720.webp`. Las `tira-<proyecto>.webp` son la franja que sale en la casilla de trabajo y en lo alto de cada proyecto.
- `assets/video`: cada vídeo con su imagen de portada, `nombre.mp4` y `nombre.jpg`.
- `assets/toni-novielli-portfolio.pdf`: el portfolio que se descarga con los botones "PDF". Para actualizarlo, guarda el nuevo con el mismo nombre.
- `assets/fonts`: Inter y Space Grotesk, licencia abierta (OFL).

El formulario abre el correo de quien escribe con el mensaje ya preparado. No guarda ni envía datos por su cuenta.

La cadena necesita un servidor web. Si se abre `index.html` con doble clic, o el navegador no tiene 3D, sale una imagen fija (`assets/3d/cadena.webp`).
