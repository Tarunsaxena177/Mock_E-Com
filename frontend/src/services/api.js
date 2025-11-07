const API = process.env.REACT_APP_API_URL || 'https://mock-e-com-uoe7.onrender.com';

export async function fetchProducts(source) {
  const url = source === 'fakestore' ? `${API}/api/products?source=fakestore` : `${API}/api/products`;
  const res = await fetch(url);
  return res.json();
}

export async function fetchCart() {
  const res = await fetch(`${API}/api/cart`);
  return res.json();
}

export async function addToCart(productId, qty=1) {
  const res = await fetch(`${API}/api/cart`, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ productId, qty }) });
  return res.json();
}

export async function deleteCartItem(id) {
  const res = await fetch(`${API}/api/cart/${id}`, { method: 'DELETE' });
  return res.json();
}

export async function updateCartItem(id, qty) {
  const res = await fetch(`${API}/api/cart/${id}`, { method: 'PATCH', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ qty }) });
  return res.json();
}

export async function checkout(cartItems, name, email) {
  const res = await fetch(`${API}/api/checkout`, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ cartItems, name, email }) });
  return res.json();
}
