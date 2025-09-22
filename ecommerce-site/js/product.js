
const productId = new URLSearchParams(window.location.search).get('id');
const product = products.find(p => p.id == productId);
const container = document.getElementById("product-detail");

container.innerHTML = `
  <h1>${product.name}</h1>
  <img src="${product.image}" alt="${product.name}" />
  <p>Category: ${product.category}</p>
  <p>Price: ₹${product.price}</p>
  <button onclick="addToCart(${product.id})">Add to Cart</button>
`;

function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const item = cart.find(p => p.id === id);
  if (item) item.quantity += 1;
  else cart.push({ id, quantity: 1 });
  localStorage.setItem('cart', JSON.stringify(cart));
}
