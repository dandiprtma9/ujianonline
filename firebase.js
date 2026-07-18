import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyA9jY009itZ0_oYVar64KO3Zl-95t0wXWI",
  authDomain: "cbtumsu.firebaseapp.com",
  projectId: "cbtumsu",
  storageBucket: "cbtumsu.firebasestorage.app",
  messagingSenderId: "926500588954",
  appId: "1:926500588954:web:63db3211d5ee6a294b3e23",
  measurementId: "G-90J4LQR2BV"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);