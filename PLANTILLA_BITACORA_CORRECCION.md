# Plantilla de bitácora de corrección

Nombre del estudiante: Juan Esteban Rendon Arroyave 
Fecha:12/05/2026
Grupo:  Mañana
Proyecto: Lúmina Rooftop Bar  

| N.º | Archivo | Error encontrado | Diagnóstico o causa probable | Corrección aplicada | Prueba realizada | Resultado |
|---:|---|---|---|---|---|---|
| 1 | index.html | Clase `hero__contnet` mal escrita | El nombre no coincidía con el selector CSS | Se cambió por `hero__content` | Revisión visual y uso del inspector | Los estilos del hero se aplicaron correctamente |
| 2 | css/styles.css | Clase `.drink-cardd` incorrecta | El selector CSS no coincidía con el HTML | Se corrigió a `.drink-card` | Verificación visual de tarjetas | Las tarjetas recuperaron estilos correctamente |
| 3 | css/styles.css | Media query mal escrita `max-widh` | Error tipográfico en propiedad CSS | Se reemplazó por `max-width` | Prueba responsive en móvil | El diseño responsive funcionó correctamente |
| 4 | js/app.js | ID `reservaForm` no coincidía con HTML | JavaScript no encontraba el formulario | Se cambió a `reserva-form` | Validación desde consola y formulario | El formulario respondió correctamente |
| 5 | js/app.js | Error `null` en elementos inexistentes | El script intentaba acceder a elementos no encontrados | Se agregaron validaciones antes de ejecutar eventos | Revisión en consola del navegador | Desaparecieron errores `null` |
| 6 | index.html | Enlaces internos incorrectos | Los `href` no coincidían con los ids reales | Se ajustaron enlaces y secciones | Navegación manual del sitio | Los botones navegaron correctamente |
| 7 | js/app.js | Validaciones incompletas del formulario | No se validaban teléfono, fecha ni hora | Se añadieron validaciones visuales sin `alert()` | Pruebas con datos válidos e inválidos | El formulario validó correctamente |
| 8 | assets/img/ e index.html | Imágenes genéricas o faltantes | Algunas rutas o recursos visuales eran poco profesionales | Se reemplazaron por imágenes premium reales | Revisión visual y carga de imágenes | El sitio obtuvo mejor apariencia profesional |

---

# Reflexión final

## 1. ¿Qué error fue más difícil de corregir?

El error más difícil fue encontrar los nombres que no coincidían entre HTML, CSS y JavaScript, porque pequeños errores en ids o clases podían afectar completamente el diseño o las funciones del sitio.

---

## 2. ¿Qué aprendiste al revisar la consola del navegador?

Aprendí que la consola ayuda a identificar rápidamente errores de JavaScript, rutas incorrectas y elementos inexistentes. También entendí que revisar la consola constantemente facilita encontrar problemas antes de que afecten otras partes del proyecto.

---

## 3. ¿Qué harías diferente en un próximo proyecto?

En un próximo proyecto mantendría nombres más organizados y consistentes desde el inicio, probaría cada cambio por separado y revisaría constantemente el responsive, las rutas y la consola del navegador para evitar errores acumulados.