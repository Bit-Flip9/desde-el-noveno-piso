# Documentación Técnica — Desde el Noveno Piso
**Curso:** ISW-512 Diseño de Aplicaciones Web  
**Universidad:** Universidad Técnica Nacional (UTN)  
**Profesor:** Mit. Sergio González Salazar  
**Proyecto:** Sitio web para el emprendimiento *Desde el Noveno Piso*  
**Alumnos:** Josue Segura, Elkjaer Zamora Murillo

---

## 1. Resumen del Proyecto
*Desde el Noveno Piso* es una aplicación web responsiva desarrollada con enfoque *Mobile First* utilizando HTML5, CSS3, Bootstrap 5, JavaScript y jQuery. Su propósito es presentar el emprendimiento de comida rápida y antojos, mostrando su menú y galería de forma dinámica, información multimedia, datos del autor, formulario de contacto con validaciones y ubicación geográfica mediante una solución de mapas open-source.

El sitio está publicado en **GitHub Pages** con su estructura de archivos organizada en la raíz del repositorio (`index.html`, `historia-servicios.html`, `galeria.html`, `multimedia.html`, `ubicacion.html`, `contacto.html`, `acerca.html`, `autor.html`, `css/`, `data/`, `img/`, `js/` y `media/`).

---

## 2. Arquitectura y Páginas del Sitio
- **`index.html`:** Página principal con navegación superior, carrusel de Bootstrap, secciones destacadas del menú, clima en vivo y accesos directos a redes sociales y WhatsApp.
- **`historia-servicios.html`:** Presentación de la historia del emprendimiento, propuesta de valor y listado dinámico de servicios.
- **`galeria.html`:** Catálogo de productos y galería visual cargados dinámicamente desde archivos JSON, con búsqueda, filtrado por categoría y filtros de galería.
- **`multimedia.html`:** Reproducción de contenido multimedia en HTML5 (`<video>` y `<audio>`) y recursos audiovisuales relacionados con el negocio.
- **`ubicacion.html`:** Ubicación geográfica del emprendimiento en Desamparados de Alajuela mediante un mapa open-source y cálculo/consulta de ruta desde la ubicación del usuario.
- **`contacto.html`:** Formulario de registro y contacto con validación HTML5/JS, cálculo automático de edad en campo oculto, selector de rango de ingreso, selección de género y grado académico, y envío de correo.
- **`acerca.html`:** Información general sobre el diseño y enfoque académico del sitio.
- **`autor.html`:** Información de los autores del proyecto, carrera, curso y perfil académico.

---

## 3. Implementación de los Tres Puntos Técnicos Solicitados

### A. Código JavaScript Propio (en al menos 3 páginas de contenido)
Se implementó lógica propia en JavaScript (sin depender exclusivamente de controles de terceros) en distintas páginas y scripts del proyecto:
1. **`contacto.html` (`js/contacto.js`):**
   - Calcula automáticamente la edad a partir de la fecha de nacimiento seleccionada (`calculateAge`) y la asigna al campo oculto (`#age`).
   - Actualiza en tiempo real la visualización formateada del rango de ingreso mensual (`#income-output`).
   - Valida campos obligatorios, longitud mínima del nombre, selección de grado académico y dispara el flujo de envío/confirmación del formulario.
2. **`ubicacion.html` (`js/ubicacion.js`):**
   - Configura las coordenadas del negocio en Desamparados de Alajuela e inicializa el mapa open-source.
   - Utiliza `navigator.geolocation.getCurrentPosition` para obtener la ubicación actual del usuario y trazar o abrir la ruta hacia el emprendimiento.
3. **`galeria.html` (`js/galeria.js`) y `historia-servicios.html` (`js/servicios.js` / `js/main.js`):**
   - Filtra productos por texto y categoría en tiempo real, renderiza tarjetas HTML de forma dinámica, filtra elementos de la galería (`todos`, `productos`, `menu`) y calcula el estado de horario (`Abierto ahora` / `Cerrado ahora`) según la zona horaria `America/Costa_Rica`.

### B. Consumo de API REST Externo y Archivos JSON Publicados
- **Archivos JSON locales consumidos dinámicamente (`galeria.html` / `js/galeria.js`):**
  - Los productos y elementos de la galería se almacenan en `data/productos.json` y `data/galeria.json` dentro del sitio publicado y se consumen mediante `fetch` (`loadJson`) para generar las tarjetas y filtros dinámicamente.
- **API REST externa (`index.html` / `js/main.js`):**
  - Se consume la API REST pública de **Open-Meteo** (`https://api.open-meteo.com/v1/forecast`) para mostrar la temperatura actual en Desamparados de Alajuela en la página de inicio.

### C. Uso de Librería JavaScript (jQuery)
Se integró **jQuery** para manipulación del DOM, eventos e interacciones visuales:
- En **`js/main.js`:** Control de aparición/desplazamiento suave del botón *Volver arriba* (`#backToTop`) mediante `scroll` y `animate`, además de efectos de elevación (`addClass` / `removeClass` de `shadow-lg`) en tarjetas (`.card`) con `mouseenter`/`mouseleave` y `focusin`/`focusout`.
- En **`js/galeria.js`:** Vinculación de eventos de búsqueda (`on('input', render)`) sobre el campo de búsqueda de productos cuando jQuery está disponible.

---

## 4. Mapa Open-Source y Geolocalización (`ubicacion.html`)
En lugar de depender de una clave de pago de Google Maps API, la sección de ubicación utiliza una solución de **mapa open-source** junto con la API de geolocalización del navegador (`navigator.geolocation`):
- Centra la vista en las coordenadas del negocio (`10.0218543, -84.1926695`, Desamparados, urbanización Silvia Eugenia, quinta entrada, Alajuela).
- Permite solicitar la posición actual del usuario y trazar/consultar la ruta hacia el local, mostrando mensajes de estado accesibles (`#map-status`) ante permisos denegados, falta de soporte de geolocalización o errores de red.

---

## 5. Publicación y Verificación
- **Hosting público:** Desplegado en **GitHub Pages** desde la rama principal del repositorio en la raíz del proyecto.
- **Verificación previa a entrega:** Comprobación de navegación de ida y vuelta entre páginas, diseño responsivo en vista móvil y escritorio, carga de JSON/API/multimedia y ausencia de errores bloqueantes en la consola del navegador.