
function getProductById(id) {
  return products.find(p => p.id === id);
}

function renderCart() {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const container = document.getElementById('cart-items');
  const totalPriceTag = document.getElementById('total-price');
  container.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    const product = getProductById(item.id);
    total += product.price * item.quantity;
    const div = document.createElement('div');
    div.innerHTML = \`\${product.name} - Qty: \${item.quantity} - ₹\${product.price * item.quantity}\`;
    container.appendChild(div);
  });

  totalPriceTag.textContent = "Total: ₹" + total;
}

renderCart();
