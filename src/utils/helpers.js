import { products } from "../data/products";

export function formatPrice(price) {
  return "₹" + price.toLocaleString("en-IN");
}

export function discountPercent(product) {
  return Math.round(
    ((product.original - product.price) / product.original) * 100
  );
}

export function getStars(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    "★".repeat(fullStars) +
    (hasHalfStar ? "½" : "") +
    "☆".repeat(emptyStars) +
    ` (${rating})`
  );
}

export function cartTotals(cart) {
  let subtotal = 0;
  let originalTotal = 0;

  cart.forEach(item => {
    const product = products.find(p => p.id === item.id);
    if (!product) return;

    subtotal += product.price * item.qty;
    originalTotal += product.original * item.qty;
  });

  const discount = originalTotal - subtotal;
  const delivery = subtotal > 0 && subtotal < 999 ? 79 : 0;
  const total = subtotal + delivery;

  return { subtotal, discount, delivery, total };
}

/* Signup / login helpers
   DEMO ONLY: accounts live in localStorage in this browser. This is NOT secure
   and must be replaced by a real server-side login before production. */

export function demoHash(text) {
  let hash = 5381;

  for (let i = 0; i < text.length; i++) {
    hash = ((hash << 5) + hash + text.charCodeAt(i)) | 0;
  }

  return String(hash >>> 0);
}

export function getUsers() {
  try {
    return JSON.parse(localStorage.getItem("lumora_users")) || [];
  } catch (error) {
    return [];
  }
}

export function getCurrentUser() {
  const email = localStorage.getItem("lumora_session");
  return getUsers().find(user => user.email === email) || null;
}
