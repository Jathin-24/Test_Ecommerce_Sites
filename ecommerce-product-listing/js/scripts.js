// js/scripts.js

const urlParams = new URLSearchParams(window.location.search);
const category = urlParams.get('category');
const productList = document.getElementById('product-list');

function displayProducts(maxPrice = 1000) {
  productList.innerHTML = '';
  const filtered = products.filter(p => p.category === category && p.price <= maxPrice);

  filtered.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p>$${product.price}</p>
    `;
    productList.appendChild(card);
  });
}

function updateFilter() {
  const value = document.getElementById('priceFilter').value;
  document.getElementById('priceValue').innerText = value;
  displayProducts(parseInt(value));
}

displayProducts();
