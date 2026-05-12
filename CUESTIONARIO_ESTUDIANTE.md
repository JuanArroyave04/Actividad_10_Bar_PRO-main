# Cuestionario de la actividad

Responde con tus propias palabras. Puedes apoyarte en el proyecto, la consola del navegador y tu bitácora de corrección.

## Parte 1: Reconocimiento de errores

1. ¿Qué errores visuales identificaste al abrir por primera vez el sitio web?
2. ¿Qué errores aparecieron en la consola del navegador?
3. ¿Qué diferencia hay entre un error de HTML, un error de CSS y un error de JavaScript?
4. ¿Por qué una imagen puede no cargar aunque el archivo exista dentro del proyecto?
5. ¿Qué puede pasar si el nombre de una clase en HTML no coincide con el selector escrito en CSS?

## Parte 2: Diagnóstico técnico

6. ¿Qué herramienta del navegador usaste para revisar los errores?
7. ¿Cómo verificaste si una ruta de imagen, CSS o JavaScript estaba bien escrita?
8. ¿Cómo comprobaste si los estilos CSS se estaban aplicando correctamente?
9. ¿Qué significa que JavaScript devuelva un error relacionado con `null`?
10. ¿Por qué es importante revisar los identificadores `id`, las clases y los atributos `data-*`?

## Parte 3: Corrección y pruebas

11. Describe tres errores que corregiste y explica cómo los solucionaste.
12. ¿Qué pruebas realizaste después de corregir el código?
13. ¿Cómo verificaste que el formulario de reservas funcionaba correctamente?
14. ¿Qué comprobaste en la versión responsive o en pantalla pequeña?
15. ¿Qué evidencia demuestra que el sitio quedó funcionando mejor que al inicio?

## Parte 4: Reflexión

16. ¿Cuál fue el error más difícil de encontrar? ¿Por qué?
17. ¿Qué aprendiste sobre la relación entre HTML, CSS y JavaScript?
18. ¿Por qué es importante documentar los errores y soluciones?
19. ¿Qué buenas prácticas aplicarías en tu próximo proyecto web?
20. ¿Cómo puede ayudarte esta actividad cuando desarrolles un proyecto real?

SOLUCION:

# Cuestionario de la actividad

## Parte 1: Reconocimiento de errores

### 1. ¿Qué errores visuales identificaste al abrir por primera vez el sitio web?

Al abrir el sitio por primera vez identifiqué problemas visuales como imágenes que no cargaban correctamente, estilos que no se aplicaban bien, secciones desordenadas, botones que no respondían como debían y problemas en la adaptación responsive de la página.

---

### 2. ¿Qué errores aparecieron en la consola del navegador?

En la consola aparecieron errores relacionados con JavaScript, principalmente por identificadores que no coincidían con el HTML, elementos que devolvían `null`, funciones que no se encontraban y errores de sintaxis que impedían ejecutar correctamente el archivo `app.js`.

---

### 3. ¿Qué diferencia hay entre un error de HTML, un error de CSS y un error de JavaScript?

Un error de HTML afecta la estructura del sitio, como etiquetas mal cerradas, rutas incorrectas o ids mal escritos. Un error de CSS afecta la apariencia visual, como colores, tamaños, posiciones o diseño responsive. Un error de JavaScript afecta la interacción, como botones, formularios, menús o validaciones que dejan de funcionar.

---

### 4. ¿Por qué una imagen puede no cargar aunque el archivo exista dentro del proyecto?

Una imagen puede no cargar aunque exista si la ruta está mal escrita, si el nombre del archivo no coincide exactamente, si hay diferencias entre mayúsculas y minúsculas, si la extensión es incorrecta o si el archivo está en una carpeta diferente a la indicada en el código.

---

### 5. ¿Qué puede pasar si el nombre de una clase en HTML no coincide con el selector escrito en CSS?

Si la clase del HTML no coincide con el selector del CSS, los estilos no se aplican al elemento. Esto puede hacer que una sección pierda diseño, tamaño, color, ubicación o comportamiento responsive.

---

## Parte 2: Diagnóstico técnico

### 6. ¿Qué herramienta del navegador usaste para revisar los errores?

Usé las herramientas de desarrollador del navegador, especialmente la consola, el inspector de elementos y la pestaña Network o Red.

---

### 7. ¿Cómo verificaste si una ruta de imagen, CSS o JavaScript estaba bien escrita?

