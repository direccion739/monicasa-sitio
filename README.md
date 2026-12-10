# Monicasa, maison des langues - sitio web

Sitio estatico (FR en la raiz, EN en /en/, ES en /es/). Se publica en CanSpace con Git Version Control.
No guardar aqui contrasenas, claves ni datos de alumnos.

## Prueba y sitio real
- Raiz del repositorio: version de prueba (prueba.monicasa.ca). Aqui se hacen todos los cambios.
- Carpeta real/: ultima version aprobada (sitio real). No editar a mano.
- Para pasar a real, solo con aprobacion de Monica: rm -rf real && mkdir real && cp -R *.html *.js *.css *.xml *.txt en es img real/
- En ambos casos, en cPanel: Update from Remote y luego Deploy HEAD Commit.
