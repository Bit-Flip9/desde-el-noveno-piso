# Documentación técnica
Bootstrap 5.3.3: grid mobile first, navbar, carousel y formularios. jQuery 3.7.1: scroll y búsqueda de productos. JavaScript nativo: fetch, filtros, DOM, horario mediante Intl, validación y edad, geolocalización.
## JSON
productos.json: nombre, categoría, precio CRC; galeria.json: título, categoría, imagen y alt; servicios.json: nombre y descripción; negocio.json: referencia comercial. Se cargan los tres primeros mediante fetch, comprobando response.ok.
## API REST
Open-Meteo: GET https://api.open-meteo.com/v1/forecast con latitude=10.0218543, longitude=-84.1926695, current=temperature_2m,weather_code y timezone=America/Costa_Rica. Se procesa JSON y se actualiza weather-status; catch informa fallo.
Google Maps: mapa integrado sin clave, ruta externa con permiso de geolocalización; código DirectionsService conservado para configurar clave. No se afirma que la ruta sea óptima.
## Multimedia
MP4 de fotografías, MP3 de locución sintética y video Facebook mediante iframe.
## Contacto
Formulario de demostración, sin transmisión ni almacenamiento de datos. Edad calculada en campo oculto.
## Fuentes
Menú, horario y fotografías aportados por el estudiante. Facebook: https://www.facebook.com/profile.php?id=100077123687606. Bootstrap: https://getbootstrap.com/; jQuery: https://jquery.com/; Open-Meteo: https://open-meteo.com/.
