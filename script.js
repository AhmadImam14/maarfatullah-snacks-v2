import { db } from "./firebase.js";
import { collection, getDocs }
from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

/* ---------------- CART ---------------- */
let cart = {};

/* ---------------- QUANTITY SYSTEM ---------------- */
function changeQty(id, price, change) {

  if (!cart[id]) {
    cart[id] = { price, qty: 0 };
  }

  cart[id].qty += change;

  if (cart[id].qty < 0) cart[id].qty = 0;

  const qtyEl = document.getElementById("qty-" + id);
  if (qtyEl) {
    qtyEl.innerText = cart[id].qty;
  }

  updateCart();
}

/* ---------------- UPDATE CART ---------------- */
function updateCart() {

  let items = document.getElementById("cart-items");
  let total = 0;
  let count = 0;

  items.innerHTML = "";

  for (let id in cart) {

    if (cart[id].qty > 0) {

      let itemTotal = cart[id].qty * cart[id].price;

      total += itemTotal;
      count += cart[id].qty;

      items.innerHTML += `
        <p>${id} x${cart[id].qty} - ₦${itemTotal}</p>
      `;
    }
  }

  document.getElementById("cart-total").innerText = total;
  document.getElementById("cart-count").innerText = count;
  document.getElementById("cart-count-2").innerText = count;
}

/* ---------------- CART TOGGLE ---------------- */
function toggleCart() {
  document.getElementById("cart-panel").classList.toggle("active");
}

/* ---------------- CHECKOUT ---------------- */
function checkout() {

  let msg = "Hello, I want to order:%0A";
  let total = 0;

  for (let id in cart) {

    if (cart[id].qty > 0) {

      let itemTotal = cart[id].qty * cart[id].price;

      msg += `- ${id} x${cart[id].qty} = ₦${itemTotal}%0A`;

      total += itemTotal;
    }
  }

  msg += `%0ATotal: ₦${total}`;

  window.open(
    "https://wa.me/2347032515203?text=" + msg,
    "_blank"
  );
}

/* ---------------- LOAD PRODUCTS ---------------- */
async function loadProducts() {

  try {

    const grid = document.getElementById("products-grid");

    const snapshot = await getDocs(collection(db, "products"));

    grid.innerHTML = "";

    snapshot.forEach((docSnap) => {

      const p = docSnap.data();
      const id = docSnap.id;

      grid.innerHTML += `
        <div class="card fade">

          <img 
            src="${p.image}" 
            onerror="this.src='https://via.placeholder.com/300'"
          />

          <h3>${p.name}</h3>

          <p>${p.description || ""}</p>

          <span>₦${p.price}</span>

          <div class="qty">
            <button onclick="changeQty('${id}', ${p.price}, -1)">-</button>
            <span id="qty-${id}">0</span>
            <button onclick="changeQty('${id}', ${p.price}, 1)">+</button>
          </div>

        </div>
      `;
    });

    /* FIX: attach fade animation AFTER load */
    setTimeout(() => {
      document.querySelectorAll(".fade").forEach(el => {
        observer.observe(el);
      });
    }, 100);

  } catch (error) {
    console.error("LOAD ERROR:", error);
  }
}

/* ---------------- DARK MODE ---------------- */
function toggleDarkMode() {
  document.body.classList.toggle("dark");
}

/* ---------------- GLOBAL FUNCTIONS ---------------- */
window.changeQty = changeQty;
window.toggleCart = toggleCart;
window.checkout = checkout;
window.toggleDarkMode = toggleDarkMode;

/* ---------------- FADE ANIMATION ---------------- */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

document.addEventListener("click", function (e) {

  const cartPanel = document.getElementById("cart-panel");
  const cartIcon = document.querySelector(".cart-icon");
  const floatingCart = document.querySelector(".cart");

  const isClickInsideCart = cartPanel.contains(e.target);
  const isClickOnIcon = cartIcon && cartIcon.contains(e.target);
  const isClickOnFloatingCart = floatingCart && floatingCart.contains(e.target);

  if (!isClickInsideCart && !isClickOnIcon && !isClickOnFloatingCart) {
    cartPanel.classList.remove("active");
  }

});

/* ---------------- INIT ---------------- */
loadProducts();