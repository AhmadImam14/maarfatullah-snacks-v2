import { db } from "./firebase.js";
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const grid = document.getElementById("products-grid");

async function loadProducts() {
  const snapshot = await getDocs(collection(db, "products"));

  grid.innerHTML = "";

  snapshot.forEach(doc => {
    const p = doc.data();

    grid.innerHTML += `
      <div class="card">
        <img src="${p.image}" />
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <span>₦${p.price}</span>
      </div>
    `;
  });
}

loadProducts();