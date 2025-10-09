import { initializeApp } from "firebase/app"

const firebaseConfig = {
  apiKey: "AIzaSyCPgzKWw0zJxCuPJJ0hspQbrk1N4CKbfcE",
  authDomain: "caleta-bike-shop-db.firebaseapp.com",
  projectId: "caleta-bike-shop-db",
  storageBucket: "caleta-bike-shop-db.firebasestorage.app",
  messagingSenderId: "846688684343",
  appId: "1:846688684343:web:98269a87b826a8208732b2"
};
 

export const app = initializeApp(firebaseConfig)