const SODA = {
  nombre: 'Desde el Noveno Piso',
  lat: 10.0218543,
  lng: -84.1926695
};

const mapDiv = document.querySelector('#map');
const routeButton = document.querySelector('#route-button');
const mapStatus = document.querySelector('#map-status');

if (window.L && mapDiv) {
  const map = L.map(mapDiv).setView([SODA.lat, SODA.lng], 16);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);

  L.marker([SODA.lat, SODA.lng])
    .addTo(map)
    .bindPopup('<strong>Desde el Noveno Piso</strong><br>Desamparados, Alajuela')
    .openPopup();
}

if (routeButton && mapStatus) {
  routeButton.addEventListener('click', () => {
    if (!navigator.geolocation) {
      mapStatus.textContent = 'Este navegador no soporta geolocalización.';
      return;
    }

    mapStatus.textContent = 'Solicitando tu ubicación...';

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        mapStatus.textContent = 'Ubicación obtenida. Abriendo ruta...';
        const url = `https://www.google.com/maps/dir/?api=1&origin=${coords.latitude},${coords.longitude}&destination=${SODA.lat},${SODA.lng}&travelmode=driving`;
        window.open(url, '_blank', 'noopener');
      },
      () => {
        mapStatus.textContent = 'No se pudo obtener tu ubicación. Revisa los permisos del navegador.';
      }
    );
  });
}