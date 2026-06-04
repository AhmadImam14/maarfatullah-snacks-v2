import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-storage.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAeNN5p4aC9dFG_rqejswMaE1NS7CLbwEE",
  authDomain: "maarifatullah-snacks.firebaseapp.com",
  projectId: "maarifatullah-snacks",
  storageBucket: "maarifatullah-snacks.firebasestorage.app",
  messagingSenderId: "425740317630",
  appId: "1:425740317630:web:8fec33e2fbf35b78e23fef",
  measurementId: "G-RQD84PWW7V"
};

const app = initializeApp(firebaseConfig);

// EXPORT SERVICES
export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app);