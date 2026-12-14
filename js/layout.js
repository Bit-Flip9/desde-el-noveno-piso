const pages = [
  ['index.html', 'Inicio'], ['historia-servicios.html', 'Nosotros'],
  ['galeria.html', 'Menú y galería'], ['multimedia.html', 'Multimedia'],
  ['ubicacion.html', 'Ubicación'], ['contacto.html', 'Contacto'],
  ['acerca.html', 'Acerca'], ['autor.html', 'Autor']
];
const file = location.pathname.split('/').pop() || 'index.html';
document.querySelector('#site-nav').innerHTML = pages.map(([href, label]) =>
  `<li class="nav-item"><a class="nav-link${file === href ? ' active' : ''}" href="${href}">${label}</a></li>`
).join('');
document.querySelector('#site-footer').innerHTML = `<div class="container py-5"><div class="row g-4"><div class="col-md-5"><img class="brand-logo" src="img/logo.jpg" alt="Logo"><h2 class="h4">Desde el Noveno Piso</h2><p>Comida rápida con sabor a otro nivel.</p><a href="https://wa.me/50660915720">WhatsApp</a> · <a href="https://www.facebook.com/profile.php?id=100077123687606">Facebook</a></div><div class="col-md-4"><h2 class="h5">Accesos rápidos</h2><a href="galeria.html">Ver menú</a><br><a href="contacto.html">Contacto y pedidos</a><br><a href="ubicacion.html">Cómo llegar</a></div><div class="col-md-3"><h2 class="h5">Horario</h2><p>Jueves a lunes, 6 p. m. a medianoche.<br>Martes y miércoles cerrado.<br><span id="open-status"></span></p></div></div><hr><p class="mb-0">&copy; <span data-current-year></span> Desde el Noveno Piso. Todos los derechos reservados.</p></div>`;


const idx = pages.findIndex(([href]) => href === file);
if (idx !== -1) {
  const prev = pages[idx - 1];
  const next = pages[idx + 1];
  const pager = document.createElement('nav');
  pager.className = 'container d-flex justify-content-between py-4';
  pager.setAttribute('aria-label', 'Navegación entre páginas');
  pager.innerHTML = `
    ${prev ? `<a class="btn btn-outline-secondary" href="${prev[0]}">&larr; ${prev[1]}</a>` : '<span></span>'}
    ${next ? `<a class="btn btn-outline-primary" href="${next[0]}">${next[1]} &rarr;</a>` : '<span></span>'}
  `;
  document.querySelector('#site-footer').before(pager);
}
