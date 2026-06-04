import { db } from "./firebase.js";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const form = document.getElementById("product-form");
const list = document.getElementById("product-list");

const nameInput = document.getElementById("name");
const priceInput = document.getElementById("price");
const imageInput = document.getElementById("image");
const descInput = document.getElementById("description");

// ADD PRODUCT
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (
    !nameInput.value ||
    !priceInput.value ||
    !imageInput.value
  ) {
    alert("Fill all required fields");
    return;
  }

  await addDoc(collection(db, "products"), {
    name: nameInput.value,
    price: Number(priceInput.value),
    image: imageInput.value,
    description: descInput.value || ""
  });

  alert("Product Added!");

  form.reset();
  loadProducts();
});

// LOAD PRODUCTS
async function loadProducts() {
  const snapshot = await getDocs(collection(db, "products"));

  list.innerHTML = "";

  snapshot.forEach((item) => {
    const data = item.data();

    list.innerHTML += `
      <div class="product">
        <div>
          <strong>${data.name}</strong><br>
          ₦${data.price}
        </div>

        <button class="delete-btn"
          onclick="deleteProduct('${item.id}')">
          Delete
        </button>
      </div>
    `;
  });
}

// DELETE PRODUCT
window.deleteProduct = async function(id) {
  await deleteDoc(doc(db, "products", id));
  loadProducts();
};

// INITIAL LOAD
loadProducts();