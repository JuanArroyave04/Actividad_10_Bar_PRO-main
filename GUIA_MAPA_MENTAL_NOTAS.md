# Guía para mapa mental, mapa conceptual o notas técnicas

## Objetivo

Organizar visualmente los errores encontrados durante la actividad y explicar cómo se diagnosticaron y corrigieron.

Puedes entregar una de estas opciones:

- Mapa mental.
- Mapa conceptual.
- Notas técnicas organizadas.
- Diagrama en Canva, PowerPoint, Word, cuaderno o herramienta digital.

## Estructura sugerida

Centro del mapa:

**Errores frecuentes en HTML, CSS y JavaScript**

Ramas principales:

1. **Errores HTML**
   - Rutas incorrectas.
   - Clases mal escritas.
   - Identificadores incorrectos.
   - Enlaces internos que no apuntan a la sección correcta.

2. **Errores CSS**
   - Selectores que no coinciden.
   - Variables CSS mal llamadas.
   - Media queries mal escritas.
   - Estilos que no se aplican.

3. **Errores JavaScript**
   - Selectores incorrectos.
   - Eventos asignados a elementos inexistentes.
   - Filtros que no funcionan.
   - Formulario sin validación funcional.

4. **Herramientas de diagnóstico**
   - Consola del navegador.
   - Inspector de elementos.
   - Revisión de rutas.
   - Pruebas en navegador.

5. **Correcciones aplicadas**
   - Ajuste de nombres de clases.
   - Corrección de rutas.
   - Unificación de `id` entre HTML y JavaScript.
   - Corrección de media query.
   - Validación del formulario.

6. **Buenas prácticas**
   - Probar después de cada cambio.
   - Nombrar clases de forma clara.
   - Mantener estructura de carpetas ordenada.
   - Documentar errores y soluciones.

## Preguntas que debe responder tu mapa o notas

- ¿Qué tipos de errores encontraste?
- ¿Cómo los detectaste?
- ¿Qué herramienta te ayudó más?
- ¿Qué archivo corregiste?
- ¿Qué aprendiste para evitar esos errores en próximos proyectos?

## Criterios de evaluación

- Claridad visual.
- Organización de ideas.
- Relación correcta entre error, diagnóstico y solución.
- Uso de vocabulario técnico básico.
- Presentación limpia y comprensible.
   
   SOLUCION: 
   # Notas técnicas — Actividad “Caza errores”# Tema central## Errores frecuentes en HTML, CSS y JavaScript---# 1. Errores HTML## Problemas encontrados- Rutas incorrectas de imágenes y archivos.- Clases mal escritas.- Identificadores (`id`) que no coincidían con JavaScript.- Enlaces internos que llevaban a secciones incorrectas.- Elementos del formulario con nombres inconsistentes.## Ejemplos detectados```html<div class="hero__contnet">
Corrección:
<div class="hero__content">

<a href="#menu">
El id real no coincidía correctamente con la sección enlazada.

Cómo se diagnosticaron


Revisión manual del HTML.


Inspector de elementos.


Verificación de rutas y nombres.


Comparación entre HTML, CSS y JavaScript.



2. Errores CSS
Problemas encontrados


Selectores que no coincidían con el HTML.


Clases CSS mal escritas.


Media queries incorrectas.


Variables CSS inexistentes.


Estilos responsive que no funcionaban.


Ejemplos detectados
@media (max-widh: 820px)
Corrección:
@media (max-width: 820px)

.drink-cardd
Corrección:
.drink-card

Cómo se diagnosticaron


Inspector de elementos.


Revisión de selectores CSS.


Verificación responsive.


Comprobación de estilos tachados o no aplicados.



3. Errores JavaScript
Problemas encontrados


Selectores incorrectos.


IDs que no coincidían con HTML.


Eventos aplicados a elementos inexistentes.


Filtros que no funcionaban.


Formulario sin validación correcta.


Errores relacionados con null.


Ejemplos detectados
document.getElementById("reservaForm")
Corrección:
document.getElementById("reserva-form")

Validaciones agregadas


Validación de teléfono colombiano.


Validación de correo electrónico.


Validación de fecha futura.


Validación de hora.


Validación visual sin usar alert().



Cómo se diagnosticaron


Consola del navegador.


node --check js/app.js


Revisión de eventos y selectores.


Pruebas manuales del formulario.



4. Herramientas de diagnóstico
Consola del navegador
Permitió detectar:


errores JavaScript,


elementos null,


errores de sintaxis,


funciones rotas.



Inspector de elementos
Se utilizó para:


revisar HTML,


comprobar clases,


analizar estilos CSS,


verificar responsive.



Pestaña Network/Red
Ayudó a detectar:


imágenes rotas,


rutas incorrectas,


errores 404,


archivos que no cargaban.



Revisión manual
Se revisaron:


nombres de archivos,


carpetas,


ids,


clases,


rutas,


selectores.



5. Correcciones aplicadas
Ajustes realizados


Corrección de rutas de imágenes.


Corrección de ids entre HTML y JavaScript.


Corrección de clases mal escritas.


Corrección de media queries.


Corrección de selectores CSS.


Corrección de validaciones JavaScript.


Mejora del diseño responsive.


Mejora visual del formulario.


Mejora del menú móvil.


Reemplazo de imágenes genéricas por imágenes premium.



6. Buenas prácticas
Recomendaciones importantes


Probar el proyecto después de cada cambio.


Mantener nombres claros y consistentes.


Revisar mayúsculas y minúsculas.


Mantener carpetas organizadas.


Revisar constantemente la consola.


Validar rutas antes de entregar.


Documentar errores y soluciones.


Verificar responsive en diferentes tamaños de pantalla.



Preguntas de reflexión
¿Qué tipos de errores encontraste?
Encontré errores de HTML, CSS y JavaScript relacionados con rutas, selectores, ids, validaciones y responsive design.

¿Cómo los detectaste?
Los detecté usando la consola del navegador, el inspector de elementos, la pestaña Network y revisión manual del código.

¿Qué herramienta te ayudó más?
La consola del navegador ayudó mucho para encontrar errores JavaScript y elementos inexistentes.

¿Qué archivo corregiste?
Se corrigieron principalmente:


index.html


css/styles.css


js/app.js
