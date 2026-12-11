# Portada nueva de Monicasa (versión 20): contexto e instrucciones

Este documento resume todo lo que se trabajó en otro chat para rediseñar la portada en francés de Monicasa (index.html del sitio de prueba, prueba.monicasa.ca). Mónica aprobó la versión 20 como base. Va a hacer algunos ajustes más y quiere trabajar desde este proyecto a partir de ahora.

Estos archivos están en la carpeta `propuestas/portada-v20/` del repositorio. Esa carpeta no se publica ni en prueba ni en el sitio real (.cpanel.yml solo copia los archivos de la raíz, en/, es/ e img/). Archivos:
- **index.html**: la portada versión 20 completa, lista para el sitio de prueba. Todo su CSS nuevo está dentro del archivo, en el bloque `<style>` del `<head>`. Usa el mismo styles.css y el mismo site.js del repositorio, sin cambios.
- **img/**: las 6 imágenes nuevas que usa la portada (car-0.jpg a car-4.jpg para el carrusel del inicio, y monica-portrait.jpg para la burbuja de bienvenida). Las demás imágenes que usa ya están en img/ del repositorio.

## 1. Cómo trabajar (reglas de Mónica)

- Todos los cambios van primero al **sitio de prueba** (raíz del repositorio). No tocar la carpeta `real/` hasta que Mónica diga que se publica.
- Antes de cambiar el sitio, mostrarle una **vista previa** y esperar su visto bueno. Ella va a seguir haciendo ajustes hasta estar convencida al 100 %.
- No poner contraseñas ni datos de alumnos en el repositorio: es público.
- El sitio de prueba debe quedar **abierto, sin contraseña**. Es a propósito.
- El pago con tarjeta está en proceso: no señalarlo como faltante.
- Escribirle en español de México, corto y claro, sin explicar el proceso técnico. Revisar el propio trabajo y señalar riesgos antes de entregar.
- Nombres de archivo sin guion bajo.

## 2. Estilo que ella pidió

- **Portada:** limpia, visual, poco texto, sin repetir información.
- **Colores:** solo los de Monicasa, fondos claros. Nada de negro en áreas grandes (solo texto y detalles). Nada de amarillo. No todos los títulos en negro: se alternan gris muy oscuro y azul.
- **Francés:** natural de Quebec, como habla una escuela de idiomas: claro y profesional, ni informal ni con tono de traductor o de IA. Una alumna quebequense le dijo que el sitio no sonaba natural.
- **Esencia de Monicasa (sus palabras):** escuela nueva y joven, con metodología fresca; se habla desde el primer día, se pone la lengua en situación, se convive y se aprende juntos; muchas actividades sociales y culturales.
- **Test de nivel:** es opcional. Nunca presentarlo como obligatorio.
- **SEO:** muy importante para ella.
- **Lo que no va en el sitio:** su formación universitaria personal (UNAM, pedagoga). Tampoco la frase «no se paga nada antes de la primera clase».

## 3. Sitio de referencia: Coto Academy

La estructura se basa en la portada de **Coto Academy** (cotoacademy.com), una escuela de japonés en Tokio. Se eligió por su estructura clara y su buen SEO. Se revisaron también:
- **Expanish** (Buenos Aires): referencia de estilo joven.
- **Vamos Academy Montreal**: competencia local. Muestra precios y preguntas frecuentes, pero solo en inglés y sin salón propio.
- **Descartados:** Speakeasy BCN (demasiado cargado), Instituto Hemingway (anticuado), Fluent City (redirige a otra empresa).

Orden de la portada de Coto (revisada el 10 dic 2026): portada con foto, presentación con cifras, oferta, «por qué nosotros» (3 puntos), cursos, sedes con calificación de Google, testimonios, información de visas, 3 pasos para inscribirse, formulario, blog, preguntas frecuentes y pie de página.

Lo que se tomó de Coto: portada con foto y degradado, «por qué estudiar con nosotros», opiniones con calificación de Google, 3 pasos, blog, preguntas frecuentes y la burbuja de bienvenida abajo a la derecha (Mónica pidió copiar ese formato).
Lo que se dejó fuera, porque no aplica a una escuela nueva: visas, varias sedes y cifras de alumnos.

## 4. La portada versión 20, sección por sección

1. **Encabezado:** logo más grande (logo.svg a 52 px, 42 px en celular) con «maison des langues» como texto HTML gris debajo de «casa», porque en el SVG la frase es ilegible. Ojo: así ya no es exactamente el logo del kit de marca; la alternativa es pedir a la diseñadora una versión web con la frase más grande.
2. **Portada (héroe):** carrusel de 5 fotos reales (car-0 a car-4), en fundido, 30 s en total, con un degradado blanco suave a la izquierda para que se lea el texto.
   - H1: «École de langues à Montréal : espagnol, anglais et français» (Mónica quiere conservarlo, en gris muy oscuro #363A3D).
   - Subtítulo: «Une nouvelle école où l'on parle dès le premier cours.»
   - Tarjeta de promoción blanca con borde azul: «Prix de lancement · pour l'ouverture de l'école», **300 $** grande en azul #00809E, «+ taxes / 25 h», 350 $ tachado, «Espagnol en groupe · inscription d'ici le 31 janvier 2027». Enlaza a cours-espagnol-montreal.html#formules.
   - Botones: «Voir les cours» y «Voir l'agenda».
3. **Chez Monicasa:** pregunta gancho «Vous comprenez, mais vous bloquez quand vient le temps de parler ?», un párrafo y la M con foto de clase. A Mónica le gusta mucho esta sección.
4. **Nos cours de langues à Montréal:** 5 tarjetas (español, inglés, francés, niños, formación de profesores de español). Cada nombre coincide con el nombre de su página.
5. **Pourquoi étudier chez Monicasa ?** Subtítulo: «Parce qu'une langue, ça s'apprend d'abord avec les bonnes personnes.» Seis tarjetas con ícono, escritas con los argumentos de Mónica:
   - Des professeurs de métier
   - L'espagnol avec des Latino-Américains
   - Des cours vivants et motivants
   - Vous parlez dès le premier cours
   - Une communauté pour pratiquer
   - Un horaire à votre mesure

   Debajo, una franja: «Inscription sans risque : si vous annulez avant le premier cours, on vous rembourse au complet.»
6. **Activités:** «Des activités culturelles pour pratiquer en dehors des cours», con las próximas actividades.
7. **Avis:** «Ce que disent nos élèves». Lugar para la calificación de Google (espacio reservado), dos testimonios reales tomados de temoignages.html (Alice L. y Michele P.), un tercer espacio reservado y un enlace a todos los testimonios.
8. **S'inscrire en 3 étapes:** 1. Choisissez votre cours. 2. Faites le test de niveau («Facultatif, 10 minutes»). 3. Inscrivez-vous en ligne.
9. **Blogue:** los 2 artículos reales del blog.
10. **Questions fréquentes.**
11. **Où nous trouver:** dirección, teléfono, botón «Ouvrir dans Google Maps» y un espacio reservado para el mapa.
12. **Burbuja de bienvenida (como la de Coto):** botón redondo azul abajo a la derecha. Se abre una tarjeta con la foto de Mónica y un mensaje corto, con enlace a WhatsApp. No aparece mientras está abierto el aviso de témoins (cookies). Reemplaza el botón negro de WhatsApp.
13. **Pie de página:** gris claro con el logo normal. «Moments» se llama «Activités», igual que en el menú.

**Títulos:** se alternan gris muy oscuro #363A3D y azul #00809E. En azul van «Vous comprenez…», «Pourquoi…», «Avis», «Blogue» y «Où nous trouver». Ese azul tiene buen contraste para títulos grandes.

**Fondos:** se alternan blanco, gris claro y azul muy claro de Monicasa.

**SEO de la portada:**
- title: «École de langues à Montréal : espagnol, anglais, français | Monicasa»
- meta description: «Nouvelle école de langues à Montréal. Cours d'espagnol, d'anglais et de français en petits groupes : on parle dès le premier cours et on pratique lors d'activités culturelles.»
- og:title y og:description iguales.
- Se conservan el canonical, los hreflang y el JSON-LD que ya tenía la portada.

## 5. Cómo aplicarla en el sitio de prueba

1. Reemplazar index.html de la raíz del repositorio por el index.html de este paquete. No tocar `real/index.html`.
2. Copiar las 6 imágenes de img/ a la carpeta img/ del repositorio.
3. Revisar que funcione en celular y en pantallas de computadora medianas (entre 1180 y 1300 px de ancho), porque el logo más grande no se ha visto en esos tamaños.
4. Esta versión es solo en francés. Las portadas en inglés (en/) y en español (es/) siguen con el diseño anterior hasta que Mónica decida.

## 6. Otros cambios que Mónica ya confirmó (solo sitio de prueba)

- **Precio de 350 $:** ya es definitivo. Quitar la marca «dates à confirmer» junto a «Ensuite : 350 $ + taxes / 25 h» en cours-espagnol-montreal.html, y lo mismo en en/spanish-classes-montreal.html («dates to be confirmed») y en es/clases-espanol-montreal.html («fechas por confirmar»).
- **Fotos de la galería de talleres con el texto cruzado:** galerie-1.jpg es el grupo con sus calaveras y galerie-3.jpg es la pareja con los separadores, pero el texto alternativo y el pie de foto dicen lo contrario. Corregirlo en sorties-culturelles-montreal.html, en/cultural-outings-montreal.html y es/salidas-culturales-montreal.html. Lo más simple es intercambiar galerie-1.jpg y galerie-3.jpg en el primer y el tercer slide.

## 7. Antes de pasar la portada al sitio real

- **Los recuadros punteados son espacios reservados:** calificación de Google, tercer testimonio y mapa. No deben salir vacíos en el sitio real. O se llenan cuando la ficha de Google Business esté conectada, o se quitan.
- **Testimonios:** Alice L. y Michele P. fueron alumnas de clases privadas con Mónica, antes de Monicasa. Conviene confirmar con ellas que aceptan aparecer como alumnas de Monicasa, o indicarlo.
- **Repetición:** «dès le premier cours» y «10 personnes» aparecen en «Vous comprenez…» y también en «Pourquoi Monicasa». Mónica no quiere repetir; queda por decidir en cuál de las dos se quitan.
- **Profesores latinoamericanos:** este argumento solo aplica a los cursos de español, que son con los que se empieza. Si después se abren inglés o francés en grupo, hay que ajustarlo.

## 8. Datos verificados (no inventar otros)

- Español en grupo: 300 $ + taxes por 25 h (precio de lanzamiento, inscripción hasta el 31 de enero de 2027). Después, 350 $ + taxes por 25 h.
- Niños: 250 $ + taxes por 15 h.
- Grupos de 10 personas como máximo.
- Si cancelan antes del primer curso, se reembolsa todo.
- En línea desde ahora. En salón desde enero de 2027.
- Dirección: 1700, boulevard Saint-Joseph Est, local 7, Montréal (QC) H2J 1M9. Teléfono: 438 812-6767. Correo: info@monicasa.ca.
- **Profesores (palabras de Mónica):** todos son profesionales de la enseñanza de lenguas, no personas improvisadas. Para español, todos son latinoamericanos con el español como lengua materna. Son pacientes, dinámicos y motivadores, y dan clases divertidas con mucha conversación desde la primera clase, para que el alumno pierda el miedo a hablar. En clases privadas, el horario se adapta al 100 % a la disponibilidad del alumno. Las actividades sociales y culturales sirven para practicar fuera de clase y crear una comunidad de aprendizaje.

## 9. Investigación detrás de «Pourquoi Monicasa»

- **Encuesta IALC 2017 (cerca de 4 000 estudiantes de escuelas de idiomas):** lo más valorado es la calidad de los profesores y de la enseñanza, y después el ambiente. El punto débil de casi todas las escuelas son las actividades para practicar fuera de clase, que es justo la fuerza de Monicasa.
- **Encuesta Preply, octubre 2025 (3 608 personas, 6 países):** por qué la gente deja de aprender una lengua. Falta de tiempo (40 %), falta de motivación (32 %), falta de constancia (30 %), vergüenza o poca confianza al hablar (21 %) y costo (15 %).
- **Opiniones de alumnos en escuelas parecidas:** lo que más se repite son grupos pequeños donde todos hablan, profesores pacientes y divertidos, perder el miedo a hablar, la cultura y los horarios que se acomodan al trabajo.
