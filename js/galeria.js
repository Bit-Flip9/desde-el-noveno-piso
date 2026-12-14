const productContainer = document.querySelector('#product-list');
const galleryContainer = document.querySelector('#gallery-list');

async function loadJson(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`No se pudo cargar ${path}`);
  return response.json();
}

function productCard(item) {
  return `<article class="col"><div class="card"><div class="card-body"><span class="badge text-bg-success">${item.categoria}</span><h2 class="h4 mt-2">${item.nombre}</h2><strong>₡${item.precio.toLocaleString('es-CR')}</strong></div></div></article>`;
}

function galleryCard(item) {
  return `<figure class="col gallery-item" data-category="${item.categoria}"><div class="card"><a href="${item.imagen}"><img class="food-photo ${item.categoria === 'menu' ? 'menu-photo' : ''}" src="${item.imagen}" alt="${item.alt}" loading="lazy"></a><figcaption class="card-body"><strong>${item.titulo}</strong><br></figcaption></div></figure>`;
}

Promise.all([loadJson('data/productos.json'), loadJson('data/galeria.json')])
  .then(([products, gallery]) => {
    const category = document.querySelector('#product-category'); const search = document.querySelector('#product-search');[...new Set(products.map(p => p.categoria))].forEach(c => category.add(new Option(c, c))); function render() { const filtered = products.filter(p => (!category.value || p.categoria === category.value) && p.nombre.toLowerCase().includes(search.value.toLowerCase())); productContainer.innerHTML = filtered.map(productCard).join(''); document.querySelector('#dynamic-status').textContent = `${filtered.length} productos`; } if (window.jQuery) $(search).on('input', render); else search.addEventListener('input', render); category.addEventListener('change', render); render();
    galleryContainer.innerHTML = gallery.map(galleryCard).join('');
  })
  .catch((error) => {
    document.querySelector('#dynamic-status').textContent = error.message;
  });

document.querySelector('#gallery-filters').addEventListener('click', (event) => {
  const button = event.target.closest('button[data-filter]');
  if (!button) return;
  document.querySelectorAll('#gallery-filters button').forEach((item) => item.classList.remove('active'));
  button.classList.add('active');
  document.querySelectorAll('.gallery-item').forEach((item) => {
    item.hidden = button.dataset.filter !== 'todos' && item.dataset.category !== button.dataset.filter;
  });
});