Verifiqué las rutas revisando la estructura real de carpetas y comparándola con las rutas escritas en el HTML. También usé la pestaña Network para comprobar si los archivos cargaban correctamente o si aparecían errores 404.

---

### 8. ¿Cómo comprobaste si los estilos CSS se estaban aplicando correctamente?

Lo comprobé usando el inspector de elementos. Allí revisé si las clases estaban presentes en el HTML, si los selectores coincidían con el CSS y si las propiedades aparecían activas o tachadas.

---

### 9. ¿Qué significa que JavaScript devuelva un error relacionado con `null`?

Significa que JavaScript intentó usar un elemento que no encontró en el HTML. Esto suele pasar cuando se usa un `id`, una clase o un selector que no existe o está escrito de forma diferente.

---

### 10. ¿Por qué es importante revisar los identificadores `id`, las clases y los atributos `data-*`?

Es importante porque esos elementos conectan el HTML con el CSS y JavaScript. Si están mal escritos, los estilos no se aplican, los botones no funcionan y las funciones no encuentran los elementos necesarios.

---

## Parte 3: Corrección y pruebas

### 11. Describe tres errores que corregiste y explica cómo los solucionaste.

Corregí el error de la clase `hero__contnet`, cambiándola por `hero__content` para que coincidiera con el CSS.

También corregí el id del formulario, cambiando `reservaForm` por `reserva-form`, para que JavaScript pudiera encontrarlo y aplicar las validaciones.

Además, corregí la media query mal escrita `max-widh`, reemplazándola por `max-width`, para que el diseño responsive funcionara correctamente en pantallas pequeñas.

---

### 12. ¿Qué pruebas realizaste después de corregir el código?

Después de corregir el código, revisé que la página cargara correctamente, verifiqué que no aparecieran errores en consola, probé los enlaces internos, revisé que las imágenes cargaran, validé el formulario y comprobé el diseño en diferentes tamaños de pantalla.

---

### 13. ¿Cómo verificaste que el formulario de reservas funcionaba correctamente?

Lo verifiqué enviando datos correctos e incorrectos. Probé campos vacíos, teléfonos inválidos, correos mal escritos, fechas pasadas y horas incorrectas. También comprobé que el formulario mostrara mensajes visuales sin usar `alert()`.

---

### 14. ¿Qué comprobaste en la versión responsive o en pantalla pequeña?

Comprobé que el menú móvil funcionara, que las tarjetas se acomodaran correctamente, que las imágenes no se deformaran, que no hubiera desplazamiento horizontal y que el formulario fuera fácil de usar en celular.

---

### 15. ¿Qué evidencia demuestra que el sitio quedó funcionando mejor que al inicio?

La evidencia es que el sitio carga con imágenes, estilos y secciones organizadas; los enlaces internos funcionan; el formulario valida correctamente; el menú móvil responde; no aparecen errores importantes en consola y el diseño se adapta mejor a diferentes pantallas.

---

## Parte 4: Reflexión

### 16. ¿Cuál fue el error más difícil de encontrar? ¿Por qué?

El error más difícil de encontrar fue el de los nombres que no coincidían entre HTML, CSS y JavaScript, porque visualmente parecen pequeños detalles, pero pueden romper estilos o funciones completas.

---

### 17. ¿Qué aprendiste sobre la relación entre HTML, CSS y JavaScript?

Aprendí que HTML crea la estructura, CSS define la apariencia y JavaScript controla la interacción. Las tres partes dependen entre sí, por eso un error en nombres, rutas o identificadores puede afectar todo el proyecto.

---

### 18. ¿Por qué es importante documentar los errores y soluciones?

Es importante porque permite entender qué falló, cómo se solucionó y cómo evitar el mismo problema en el futuro. También facilita revisar el trabajo y demostrar el proceso técnico realizado.

---

### 19. ¿Qué buenas prácticas aplicarías en tu próximo proyecto web?

Aplicaría buenas prácticas como usar nombres claros, mantener carpetas organizadas, revisar rutas antes de entregar, probar cada cambio por separado, usar la consola del navegador y documentar los errores importantes.

---

### 20. ¿Cómo puede ayudarte esta actividad cuando desarrolles un proyecto real?

Esta actividad me ayuda a desarrollar una forma más ordenada de revisar errores, corregirlos y probar soluciones. En un proyecto real, esto sirve para ahorrar tiempo, evitar fallos graves y entregar un sitio más profesional y funcional.