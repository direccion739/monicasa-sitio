# Monicasa, maison des langues - sitio web

Sitio estatico (FR en la raiz, EN en /en/, ES en /es/). Se publica en CanSpace con Git Version Control.
No guardar aqui contrasenas, claves ni datos de alumnos.

## Publicacion
- Desde el 19 dic 2026 ya no existe el sitio de prueba (prueba.monicasa.ca). Solo hay un sitio: monicasa.ca.
- Carpeta real/: lo que se publica en monicasa.ca (public_html). No editar a mano.
- Raiz del repositorio: copia de trabajo. Al aprobar Monica un cambio: rm -rf real && mkdir real && cp -R *.html *.js *.css *.xml *.txt en es img verification real/
- En cPanel: Git Version Control > Update from Remote y luego Deploy HEAD Commit.
