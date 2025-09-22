
const urlParams = new URLSearchParams(window.location.search);
const category = urlParams.get('category');
document.getElementById('category-title').textContent = category.toUpperCase();

const productGrid = document.getElementById('product-grid');
const priceFilter = document.getElementById('price-filter');

function renderProducts(list) {
  productGrid.innerHTML = "";
  list.forEach(product => {
    const card = document.createElement('div');
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productGrid.appendChild(card);
  });
}

function filterByPrice(range) {
  if (range === "all") return filteredProducts;
  const [min, max] = range.split('-').map(Number);
  return filteredProducts.filter(p => p.price >= min && p.price <= max);
}

const filteredProducts = products.filter(p => p.category === category);
renderProducts(filteredProducts);

priceFilter.addEventListener('change', () => {
  const selected = priceFilter.value;
  renderProducts(filterByPrice(selected));
});

function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const item = cart.find(p => p.id === id);
  if (item) item.quantity += 1;
  else cart.push({ id, quantity: 1 });
  localStorage.setItem('cart', JSON.stringify(cart));
}
