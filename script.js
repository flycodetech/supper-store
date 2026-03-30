const products = [
  { id: 1, name: "Wireless Headphones", price: 59.99, image: "https://via.placeholder.com/150?text=Headphones" },
  { id: 2, name: "Smart Watch", price: 99.99, image: "https://via.placeholder.com/150?text=Smart+Watch" },
  { id: 3, name: "Bluetooth Speaker", price: 39.99, image: "https://via.placeholder.com/150?text=Speaker" },
  { id: 4, name: "Fitness Tracker", price: 29.99, image: "https://via.placeholder.com/150?text=Tracker" },
  { id: 5, name: "Laptop", price: 499.99, image: "https://via.placeholder.com/150?text=Laptop" },
  { id: 6, name: "Smartphone", price: 299.99, image: "https://via.placeholder.com/150?text=Smartphone" },
  { id: 7, name: "Tablet", price: 199.99, image: "https://via.placeholder.com/150?text=Tablet" },
  { id: 8, name: "Wireless Mouse", price: 19.99, image: "https://via.placeholder.com/150?text=Mouse" },
  { id: 9, name: "Keyboard", price: 24.99, image: "https://via.placeholder.com/150?text=Keyboard" },
  { id: 10, name: "USB-C Charger", price: 14.99, image: "https://via.placeholder.com/150?text=Charger" },
];

const cart = [];

function renderProducts() {
  const productsDiv = document.querySelector('.products');
  productsDiv.innerHTML = '';
  products.forEach(product => {
    const prodDiv = document.createElement('div');
    prodDiv.className = 'product';
    prodDiv.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>$${product.price.toFixed(2)}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productsDiv.appendChild(prodDiv);
  });
}

function renderCart() {
  const cartItemsDiv = document.querySelector('.cart-items');
  cartItemsDiv.innerHTML = '';
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.qty;
    const itemDiv = document.createElement('div');
    itemDiv.className = 'cart-item';
    itemDiv.innerHTML = `
      <span>${item.name} x${item.qty}</span>
      <span>$${(item.price * item.qty).toFixed(2)}</span>
    `;
    cartItemsDiv.appendChild(itemDiv);
  });
  document.querySelector('.cart-total').textContent = 'Total: $' + total.toFixed(2);

  // Add submit button if not present
  let submitBtn = document.querySelector('.cart-submit');
  if (!submitBtn) {
    submitBtn = document.createElement('button');
    submitBtn.className = 'cart-submit';
    submitBtn.textContent = 'Submit Order';
    submitBtn.style.marginTop = '1rem';
    submitBtn.onclick = submitOrder;
    document.querySelector('.cart').appendChild(submitBtn);
  }
}

function submitOrder() {
  if (cart.length === 0) {
    alert('Your cart is empty!');
    return;
  }
  let summary = cart.map(item => `${item.name} x${item.qty}`).join('\n');
  alert('Order submitted!\n' + summary);
  cart.length = 0;
  renderCart();
}

window.addToCart = function(id) {
  const product = products.find(p => p.id === id);
  const cartItem = cart.find(item => item.id === id);
  if (cartItem) {
    cartItem.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  renderCart();
};

document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  renderCart();
});
